-- Learnify 0004: Protected quizzes and verifiable certificates
create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  passing_score integer not null default 60,
  duration_minutes integer,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint quiz_passing_score_range check (passing_score between 0 and 100),
  constraint quiz_duration_positive check (duration_minutes is null or duration_minutes > 0)
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  question_text text not null,
  explanation text,
  position integer not null,
  created_at timestamptz not null default now(),
  unique (quiz_id, position),
  constraint quiz_question_position_positive check (position >= 0)
);

create table if not exists public.quiz_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.quiz_questions(id) on delete cascade,
  option_key text not null,
  option_text text not null,
  is_correct boolean not null default false,
  position integer not null,
  unique (question_id, position),
  unique (question_id, option_key),
  constraint quiz_option_position_positive check (position >= 0)
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  score numeric(5,2) not null,
  total_questions integer not null,
  correct_answers integer not null,
  passing_score numeric(5,2) not null,
  status text not null,
  attempted_at timestamptz not null default now(),
  constraint quiz_attempt_score_range check (score between 0 and 100),
  constraint quiz_attempt_answer_counts check (
    total_questions >= 0
    and correct_answers between 0 and total_questions
  ),
  constraint quiz_attempt_status check (status in ('passed', 'failed'))
);

create table if not exists public.quiz_answers (
  attempt_id uuid not null references public.quiz_attempts(id) on delete cascade,
  question_id uuid not null references public.quiz_questions(id) on delete cascade,
  selected_option_id uuid not null references public.quiz_options(id),
  is_correct boolean not null,
  primary key (attempt_id, question_id)
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  certificate_number text not null unique,
  verification_code text not null unique,
  grade text,
  completion_date date not null,
  issued_at timestamptz not null default now(),
  revoked_at timestamptz,
  unique (student_id, course_id)
);

alter table public.quizzes
  add column if not exists course_id uuid,
  add column if not exists title text,
  add column if not exists passing_score integer,
  add column if not exists duration_minutes integer,
  add column if not exists published boolean,
  add column if not exists created_at timestamptz default now(),
  add column if not exists updated_at timestamptz default now();

alter table public.quiz_questions
  add column if not exists quiz_id uuid,
  add column if not exists question_text text,
  add column if not exists explanation text,
  add column if not exists position integer,
  add column if not exists created_at timestamptz default now();

alter table public.quiz_options
  add column if not exists question_id uuid,
  add column if not exists option_key text,
  add column if not exists option_text text,
  add column if not exists is_correct boolean,
  add column if not exists position integer;

alter table public.quiz_attempts
  add column if not exists student_id uuid,
  add column if not exists quiz_id uuid,
  add column if not exists score numeric(5,2),
  add column if not exists total_questions integer,
  add column if not exists correct_answers integer,
  add column if not exists passing_score numeric(5,2),
  add column if not exists status text,
  add column if not exists attempted_at timestamptz default now();

alter table public.quiz_answers
  add column if not exists attempt_id uuid,
  add column if not exists question_id uuid,
  add column if not exists selected_option_id uuid,
  add column if not exists is_correct boolean;

alter table public.certificates
  add column if not exists student_id uuid,
  add column if not exists course_id uuid,
  add column if not exists certificate_number text,
  add column if not exists verification_code text,
  add column if not exists grade text,
  add column if not exists completion_date date,
  add column if not exists issued_at timestamptz default now(),
  add column if not exists revoked_at timestamptz;

create index if not exists quizzes_course_idx on public.quizzes(course_id);
create index if not exists quiz_questions_quiz_idx on public.quiz_questions(quiz_id);
create index if not exists quiz_options_question_idx on public.quiz_options(question_id);
create index if not exists quiz_attempts_student_idx on public.quiz_attempts(student_id, attempted_at desc);
create index if not exists quiz_attempts_quiz_idx on public.quiz_attempts(quiz_id);
create index if not exists quiz_answers_attempt_idx on public.quiz_answers(attempt_id);
create index if not exists certificates_student_idx on public.certificates(student_id);
create index if not exists certificates_course_idx on public.certificates(course_id);
create index if not exists certificates_verification_idx on public.certificates(verification_code);

alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_options enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.quiz_answers enable row level security;
alter table public.certificates enable row level security;

