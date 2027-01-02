-- Learnify 0003: Curriculum, enrollments, progress, wishlist, and reviews
do $$
declare
  missing_lesson_types integer;
  missing_enrollment_statuses integer;
begin
  if not exists (
    select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public' and t.typname = 'lesson_type'
  ) then
    execute 'create type public.lesson_type as enum (''video'', ''text'', ''document'', ''quiz'')';
  else
    select count(*)
    into missing_lesson_types
    from unnest(array['video', 'text', 'document', 'quiz']::text[]) required_value(value_name)
    where not exists (
      select 1 from pg_enum e join pg_type t on t.oid = e.enumtypid
      join pg_namespace n on n.oid = t.typnamespace
      where n.nspname = 'public'
        and t.typname = 'lesson_type'
        and e.enumlabel = required_value.value_name
    );

    if missing_lesson_types > 0 then
      raise exception 'Existing public.lesson_type enum is missing required values';
    end if;
  end if;

  if not exists (
    select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public' and t.typname = 'enrollment_status'
  ) then
    execute 'create type public.enrollment_status as enum (''active'', ''completed'', ''cancelled'')';
  else
    select count(*)
    into missing_enrollment_statuses
    from unnest(array['active', 'completed', 'cancelled']::text[]) required_value(value_name)
    where not exists (
      select 1 from pg_enum e join pg_type t on t.oid = e.enumtypid
      join pg_namespace n on n.oid = t.typnamespace
      where n.nspname = 'public'
        and t.typname = 'enrollment_status'
        and e.enumlabel = required_value.value_name
    );

    if missing_enrollment_statuses > 0 then
      raise exception 'Existing public.enrollment_status enum is missing required values';
    end if;
  end if;
end;
$$;

do $$
declare
  type_udt text;
begin
  if to_regclass('public.lessons') is not null then
    select udt_name into type_udt
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'lessons'
      and column_name = 'lesson_type';

    if type_udt is not null and type_udt <> 'lesson_type' then
      raise exception 'Existing public.lessons.lesson_type column uses %, expected public.lesson_type. Review before migrating.', type_udt;
    end if;
  end if;

  if to_regclass('public.enrollments') is not null then
    select udt_name into type_udt
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'enrollments'
      and column_name = 'status';

    if type_udt is not null and type_udt <> 'enrollment_status' then
      raise exception 'Existing public.enrollments.status column uses %, expected public.enrollment_status. Review before migrating.', type_udt;
    end if;
  end if;
end;
$$;

create table if not exists public.course_sections (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  position integer not null,
  created_at timestamptz not null default now(),
  unique (course_id, position),
  constraint section_position_positive check (position >= 0)
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  section_id uuid not null references public.course_sections(id) on delete cascade,
  title text not null,
  lesson_type public.lesson_type not null default 'video',
  duration_seconds integer,
  video_url text,
  document_url text,
  description text,
  is_preview boolean not null default false,
  position integer not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (section_id, position),
  constraint lesson_duration_nonnegative check (duration_seconds is null or duration_seconds >= 0),
  constraint lesson_position_positive check (position >= 0)
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  status public.enrollment_status not null default 'active',
  enrolled_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (student_id, course_id),
  constraint enrollment_completion_consistency check (
    (status = 'completed' and completed_at is not null)
    or (status != 'completed' and completed_at is null)
  )
);

create table if not exists public.lesson_progress (
  student_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  progress_seconds integer not null default 0,
  completed boolean not null default false,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (student_id, lesson_id),
  unique (student_id, lesson_id, course_id),
  constraint lesson_progress_nonnegative check (progress_seconds >= 0),
  constraint lesson_progress_completion_consistency check (
    (completed and completed_at is not null)
    or (not completed and completed_at is null)
  )
);

create table if not exists public.wishlists (
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (student_id, course_id)
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  rating integer not null,
  comment text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, course_id),
  constraint review_rating_range check (rating between 1 and 5)
);

alter table public.course_sections
  add column if not exists course_id uuid,
  add column if not exists title text,
  add column if not exists position integer,
  add column if not exists created_at timestamptz default now();

alter table public.lessons
  add column if not exists course_id uuid,
  add column if not exists section_id uuid,
  add column if not exists title text,
  add column if not exists lesson_type public.lesson_type,
  add column if not exists duration_seconds integer,
  add column if not exists video_url text,
  add column if not exists document_url text,
  add column if not exists description text,
  add column if not exists is_preview boolean,
  add column if not exists position integer,
  add column if not exists created_at timestamptz default now(),
  add column if not exists updated_at timestamptz default now();

alter table public.enrollments
  add column if not exists student_id uuid,
  add column if not exists course_id uuid,
  add column if not exists status public.enrollment_status,
  add column if not exists enrolled_at timestamptz,
  add column if not exists completed_at timestamptz;

alter table public.lesson_progress
  add column if not exists student_id uuid,
  add column if not exists lesson_id uuid,
  add column if not exists course_id uuid,
  add column if not exists progress_seconds integer,
  add column if not exists completed boolean,
  add column if not exists completed_at timestamptz,
  add column if not exists updated_at timestamptz default now();

alter table public.wishlists
  add column if not exists student_id uuid,
  add column if not exists course_id uuid,
  add column if not exists created_at timestamptz default now();

alter table public.reviews
  add column if not exists student_id uuid,
  add column if not exists course_id uuid,
  add column if not exists rating integer,
  add column if not exists comment text,
  add column if not exists created_at timestamptz default now(),
  add column if not exists updated_at timestamptz default now();

