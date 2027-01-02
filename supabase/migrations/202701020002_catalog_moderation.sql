-- Learnify 0002: Catalog, course ownership, and moderation
do $$
declare
  missing_statuses integer;
begin
  if not exists (
    select 1
    from pg_type t
    join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public' and t.typname = 'course_status'
  ) then
    execute 'create type public.course_status as enum (''draft'', ''pending'', ''published'', ''rejected'', ''suspended'')';
  else
    select count(*)
    into missing_statuses
    from unnest(array['draft', 'pending', 'published', 'rejected', 'suspended']::text[]) required_status(status_name)
    where not exists (
      select 1
      from pg_enum e
      join pg_type t on t.oid = e.enumtypid
      join pg_namespace n on n.oid = t.typnamespace
      where n.nspname = 'public'
        and t.typname = 'course_status'
        and e.enumlabel = required_status.status_name
    );

    if missing_statuses > 0 then
      raise exception 'Existing public.course_status enum is missing required statuses';
    end if;
  end if;
end;
$$;

do $$
declare
  status_udt text;
begin
  if to_regclass('public.courses') is not null then
    select udt_name into status_udt
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'courses'
      and column_name = 'status';

    if status_udt is not null and status_udt <> 'course_status' then
      raise exception 'Existing public.courses.status column uses %, expected public.course_status. Review before migrating.', status_udt;
    end if;
  end if;
end;
$$;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  instructor_id uuid not null references public.profiles(id),
  category_id uuid references public.categories(id),
  title text not null,
  slug text not null unique,
  description text not null default '',
  level text,
  price numeric(10,2) not null default 0,
  original_price numeric(10,2),
  duration_text text,
  thumbnail_url text,
  status public.course_status not null default 'draft',
  rejection_reason text,
  suspension_reason text,
  submitted_at timestamptz,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint courses_price_nonnegative check (price >= 0),
  constraint courses_original_price_nonnegative check (original_price is null or original_price >= 0)
);

create table if not exists public.course_objectives (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  objective text not null,
  position integer not null default 0,
  unique (course_id, position)
);

create table if not exists public.course_requirements (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  requirement text not null,
  position integer not null default 0,
  unique (course_id, position)
);

create table if not exists public.course_moderation_history (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  reviewed_by uuid references public.profiles(id),
  previous_status public.course_status,
  new_status public.course_status not null,
  reason text,
  created_at timestamptz not null default now()
);

alter table public.categories
  add column if not exists name text,
  add column if not exists slug text,
  add column if not exists created_at timestamptz default now();

alter table public.courses
  add column if not exists instructor_id uuid,
  add column if not exists category_id uuid,
  add column if not exists title text,
  add column if not exists slug text,
  add column if not exists description text,
  add column if not exists level text,
  add column if not exists price numeric(10,2),
  add column if not exists original_price numeric(10,2),
  add column if not exists duration_text text,
  add column if not exists thumbnail_url text,
  add column if not exists status public.course_status,
  add column if not exists rejection_reason text,
  add column if not exists suspension_reason text,
  add column if not exists submitted_at timestamptz,
  add column if not exists reviewed_at timestamptz,
  add column if not exists created_at timestamptz default now(),
  add column if not exists updated_at timestamptz default now();

alter table public.course_objectives
  add column if not exists course_id uuid,
  add column if not exists objective text,
  add column if not exists position integer;

alter table public.course_requirements
  add column if not exists course_id uuid,
  add column if not exists requirement text,
  add column if not exists position integer;

alter table public.course_moderation_history
  add column if not exists course_id uuid,
  add column if not exists reviewed_by uuid,
  add column if not exists previous_status public.course_status,
  add column if not exists new_status public.course_status,
  add column if not exists reason text,
  add column if not exists created_at timestamptz default now();

create index if not exists courses_instructor_idx on public.courses(instructor_id);
create index if not exists courses_category_idx on public.courses(category_id);
create index if not exists courses_status_idx on public.courses(status);
create index if not exists courses_published_idx on public.courses(status) where status = 'published';
create index if not exists course_objectives_course_idx on public.course_objectives(course_id);
create index if not exists course_requirements_course_idx on public.course_requirements(course_id);
create index if not exists moderation_course_idx on public.course_moderation_history(course_id);

alter table public.categories enable row level security;
alter table public.courses enable row level security;
alter table public.course_objectives enable row level security;
alter table public.course_requirements enable row level security;
alter table public.course_moderation_history enable row level security;

drop policy if exists "Published courses are public" on public.courses;
drop policy if exists "Instructors insert owned courses" on public.courses;
drop policy if exists "Instructors update owned courses" on public.courses;
drop policy if exists "Admins update courses" on public.courses;
create policy "Published courses are public"
  on public.courses for select
  using (status = 'published' or instructor_id = auth.uid() or public.is_admin());

create policy "Instructors insert owned courses"
  on public.courses for insert
  with check (public.is_instructor() and instructor_id = auth.uid());

create policy "Instructors update owned courses"
  on public.courses for update
  using (instructor_id = auth.uid() and public.is_instructor())
  with check (
    instructor_id = auth.uid()
    and public.is_instructor()
  );

create policy "Admins update courses"
  on public.courses for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Categories are public" on public.categories;
drop policy if exists "Admins manage categories" on public.categories;
create policy "Categories are public"
  on public.categories for select using (true);

create policy "Admins manage categories"
  on public.categories for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Course objectives follow course access" on public.course_objectives;
drop policy if exists "Course owners manage objectives" on public.course_objectives;
create policy "Course objectives follow course access"
  on public.course_objectives for select
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_id
        and (c.status = 'published' or c.instructor_id = auth.uid() or public.is_admin())
    )
  );

create policy "Course owners manage objectives"
  on public.course_objectives for all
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

drop policy if exists "Course requirements follow course access" on public.course_requirements;
drop policy if exists "Course owners manage requirements" on public.course_requirements;
create policy "Course requirements follow course access"
  on public.course_requirements for select
  using (
    exists (
      select 1 from public.courses c
      where c.id = course_id
        and (c.status = 'published' or c.instructor_id = auth.uid() or public.is_admin())
    )
  );

create policy "Course owners manage requirements"
  on public.course_requirements for all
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

drop policy if exists "Admins read moderation history" on public.course_moderation_history;
drop policy if exists "Admins insert moderation history" on public.course_moderation_history;
create policy "Admins read moderation history"
  on public.course_moderation_history for select
  using (public.is_admin());

create policy "Admins insert moderation history"
  on public.course_moderation_history for insert
  with check (public.is_admin() and reviewed_by = auth.uid());

drop trigger if exists courses_updated_at on public.courses;
create trigger courses_updated_at
before update on public.courses
for each row execute function public.set_updated_at();

create or replace function public.prevent_course_moderation_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() and new.status is distinct from old.status then
    raise exception 'Only admins may change course moderation status';
  end if;
  if not public.is_admin() and (
    new.rejection_reason is distinct from old.rejection_reason
    or new.suspension_reason is distinct from old.suspension_reason
    or new.reviewed_at is distinct from old.reviewed_at
  ) then
    raise exception 'Only admins may change moderation fields';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_course_moderation on public.courses;
create trigger protect_course_moderation
before update on public.courses
for each row execute function public.prevent_course_moderation_update();
