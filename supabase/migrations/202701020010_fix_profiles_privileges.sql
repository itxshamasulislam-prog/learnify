-- Learnify 0010: Restore authenticated profile access without weakening RLS

alter table public.profiles enable row level security;

grant usage on schema public to anon, authenticated;
grant select on table public.profiles to anon, authenticated;
grant update (
  name,
  email,
  avatar_url,
  slug,
  title,
  bio,
  verified,
  updated_at
) on table public.profiles to authenticated;

-- Public profile reads support marketplace and instructor pages.
drop policy if exists "Profiles are publicly readable" on public.profiles;
create policy "Profiles are publicly readable"
  on public.profiles
  for select
  to anon, authenticated
  using (true);

-- Users may update only their own profile, while the role remains protected.
drop policy if exists "Users update their own profile" on public.profiles;
create policy "Users update their own profile"
  on public.profiles
  for update
  to authenticated
  using (id = auth.uid())
  with check (
    id = auth.uid()
    and role = (
      select existing.role
      from public.profiles existing
      where existing.id = auth.uid()
    )
  );
