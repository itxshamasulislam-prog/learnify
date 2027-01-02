-- Learnify 0001: Authentication profiles and role security
create extension if not exists pgcrypto;

-- Reuse an existing app_role enum. Only create it when absent.
do $$
declare
  enum_exists boolean;
  missing_roles integer;
begin
  select exists (
    select 1
    from pg_type t
    join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public'
      and t.typname = 'app_role'
  ) into enum_exists;

  if not enum_exists then
    execute 'create type public.app_role as enum (''student'', ''instructor'', ''admin'')';
  else
    select count(*)
    into missing_roles
    from unnest(array['student', 'instructor', 'admin']::text[]) as required_role(role_name)
    where not exists (
      select 1
      from pg_enum e
      join pg_type t on t.oid = e.enumtypid
      join pg_namespace n on n.oid = t.typnamespace
      where n.nspname = 'public'
        and t.typname = 'app_role'
        and e.enumlabel = required_role.role_name
    );

    if missing_roles > 0 then
      raise exception 'Existing public.app_role enum is missing one or more required roles: student, instructor, admin';
    end if;
  end if;
end;
$$;

-- If profiles already exists, verify that role is based on public.app_role.
do $$
declare
  role_udt text;
begin
  if to_regclass('public.profiles') is not null then
    select udt_name into role_udt
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'profiles'
      and column_name = 'role';

    if role_udt is not null and role_udt <> 'app_role' then
      raise exception 'Existing public.profiles.role column uses %, expected public.app_role. Review before migrating.', role_udt;
    end if;
  end if;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  role public.app_role not null default 'student',
  avatar_url text,
  slug text,
  title text,
  bio text,
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_email_lowercase check (email = lower(email))
);

alter table public.profiles
  add column if not exists name text,
  add column if not exists email text,
  add column if not exists role public.app_role,
  add column if not exists avatar_url text,
  add column if not exists slug text,
  add column if not exists title text,
  add column if not exists bio text,
  add column if not exists verified boolean,
  add column if not exists created_at timestamptz,
  add column if not exists updated_at timestamptz;

alter table public.profiles alter column role set default 'student';
alter table public.profiles alter column verified set default false;
alter table public.profiles alter column created_at set default now();
alter table public.profiles alter column updated_at set default now();

create unique index if not exists profiles_email_unique_idx on public.profiles (email);
create unique index if not exists profiles_slug_unique_idx on public.profiles (slug) where slug is not null;
create index if not exists profiles_role_idx on public.profiles (role);

alter table public.profiles enable row level security;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text := coalesce(new.raw_user_meta_data->>'role', 'student');
  profile_name text := coalesce(nullif(new.raw_user_meta_data->>'name', ''), split_part(new.email, '@', 1));
  profile_slug text := coalesce(
    nullif(new.raw_user_meta_data->>'slug', ''),
    lower(regexp_replace(profile_name, '[^a-zA-Z0-9]+', '-', 'g'))
  );
begin
  insert into public.profiles (
    id, name, email, role, slug, title, bio, verified
  ) values (
    new.id,
    profile_name,
    lower(new.email),
    case when requested_role = 'instructor' then 'instructor'::public.app_role else 'student'::public.app_role end,
    profile_slug,
    nullif(new.raw_user_meta_data->>'title', ''),
    nullif(new.raw_user_meta_data->>'bio', ''),
    coalesce(new.email_confirmed_at is not null, false)
  )
  on conflict (id) do update set
    name = excluded.name,
    email = excluded.email,
    verified = excluded.verified,
    slug = coalesce(slug, excluded.slug),
    title = coalesce(title, excluded.title),
    bio = coalesce(bio, excluded.bio),
    updated_at = now();
  return new;
end;
$$;

do $$
begin
  if not exists (
    select 1
    from pg_trigger
    where tgname = 'on_auth_user_created'
      and tgrelid = 'auth.users'::regclass
      and not tgisinternal
  ) then
    execute 'create trigger on_auth_user_created after insert or update of email_confirmed_at on auth.users for each row execute function public.handle_new_user()';
  end if;
end;
$$;

create or replace function public.sync_profile_verification()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.profiles
  set verified = (new.email_confirmed_at is not null), updated_at = now()
  where id = new.id;
  return new;
end;
$$;

do $$
begin
  if not exists (
    select 1
    from pg_trigger
    where tgname = 'on_auth_user_verified'
      and tgrelid = 'auth.users'::regclass
      and not tgisinternal
  ) then
    execute 'create trigger on_auth_user_verified after update of email_confirmed_at on auth.users for each row execute function public.sync_profile_verification()';
  end if;
end;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.is_instructor()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'instructor'
  );
$$;

create or replace function public.prevent_profile_role_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() and new.role is distinct from old.role then
    raise exception 'User role cannot be changed by this user';
  end if;
  return new;
end;
$$;

do $$
begin
  if not exists (
    select 1
    from pg_trigger
    where tgname = 'protect_profile_role'
      and tgrelid = 'public.profiles'::regclass
      and not tgisinternal
  ) then
    execute 'create trigger protect_profile_role before update on public.profiles for each row execute function public.prevent_profile_role_change()';
  end if;
end;
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
begin
  if not exists (
    select 1
    from pg_trigger
    where tgname = 'profiles_updated_at'
      and tgrelid = 'public.profiles'::regclass
      and not tgisinternal
  ) then
    execute 'create trigger profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at()';
  end if;
end;
$$;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'profiles'
      and policyname = 'Profiles are publicly readable'
  ) then
    execute 'create policy "Profiles are publicly readable" on public.profiles for select using (true)';
  end if;

  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'profiles'
      and policyname = 'Users update their own profile'
  ) then
    execute 'create policy "Users update their own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()))';
  end if;
end;
$$;
