-- Learnify 0007: Instructor reporting functions

create or replace function public.get_instructor_monthly_earnings()
returns table (month date, revenue numeric)
language sql
security definer
set search_path = public
stable
as $$
  select
    date_trunc('month', t.completed_at)::date,
    coalesce(sum(t.amount), 0)::numeric
  from public.transactions t
  where t.instructor_id = auth.uid()
    and t.status = 'completed'
    and t.completed_at is not null
  group by date_trunc('month', t.completed_at)
  order by date_trunc('month', t.completed_at);
$$;

revoke all on function public.get_instructor_monthly_earnings() from public;
grant execute on function public.get_instructor_monthly_earnings() to authenticated;

create or replace function public.get_instructor_overview()
returns table (
  total_students bigint,
  total_enrollments bigint,
  average_completion numeric,
  average_rating numeric
)
language sql
security definer
set search_path = public
stable
as $$
  with owned_courses as (
    select c.id
    from public.courses c
    where c.instructor_id = auth.uid()
  ),
  enrollment_totals as (
    select
      count(distinct e.student_id)::bigint as total_students,
      count(e.id)::bigint as total_enrollments
    from public.enrollments e
    join owned_courses oc on oc.id = e.course_id
  ),
  completion_totals as (
    select
      coalesce(round(avg(student_completion.completion_percent), 1), 0)::numeric as average_completion
    from (
      select
        e.student_id,
        e.course_id,
        case
          when count(l.id) = 0 then 0
          else round(
            100.0 * count(lp.lesson_id) filter (where lp.completed) /
            count(l.id),
            1
          )
        end as completion_percent
      from public.enrollments e
      join owned_courses oc on oc.id = e.course_id
      join public.lessons l on l.course_id = e.course_id
      left join public.lesson_progress lp
        on lp.lesson_id = l.id
        and lp.course_id = e.course_id
        and lp.student_id = e.student_id
      group by e.student_id, e.course_id
    ) student_completion
  ),
  rating_totals as (
    select coalesce(round(avg(r.rating), 1), 0)::numeric as average_rating
    from public.reviews r
    join owned_courses oc on oc.id = r.course_id
  )
  select
    et.total_students,
    et.total_enrollments,
    ct.average_completion,
    rt.average_rating
  from enrollment_totals et
  cross join completion_totals ct
  cross join rating_totals rt;
$$;

revoke all on function public.get_instructor_overview() from public;
grant execute on function public.get_instructor_overview() to authenticated;

create or replace function public.get_instructor_enrollment_trends()
returns table (month date, enrollments bigint)
language sql
security definer
set search_path = public
stable
as $$
  select
    date_trunc('month', e.enrolled_at)::date,
    count(e.id)::bigint
  from public.enrollments e
  join public.courses c on c.id = e.course_id
  where c.instructor_id = auth.uid()
  group by date_trunc('month', e.enrolled_at)
  order by date_trunc('month', e.enrolled_at);
$$;

revoke all on function public.get_instructor_enrollment_trends() from public;
grant execute on function public.get_instructor_enrollment_trends() to authenticated;

create or replace function public.get_instructor_course_analytics()
returns table (
  course_id uuid,
  title text,
  students bigint,
  completion numeric,
  rating numeric,
  earnings numeric
)
language sql
security definer
set search_path = public
stable
as $$
  with owned_courses as (
    select c.id, c.title
    from public.courses c
    where c.instructor_id = auth.uid()
  ),
  student_counts as (
    select e.course_id, count(distinct e.student_id)::bigint as students
    from public.enrollments e
    join owned_courses oc on oc.id = e.course_id
    group by e.course_id
  ),
  completion_totals as (
    select
      e.course_id,
      coalesce(round(avg(student_completion.completion_percent), 1), 0)::numeric as completion
    from public.enrollments e
    join owned_courses oc on oc.id = e.course_id
    join lateral (
      select
        case
          when count(l.id) = 0 then 0
          else round(
            100.0 * count(lp.lesson_id) filter (where lp.completed) /
            count(l.id),
            1
          )
        end as completion_percent
      from public.lessons l
      left join public.lesson_progress lp
        on lp.lesson_id = l.id
        and lp.course_id = e.course_id
        and lp.student_id = e.student_id
      where l.course_id = e.course_id
    ) student_completion on true
    group by e.course_id
  ),
  rating_totals as (
    select r.course_id, coalesce(round(avg(r.rating), 1), 0)::numeric as rating
    from public.reviews r
    join owned_courses oc on oc.id = r.course_id
    group by r.course_id
  ),
  earnings_totals as (
    select t.course_id,
      coalesce(sum(t.amount) filter (where t.status = 'completed'), 0)::numeric as earnings
    from public.transactions t
    join owned_courses oc on oc.id = t.course_id
    group by t.course_id
  )
  select
    oc.id,
    oc.title,
    coalesce(sc.students, 0)::bigint,
    coalesce(ct.completion, 0)::numeric,
    coalesce(rt.rating, 0)::numeric,
    coalesce(et.earnings, 0)::numeric
  from owned_courses oc
  left join student_counts sc on sc.course_id = oc.id
  left join completion_totals ct on ct.course_id = oc.id
  left join rating_totals rt on rt.course_id = oc.id
  left join earnings_totals et on et.course_id = oc.id;
$$;

revoke all on function public.get_instructor_course_analytics() from public;
grant execute on function public.get_instructor_course_analytics() to authenticated;

create or replace function public.notify_quiz_attempt()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'UPDATE' and new.score is distinct from old.score then
    insert into public.notifications (
      recipient_id, type, title, message, action_url, course_id
    )
    select
      new.student_id,
      'quiz',
      case when new.status = 'passed'
        then 'Quiz completed successfully'
        else 'Quiz attempt unsuccessful'
      end,
      'Your quiz attempt has been recorded.',
      '/student/quiz-results/' || new.id::text,
      q.course_id
    from public.quizzes q
    where q.id = new.quiz_id;
  end if;
  return new;
end;
$$;

drop trigger if exists quiz_attempt_notification on public.quiz_attempts;
create trigger quiz_attempt_notification
after update of score, status on public.quiz_attempts
for each row execute function public.notify_quiz_attempt();
