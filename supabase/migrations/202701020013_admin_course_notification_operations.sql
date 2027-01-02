-- Learnify 0013: Secure admin course deletion/publishing and notification creation

-- Admins may delete courses; foreign keys cascade owned course data where configured.
drop policy if exists "Admins delete courses" on public.courses;
create policy "Admins delete courses"
  on public.courses
  for delete
  to authenticated
  using (public.is_admin());

-- Admins may create notifications for a specific recipient or broadcast to all users.
drop policy if exists "Admins insert notifications" on public.notifications;
create policy "Admins insert notifications"
  on public.notifications
  for insert
  to authenticated
  with check (public.is_admin());

create or replace function public.admin_publish_course(p_course_id uuid)
returns public.courses
language plpgsql
security definer
set search_path = public
as $$
declare
  v_course public.courses;
  v_previous_status public.course_status;
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  select status into v_previous_status
  from public.courses
  where id = p_course_id;

  if v_previous_status is null then
    raise exception 'Course not found';
  end if;

  update public.courses
  set status = 'published'::public.course_status,
      rejection_reason = null,
      suspension_reason = null,
      reviewed_at = now(),
      updated_at = now()
  where id = p_course_id
  returning * into v_course;

  if v_course.id is null then
    raise exception 'Course not found';
  end if;

  insert into public.course_moderation_history (
    course_id,
    reviewed_by,
    previous_status,
    new_status,
    reason
  ) values (
    p_course_id,
    auth.uid(),
    v_previous_status,
    'published'::public.course_status,
    'Published by administrator'
  );

  return v_course;
end;
$$;

revoke all on function public.admin_publish_course(uuid) from public;
grant execute on function public.admin_publish_course(uuid) to authenticated;

create or replace function public.admin_delete_course(p_course_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  delete from public.courses
  where id = p_course_id;

  return found;
end;
$$;

revoke all on function public.admin_delete_course(uuid) from public;
grant execute on function public.admin_delete_course(uuid) to authenticated;

create or replace function public.admin_create_notification(
  p_recipient_id uuid,
  p_type text,
  p_title text,
  p_message text,
  p_action_url text default null,
  p_course_id uuid default null
)
returns setof public.notifications
language plpgsql
security definer
set search_path = public
as $$
declare
  v_notification_type public.notification_type;
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  begin
    v_notification_type := p_type::public.notification_type;
  exception
    when invalid_text_representation then
      raise exception 'Invalid notification type';
  end;

  if p_title is null or btrim(p_title) = '' then
    raise exception 'Notification title is required';
  end if;

  if p_message is null or btrim(p_message) = '' then
    raise exception 'Notification message is required';
  end if;

  if p_recipient_id is not null then
    if not exists (
      select 1
      from public.profiles
      where id = p_recipient_id
    ) then
      raise exception 'Recipient not found';
    end if;

    insert into public.notifications (
      recipient_id,
      type,
      title,
      message,
      action_url,
      course_id
    ) values (
      p_recipient_id,
      v_notification_type,
      btrim(p_title),
      btrim(p_message),
      nullif(btrim(coalesce(p_action_url, '')), ''),
      p_course_id
    );
  else
    insert into public.notifications (
      recipient_id,
      type,
      title,
      message,
      action_url,
      course_id
    )
    select
      id,
      v_notification_type,
      btrim(p_title),
      btrim(p_message),
      nullif(btrim(coalesce(p_action_url, '')), ''),
      p_course_id
    from public.profiles;
  end if;

  return query
  select *
  from public.notifications
  where recipient_id = p_recipient_id
  order by created_at desc
  limit 100;

  if p_recipient_id is null then
    return query
    select *
    from public.notifications
    order by created_at desc
    limit 100;
  end if;
end;
$$;

revoke all on function public.admin_create_notification(uuid, text, text, text, text, uuid) from public;
grant execute on function public.admin_create_notification(uuid, text, text, text, text, uuid) to authenticated;