drop policy if exists "Published quizzes are readable to enrolled users" on public.quizzes;
drop policy if exists "Course owners and admins read quizzes" on public.quizzes;
drop policy if exists "Course owners manage quizzes" on public.quizzes;
drop policy if exists "Questions are readable to enrolled users" on public.quiz_questions;
drop policy if exists "Course owners and admins read questions" on public.quiz_questions;
drop policy if exists "Course owners manage questions" on public.quiz_questions;
drop policy if exists "Course owners read private quiz options" on public.quiz_options;
drop policy if exists "Course owners manage private quiz options" on public.quiz_options;
drop policy if exists "Students read own attempts" on public.quiz_attempts;
drop policy if exists "Instructors read attempts for owned courses" on public.quiz_attempts;
drop policy if exists "Students read own answers" on public.quiz_answers;
drop policy if exists "Instructors read answers for owned courses" on public.quiz_answers;
drop policy if exists "Students read own certificates" on public.certificates;
create policy "Published quizzes are readable to enrolled users"
  on public.quizzes for select
  using (
    published
    and exists (
      select 1 from public.enrollments e
      where e.course_id = quizzes.course_id
        and e.student_id = auth.uid()
    )
  );

create policy "Course owners and admins read quizzes"
  on public.quizzes for select
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_id and c.instructor_id = auth.uid()
    )
    or public.is_admin()
  );

create policy "Course owners manage quizzes"
  on public.quizzes for all
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_id and c.instructor_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.courses c
      where c.id = course_id and c.instructor_id = auth.uid()
    )
  );

create policy "Questions are readable to enrolled users"
  on public.quiz_questions for select
  using (
    exists (
      select 1 from public.quizzes q
      join public.enrollments e on e.course_id = q.course_id
      where q.id = quiz_id
        and q.published
        and e.student_id = auth.uid()
    )
  );

create policy "Course owners and admins read questions"
  on public.quiz_questions for select
  using (
    exists (
      select 1 from public.quizzes q
      join public.courses c on c.id = q.course_id
      where q.id = quiz_id
        and (c.instructor_id = auth.uid() or public.is_admin())
    )
  );

create policy "Course owners manage questions"
  on public.quiz_questions for all
  using (
    exists (
      select 1 from public.quizzes q
      join public.courses c on c.id = q.course_id
      where q.id = quiz_id and c.instructor_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.quizzes q
      join public.courses c on c.id = q.course_id
      where q.id = quiz_id and c.instructor_id = auth.uid()
    )
  );

-- Private correctness data: only instructors and admins may read it directly.
create policy "Course owners read private quiz options"
  on public.quiz_options for select
  using (
    exists (
      select 1 from public.quiz_questions qq
      join public.quizzes q on q.id = qq.quiz_id
      join public.courses c on c.id = q.course_id
      where qq.id = question_id
        and (c.instructor_id = auth.uid() or public.is_admin())
    )
  );

create policy "Course owners manage private quiz options"
  on public.quiz_options for all
  using (
    exists (
      select 1 from public.quiz_questions qq
      join public.quizzes q on q.id = qq.quiz_id
      join public.courses c on c.id = q.course_id
      where qq.id = question_id and c.instructor_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.quiz_questions qq
      join public.quizzes q on q.id = qq.quiz_id
      join public.courses c on c.id = q.course_id
      where qq.id = question_id and c.instructor_id = auth.uid()
    )
  );

create policy "Students read own attempts"
  on public.quiz_attempts for select
  using (student_id = auth.uid() or public.is_admin());

create policy "Instructors read attempts for owned courses"
  on public.quiz_attempts for select
  using (
    exists (
      select 1 from public.quizzes q
      join public.courses c on c.id = q.course_id
      where q.id = quiz_id and c.instructor_id = auth.uid()
    )
  );

create policy "Students read own answers"
  on public.quiz_answers for select
  using (
    exists (
      select 1 from public.quiz_attempts a
      where a.id = attempt_id and a.student_id = auth.uid()
    )
  );

create policy "Instructors read answers for owned courses"
  on public.quiz_answers for select
  using (
    exists (
      select 1 from public.quiz_attempts a
      join public.quizzes q on q.id = a.quiz_id
      join public.courses c on c.id = q.course_id
      where a.id = attempt_id and c.instructor_id = auth.uid()
    )
  );

