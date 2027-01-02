-- Learnify 0009: Repair auth-user profile creation
-- This migration replaces the auth trigger function with a safe, role-protected implementation.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  requested_role text := coalesce(new.raw_user_meta_data->>'role', 'student');
  profile_name text := coalesce(
    nullif(btrim(new.raw_user_meta_data->>'name'), ''),
    split_part(coalesce(new.email, ''), '@', 1),
    'User'
  );
  profile_email text := lower(btrim(coalesce(new.email, '')));
  profile_slug text;
  profile_role public.app_role;
begin
  if profile_email = '' then
    raise exception 'Authenticated user is missing an email address';
  end if;

  profile_role := case
    when requested_role = 'instructor' then 'instructor'::public.app_role
    else 'student'::public.app_role
  end;

  profile_slug := lower(
    regexp_replace(profile_name, '[^a-zA-Z0-9]+', '-', 'g')
  );

  profile_slug := trim(both '-' from profile_slug);

  if profile_slug = '' then
    profile_slug := 'user';
  end if;

  while exists (
    select 1
    from public.profiles p
    where p.slug = profile_slug
      and p.id <> new.id
  ) loop
    profile_slug := trim(both '-' from profile_slug)
      || '-'
      || substr(replace(new.id::text, '-', ''), 1, 8);
  end loop;

  insert into public.profiles (
    id,
    name,
    email,
    role,
    slug,
    title,
    bio,
    verified,
    created_at,
    updated_at
  ) values (
    new.id,
    profile_name,
    profile_email,
    profile_role,
    profile_slug,
    nullif(btrim(coalesce(new.raw_user_meta_data->>'title', '')), ''),
    nullif(btrim(coalesce(new.raw_user_meta_data->>'bio', '')), ''),
    coalesce(new.email_confirmed_at is not null, false),
    now(),
    now()
  )
  on conflict (id) do update set
    name = excluded.name,
    email = excluded.email,
    role = (
      select existing.role
      from public.profiles existing
      where existing.id = excluded.id
    ),
    slug = coalesce(
      (select existing.slug from public.profiles existing where existing.id = excluded.id),
      excluded.slug
    ),
    title = coalesce(
      (select existing.title from public.profiles existing where existing.id = excluded.id),
      excluded.title
    ),
    bio = coalesce(
      (select existing.bio from public.profiles existing where existing.id = excluded.id),
      excluded.bio
    ),
    verified = excluded.verified,
    updated_at = now();

  return new;
end;
$$;

revoke all on function public.handle_new_user() from public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert or update of email_confirmed_at on auth.users
for each row execute function public.handle_new_user();

-- Keep verification state synchronized without changing the protected role.
create or replace function public.sync_profile_verification()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  update public.profiles
  set
    verified = (new.email_confirmed_at is not null),
    updated_at = now()
  where id = new.id;

  return new;
end;
$$;

revoke all on function public.sync_profile_verification() from public;
