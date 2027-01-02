-- Learnify 0011: Fix category/notification privileges and secure admin course assignment

alter table public.categories enable row level security;
alter table public.notifications enable row level security;
alter table public.courses enable row level security;

grant usage on schema public to anon, authenticated;

grant select on table public.categories to anon, authenticated;
grant select on table public.courses to anon, authenticated;
grant insert, update on table public.courses to authenticated;
grant select, insert, update, delete on table public.notifications to authenticated;

-- Categories are public. Only admins may change category records.
drop policy if exists "Categories are public" on public.categories;
create policy "Categories are public"
  on public.categories
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins manage categories" on public.categories;
create policy "Admins manage categories"
  on public.categories
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Notification recipients may read/update/delete their own records.
drop policy if exists "Users read their notifications" on public.notifications;
create policy "Users read their notifications"
  on public.notifications
  for select
  to authenticated
  using (recipient_id = auth.uid() or public.is_admin());

drop policy if exists "Users mark own notifications read" on public.notifications;
create policy "Users mark own notifications read"
  on public.notifications
  for update
  to authenticated
  using (recipient_id = auth.uid())
  with check (recipient_id = auth.uid());

drop policy if exists "Users delete own notifications" on public.notifications;
create policy "Users delete own notifications"
  on public.notifications
  for delete
  to authenticated
  using (recipient_id = auth.uid());

-- Admin course creation and instructor assignment.
create or replace function public.admin_create_course(
  p_instructor_id uuid,
  p_category_id uuid,
  p_title text,
  p_slug text,
  p_description text,
  p_level text,
  p_price numeric,
  p_original_price numeric,
  p_duration_text text,
  p_thumbnail_url text
)
returns public.courses
language plpgsql
security definer
set search_path = public
as $$
declare
  v_course public.courses;
  v_instructor public.app_role;
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  select role into v_instructor
  from public.profiles
  where id = p_instructor_id;

  if v_instructor is null then
    raise exception 'Instructor not found';
  end if;

  if v_instructor <> 'instructor'::public.app_role then
    raise exception 'Selected user is not an instructor';
  end if;

  insert into public.courses (
    instructor_id,
    category_id,
    title,
    slug,
    description,
    level,
    price,
    original_price,
    duration_text,
    thumbnail_url,
    status
  ) values (
    p_instructor_id,
    p_category_id,
    btrim(p_title),
    lower(btrim(p_slug)),
    coalesce(p_description, ''),
    p_level,
    greatest(coalesce(p_price, 0), 0),
    case
      when p_original_price is null then null
      else greatest(p_original_price, 0)
    end,
    p_duration_text,
    p_thumbnail_url,
    'draft'::public.course_status
  )
  returning * into v_course;

  return v_course;
end;
$$;

revoke all on function public.admin_create_course(
  uuid, uuid, text, text, text, text, numeric, numeric, text, text
) from public;
grant execute on function public.admin_create_course(
  uuid, uuid, text, text, text, text, numeric, numeric, text, text
) to authenticated;

create or replace function public.admin_assign_course(
  p_course_id uuid,
  p_instructor_id uuid
)
returns public.courses
language plpgsql
security definer
set search_path = public
as $$
declare
  v_course public.courses;
  v_role public.app_role;
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  select role into v_role
  from public.profiles
  where id = p_instructor_id;

  if v_role is null then
    raise exception 'Instructor not found';
  end if;

  if v_role <> 'instructor'::public.app_role then
    raise exception 'Selected user is not an instructor';
  end if;

  update public.courses
  set instructor_id = p_instructor_id,
      updated_at = now()
  where id = p_course_id
  returning * into v_course;

  if v_course.id is null then
    raise exception 'Course not found';
  end if;

  return v_course;
end;
$$;

revoke all on function public.admin_assign_course(uuid, uuid) from public;
grant execute on function public.admin_assign_course(uuid, uuid) to authenticated;