create index if not exists course_sections_course_idx on public.course_sections(course_id);
create index if not exists lessons_course_idx on public.lessons(course_id);
create index if not exists lessons_section_idx on public.lessons(section_id);
create index if not exists lessons_preview_idx on public.lessons(is_preview) where is_preview = true;
create index if not exists enrollments_student_idx on public.enrollments(student_id);
create index if not exists enrollments_course_idx on public.enrollments(course_id);
create index if not exists enrollments_active_idx on public.enrollments(course_id, student_id) where status = 'active';
create index if not exists lesson_progress_course_idx on public.lesson_progress(course_id, student_id);
create index if not exists wishlists_student_idx on public.wishlists(student_id);
create index if not exists reviews_course_idx on public.reviews(course_id);

alter table public.course_sections enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.wishlists enable row level security;
alter table public.reviews enable row level security;

drop policy if exists "Published curriculum is readable" on public.course_sections;
drop policy if exists "Course owners manage sections" on public.course_sections;
drop policy if exists "Preview and enrolled lessons are readable" on public.lessons;
drop policy if exists "Course owners manage lessons" on public.lessons;
drop policy if exists "Students read own enrollments" on public.enrollments;
drop policy if exists "Students enroll themselves" on public.enrollments;
drop policy if exists "Students update own enrollments" on public.enrollments;
drop policy if exists "Students manage own lesson progress" on public.lesson_progress;
drop policy if exists "Instructors read course progress" on public.lesson_progress;
drop policy if exists "Users manage own wishlist" on public.wishlists;
drop policy if exists "Reviews are public" on public.reviews;
drop policy if exists "Students create own reviews" on public.reviews;
drop policy if exists "Students update own reviews" on public.reviews;
drop policy if exists "Students delete own reviews" on public.reviews;
create policy "Published curriculum is readable"
  on public.course_sections for select
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_id
        and (c.status = 'published' or c.instructor_id = auth.uid() or public.is_admin())
    )
  );

create policy "Course owners manage sections"
  on public.course_sections for all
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

create policy "Preview and enrolled lessons are readable"
  on public.lessons for select
  using (
    is_preview
    or exists (
      select 1 from public.courses c
      where c.id = course_id
        and (c.instructor_id = auth.uid() or public.is_admin())
    )
    or exists (
      select 1 from public.enrollments e
      where e.course_id = lessons.course_id
        and e.student_id = auth.uid()
        and e.status in ('active', 'completed')
    )
  );

create policy "Course owners manage lessons"
  on public.lessons for all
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

create policy "Students read own enrollments"
  on public.enrollments for select
  using (student_id = auth.uid() or public.is_admin() or exists (
    select 1 from public.courses c
    where c.id = course_id and c.instructor_id = auth.uid()
  )) ;

create policy "Enrollment writes require trusted functions"
  on public.enrollments for insert
  with check (false);

create policy "Enrollment updates require trusted functions"
  on public.enrollments for update
  using (false)
  with check (false);

create policy "Students manage own lesson progress"
  on public.lesson_progress for all
  using (student_id = auth.uid())
  with check (
    student_id = auth.uid()
    and exists (
      select 1 from public.enrollments e
      where e.student_id = auth.uid()
        and e.course_id = lesson_progress.course_id
        and e.status in ('active', 'completed')
    )
  );

create policy "Instructors read course progress"
  on public.lesson_progress for select
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_id and c.instructor_id = auth.uid()
    )
    or public.is_admin()
  );

create policy "Users manage own wishlist"
  on public.wishlists for all
  using (student_id = auth.uid())
  with check (student_id = auth.uid());

create policy "Reviews are public"
  on public.reviews for select
  using (true);

create policy "Students create own reviews"
  on public.reviews for insert
  with check (
    student_id = auth.uid()
    and exists (
      select 1 from public.enrollments e
      where e.student_id = auth.uid() and e.course_id = reviews.course_id
    )
  );

create policy "Students update own reviews"
  on public.reviews for update
  using (student_id = auth.uid())
  with check (student_id = auth.uid());

create policy "Students delete own reviews"
  on public.reviews for delete
  using (student_id = auth.uid());

create or replace function public.validate_lesson_section()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if not exists (
    select 1
    from public.course_sections
    where id = new.section_id
      and course_id = new.course_id
  ) then
    raise exception 'Lesson section must belong to the same course';
  end if;
  return new;
end;
$$;

drop trigger if exists validate_lesson_section on public.lessons;
create trigger validate_lesson_section
before insert or update of course_id, section_id on public.lessons
for each row execute function public.validate_lesson_section();

create or replace function public.validate_lesson_progress()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.student_id != auth.uid() then
    raise exception 'Students may only update their own lesson progress';
  end if;

  if not exists (
    select 1
    from public.lessons l
    where l.id = new.lesson_id
      and l.course_id = new.course_id
  ) then
    raise exception 'Lesson must belong to the same course';
  end if;

  if new.completed and new.completed_at is null then
    new.completed_at = now();
  end if;

  if not new.completed then
    new.completed_at = null;
  end if;

  return new;
end;
$$;

drop trigger if exists validate_lesson_progress on public.lesson_progress;
create trigger validate_lesson_progress
before insert or update of student_id, lesson_id, course_id, completed
on public.lesson_progress
for each row execute function public.validate_lesson_progress();

drop trigger if exists lessons_updated_at on public.lessons;
create trigger lessons_updated_at
before update on public.lessons
for each row execute function public.set_updated_at();

drop trigger if exists lesson_progress_updated_at on public.lesson_progress;
create trigger lesson_progress_updated_at
before update on public.lesson_progress
for each row execute function public.set_updated_at();

drop trigger if exists reviews_updated_at on public.reviews;
create trigger reviews_updated_at
before update on public.reviews
for each row execute function public.set_updated_at();