create policy "Students read own certificates"
  on public.certificates for select
  using (student_id = auth.uid() or public.is_admin());

drop trigger if exists quizzes_updated_at on public.quizzes;
create trigger quizzes_updated_at
before update on public.quizzes
for each row execute function public.set_updated_at();

-- Public option view deliberately excludes answer correctness.
create or replace view public.quiz_options_public
with (security_invoker = false) as
select
  qo.id,
  qo.question_id,
  qo.option_key,
  qo.option_text,
  qo.position
from public.quiz_options qo;

-- Public, non-reversible certificate lookup view.
create or replace view public.certificate_verifications
with (security_invoker = false) as
select
  ct.verification_code,
  ct.certificate_number,
  ct.grade,
  ct.completion_date,
  ct.issued_at,
  ct.revoked_at,
  c.title as course_title,
  p.name as student_name,
  instructor.name as instructor_name
from public.certificates ct
join public.courses c on c.id = ct.course_id
join public.profiles p on p.id = ct.student_id
join public.profiles instructor on instructor.id = c.instructor_id
where ct.revoked_at is null;

create or replace function public.submit_quiz_attempt(
  p_quiz_id uuid,
  p_answers jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_attempt_id uuid;
  v_student_id uuid := auth.uid();
  v_course_id uuid;
  v_total integer;
  v_correct integer := 0;
  v_score numeric(5,2);
  v_passing integer;
  v_answer record;
begin
  if v_student_id is null then
    raise exception 'Authentication required';
  end if;

  select q.course_id, q.passing_score
  into v_course_id, v_passing
  from public.quizzes q
  where q.id = p_quiz_id
    and q.published;

  if v_course_id is null then
    raise exception 'Quiz not found or not published';
  end if;

  if not exists (
    select 1 from public.enrollments
    where student_id = v_student_id
      and course_id = v_course_id
      and status in ('active', 'completed')
  ) then
    raise exception 'Student is not enrolled in this course';
  end if;

  select count(*) into v_total
  from public.quiz_questions
  where quiz_id = p_quiz_id;

  if v_total = 0 then
    raise exception 'Quiz contains no questions';
  end if;

  if jsonb_array_length(coalesce(p_answers, '[]'::jsonb)) != v_total then
    raise exception 'Every quiz question must be answered';
  end if;

  insert into public.quiz_attempts (
    student_id, quiz_id, score, total_questions,
    correct_answers, passing_score, status
  )
  values (
    v_student_id, p_quiz_id, 0, v_total,
    0, v_passing, 'failed'
  )
  returning id into v_attempt_id;

  for v_answer in
    select
      (item->>'question_id')::uuid as question_id,
      (item->>'option_id')::uuid as option_id
    from jsonb_array_elements(p_answers) item
  loop
    if not exists (
      select 1
      from public.quiz_questions qq
      join public.quiz_options qo on qo.question_id = qq.id
      where qq.quiz_id = p_quiz_id
        and qq.id = v_answer.question_id
        and qo.id = v_answer.option_id
    ) then
      raise exception 'Invalid answer for quiz question';
    end if;

    if exists (
      select 1
      from public.quiz_options qo
      where qo.id = v_answer.option_id
        and qo.is_correct
    ) then
      v_correct := v_correct + 1;
      insert into public.quiz_answers (
        attempt_id, question_id, selected_option_id, is_correct
      ) values (v_attempt_id, v_answer.question_id, v_answer.option_id, true);
    else
      insert into public.quiz_answers (
        attempt_id, question_id, selected_option_id, is_correct
      ) values (v_attempt_id, v_answer.question_id, v_answer.option_id, false);
    end if;
  end loop;

  v_score := round((v_correct::numeric / v_total::numeric) * 100, 2);

  update public.quiz_attempts
  set
    score = v_score,
    correct_answers = v_correct,
    status = case when v_score >= v_passing then 'passed' else 'failed' end
  where id = v_attempt_id;

  return v_attempt_id;
end;
$$;

revoke all on function public.submit_quiz_attempt(uuid, jsonb) from public;
grant execute on function public.submit_quiz_attempt(uuid, jsonb) to authenticated;

grant select on public.quiz_options_public to anon, authenticated;
grant select on public.certificate_verifications to anon, authenticated;
