-- Learnify 0006: Trusted RPC functions and Storage

create or replace function public.enroll_in_course(p_course_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_student_id uuid := auth.uid();
  v_course record;
  v_enrollment_id uuid;
  v_enrollment_created boolean := false;
begin
  if v_student_id is null then
    raise exception 'Authentication required';
  end if;

  select id, instructor_id, price, status, slug
  into v_course
  from public.courses
  where id = p_course_id;

  if v_course.id is null then
    raise exception 'Course not found';
  end if;

  if v_course.status != 'published' then
    raise exception 'Course is not available for enrollment';
  end if;

  if v_course.price > 0 then
    raise exception 'Paid enrollment must be created through a validated transaction flow';
  end if;

  insert into public.enrollments (student_id, course_id, status)
  values (v_student_id, p_course_id, 'active')
  on conflict (student_id, course_id) do nothing
  returning id into v_enrollment_id;

  if v_enrollment_id is not null then
    v_enrollment_created := true;
  end if;

  if v_enrollment_id is null then
    select id into v_enrollment_id
    from public.enrollments
    where student_id = v_student_id and course_id = p_course_id;
  end if;

  if v_enrollment_created then
    insert into public.transactions (
    student_id, instructor_id, course_id, amount,
    status, transaction_type, provider, provider_reference,
    completed_at
  )
  values (
    v_student_id, v_course.instructor_id, p_course_id, 0,
    'completed', 'free_enrollment', 'learnify',
    'free:' || v_student_id::text || ':' || p_course_id::text,
    now()
  )
    on conflict (provider, provider_reference) do nothing;

    insert into public.notifications (
    recipient_id, type, title, message, action_url, course_id
  )
  values (
    v_student_id,
    'enrollment',
    'Course enrolled',
    'You have successfully enrolled in the course.',
    '/student/learn/' || v_course.slug,
    p_course_id
    );
  end if;

  return v_enrollment_id;
end;
$$;

revoke all on function public.enroll_in_course(uuid) from public;
grant execute on function public.enroll_in_course(uuid) to authenticated;

create or replace function public.moderate_course(
  p_course_id uuid,
  p_action text,
  p_reason text default null
)
returns public.courses
language plpgsql
security definer
set search_path = public
as $$
declare
  v_course public.courses;
  v_previous public.course_status;
  v_action text := lower(trim(p_action));
  v_reason text := nullif(trim(p_reason), '');
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  select * into v_course
  from public.courses
  where id = p_course_id
  for update;

  if v_course.id is null then
    raise exception 'Course not found';
  end if;

  v_previous := v_course.status;

  if v_action = 'approve' then
    if v_previous != 'pending' then
      raise exception 'Only pending courses can be approved';
    end if;
    update public.courses
    set status = 'published', rejection_reason = null,
        suspension_reason = null, reviewed_at = now(), updated_at = now()
    where id = p_course_id
    returning * into v_course;
  elsif v_action = 'reject' then
    if v_previous != 'pending' then
      raise exception 'Only pending courses can be rejected';
    end if;
    if v_reason is null then
      raise exception 'A rejection reason is required';
    end if;
    update public.courses
    set status = 'rejected', rejection_reason = v_reason,
        reviewed_at = now(), updated_at = now()
    where id = p_course_id
    returning * into v_course;
  elsif v_action = 'suspend' then
    if v_previous != 'published' then
      raise exception 'Only published courses can be suspended';
    end if;
    if v_reason is null then
      raise exception 'A suspension reason is required';
    end if;
    update public.courses
    set status = 'suspended', suspension_reason = v_reason,
        reviewed_at = now(), updated_at = now()
    where id = p_course_id
    returning * into v_course;
  elsif v_action = 'restore' then
    if v_previous != 'suspended' then
      raise exception 'Only suspended courses can be restored';
    end if;
    update public.courses
    set status = 'published', suspension_reason = null,
        reviewed_at = now(), updated_at = now()
    where id = p_course_id
    returning * into v_course;
  else
    raise exception 'Invalid moderation action';
  end if;

  insert into public.course_moderation_history (
    course_id, reviewed_by, previous_status, new_status, reason
  ) values (
    p_course_id, auth.uid(), v_previous, v_course.status, v_reason
  );

  return v_course;
end;
$$;

revoke all on function public.moderate_course(uuid, text, text) from public;
grant execute on function public.moderate_course(uuid, text, text) to authenticated;

create or replace function public.issue_certificate(p_course_id uuid)
returns public.certificates
language plpgsql
security definer
set search_path = public
as $$
declare
  v_student_id uuid := auth.uid();
  v_enrollment public.enrollments;
  v_certificate public.certificates;
  v_code text;
begin
  if v_student_id is null then
    raise exception 'Authentication required';
  end if;

  select * into v_enrollment
  from public.enrollments
  where student_id = v_student_id
    and course_id = p_course_id;

  if v_enrollment.id is null then
    raise exception 'Enrollment not found';
  end if;

  if v_enrollment.status != 'completed' then
    raise exception 'Course must be completed before issuing a certificate';
  end if;

  select * into v_certificate
  from public.certificates
  where student_id = v_student_id and course_id = p_course_id;

  if v_certificate.id is not null then
    return v_certificate;
  end if;

  v_code := replace(gen_random_uuid()::text, '-', '');

  insert into public.certificates (
    student_id, course_id, certificate_number,
    verification_code, completion_date
  ) values (
    v_student_id,
    p_course_id,
    'LFY-' || to_char(now(), 'YYYY') || '-' || upper(substr(v_code, 1, 10)),
    upper(v_code),
    coalesce(v_enrollment.completed_at::date, current_date)
  )
  returning * into v_certificate;

  insert into public.notifications (
    recipient_id, type, title, message, action_url, course_id
  ) values (
    v_student_id,
    'certificate',
    'Certificate earned',
    'Congratulations! You earned a course certificate.',
    '/student/certificates',
    p_course_id
  );

  return v_certificate;
end;
$$;

revoke all on function public.issue_certificate(uuid) from public;
grant execute on function public.issue_certificate(uuid) to authenticated;

create or replace function public.mark_notification_read(p_notification_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.notifications
  set read_at = coalesce(read_at, now())
  where id = p_notification_id
    and recipient_id = auth.uid();

  return found;
end;
$$;

revoke all on function public.mark_notification_read(uuid) from public;
grant execute on function public.mark_notification_read(uuid) to authenticated;

create or replace function public.get_instructor_earnings()
returns table (
  completed_sales bigint,
  total_earnings numeric,
  pending_earnings numeric,
  refunded_amount numeric
)
language sql
security definer
set search_path = public
stable
as $$
  select
    count(*) filter (where t.status = 'completed')::bigint,
    coalesce(sum(t.amount) filter (where t.status = 'completed'), 0)::numeric,
    coalesce(sum(t.amount) filter (where t.status = 'pending'), 0)::numeric,
    coalesce(sum(t.amount) filter (where t.status = 'refunded'), 0)::numeric
  from public.transactions t
  where t.instructor_id = auth.uid()
    and (public.is_instructor() or public.is_admin());
$$;

revoke all on function public.get_instructor_earnings() from public;
grant execute on function public.get_instructor_earnings() to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', true, 5242880, array['image/jpeg','image/png','image/webp']),
  ('course-thumbnails', 'course-thumbnails', true, 10485760, array['image/jpeg','image/png','image/webp']),
  ('course-videos', 'course-videos', false, 524288000, array['video/mp4','video/webm']),
  ('lesson-documents', 'lesson-documents', false, 26214400, array['application/pdf','text/plain','application/vnd.openxmlformats-officedocument.presentationml.presentation']),
  ('certificates', 'certificates', false, 10485760, array['application/pdf','image/png','image/jpeg'])
on conflict (id) do nothing;

drop policy if exists "Public avatars are readable" on storage.objects;
drop policy if exists "Users manage their avatar" on storage.objects;
drop policy if exists "Users update their avatar" on storage.objects;
drop policy if exists "Users delete their avatar" on storage.objects;
drop policy if exists "Public course thumbnails are readable" on storage.objects;
drop policy if exists "Instructors upload course thumbnails" on storage.objects;
drop policy if exists "Instructors update course thumbnails" on storage.objects;
drop policy if exists "Instructors delete course thumbnails" on storage.objects;
drop policy if exists "Enrolled users read lesson videos" on storage.objects;
drop policy if exists "Course owners manage lesson videos" on storage.objects;
drop policy if exists "Enrolled users read lesson documents" on storage.objects;
drop policy if exists "Course owners manage lesson documents" on storage.objects;
drop policy if exists "Students read own certificates" on storage.objects;
drop policy if exists "Admins manage certificates" on storage.objects;
create policy "Public avatars are readable"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "Users manage their avatar"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users update their avatar"
  on storage.objects for update
  using (
    bucket_id = 'avatars'
    and owner_id = auth.uid()::text
  )
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users delete their avatar"
  on storage.objects for delete
  using (
    bucket_id = 'avatars'
    and owner_id = auth.uid()::text
  );

create policy "Public course thumbnails are readable"
  on storage.objects for select
  using (bucket_id = 'course-thumbnails');

create policy "Instructors upload course thumbnails"
  on storage.objects for insert
  with check (
    bucket_id = 'course-thumbnails'
    and public.is_instructor()
    and exists (
      select 1 from public.courses c
      where c.instructor_id = auth.uid()
        and c.id::text = (storage.foldername(name))[1]
    )
  );

create policy "Instructors update course thumbnails"
  on storage.objects for update
  using (
    bucket_id = 'course-thumbnails'
    and public.is_instructor()
    and exists (
      select 1 from public.courses c
      where c.instructor_id = auth.uid()
        and c.id::text = (storage.foldername(name))[1]
    )
  )
  with check (
    bucket_id = 'course-thumbnails'
    and public.is_instructor()
    and exists (
      select 1 from public.courses c
      where c.instructor_id = auth.uid()
        and c.id::text = (storage.foldername(name))[1]
    )
  );

create policy "Instructors delete course thumbnails"
  on storage.objects for delete
  using (
    bucket_id = 'course-thumbnails'
    and public.is_instructor()
    and exists (
      select 1 from public.courses c
      where c.instructor_id = auth.uid()
        and c.id::text = (storage.foldername(name))[1]
    )
  );

create policy "Enrolled users read lesson videos"
  on storage.objects for select
  using (
    bucket_id = 'course-videos'
    and (
      public.is_admin()
      or exists (
        select 1
        from public.enrollments e
        where e.student_id = auth.uid()
          and e.course_id::text = (storage.foldername(name))[1]
          and e.status in ('active', 'completed')
      )
      or exists (
        select 1
        from public.courses c
        where c.instructor_id = auth.uid()
          and c.id::text = (storage.foldername(name))[1]
      )
    )
  );

create policy "Course owners manage lesson videos"
  on storage.objects for all
  using (
    bucket_id = 'course-videos'
    and exists (
      select 1 from public.courses c
      where c.instructor_id = auth.uid()
        and c.id::text = (storage.foldername(name))[1]
    )
  )
  with check (
    bucket_id = 'course-videos'
    and exists (
      select 1 from public.courses c
      where c.instructor_id = auth.uid()
        and c.id::text = (storage.foldername(name))[1]
    )
  );

create policy "Enrolled users read lesson documents"
  on storage.objects for select
  using (
    bucket_id = 'lesson-documents'
    and (
      public.is_admin()
      or exists (
        select 1
        from public.enrollments e
        where e.student_id = auth.uid()
          and e.course_id::text = (storage.foldername(name))[1]
          and e.status in ('active', 'completed')
      )
      or exists (
        select 1
        from public.courses c
        where c.instructor_id = auth.uid()
          and c.id::text = (storage.foldername(name))[1]
      )
    )
  );

create policy "Course owners manage lesson documents"
  on storage.objects for all
  using (
    bucket_id = 'lesson-documents'
    and exists (
      select 1 from public.courses c
      where c.instructor_id = auth.uid()
        and c.id::text = (storage.foldername(name))[1]
    )
  )
  with check (
    bucket_id = 'lesson-documents'
    and exists (
      select 1 from public.courses c
      where c.instructor_id = auth.uid()
        and c.id::text = (storage.foldername(name))[1]
    )
  );

create policy "Students read own certificates"
  on storage.objects for select
  using (
    bucket_id = 'certificates'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Admins manage certificates"
  on storage.objects for all
  using (bucket_id = 'certificates' and public.is_admin())
  with check (bucket_id = 'certificates' and public.is_admin());
