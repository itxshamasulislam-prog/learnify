-- Learnify 0005: Notifications, transactions, payouts, and earnings
do $$
declare
  missing_transaction_statuses integer;
  missing_notification_types integer;
begin
  if not exists (
    select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public' and t.typname = 'transaction_status'
  ) then
    execute 'create type public.transaction_status as enum (''pending'', ''completed'', ''failed'', ''refunded'')';
  else
    select count(*)
    into missing_transaction_statuses
    from unnest(array['pending', 'completed', 'failed', 'refunded']::text[]) required_status(status_name)
    where not exists (
      select 1 from pg_enum e join pg_type t on t.oid = e.enumtypid
      join pg_namespace n on n.oid = t.typnamespace
      where n.nspname = 'public'
        and t.typname = 'transaction_status'
        and e.enumlabel = required_status.status_name
    );

    if missing_transaction_statuses > 0 then
      raise exception 'Existing public.transaction_status enum is missing required values';
    end if;
  end if;

  if not exists (
    select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public' and t.typname = 'notification_type'
  ) then
    execute 'create type public.notification_type as enum (''course'', ''quiz'', ''certificate'', ''review'', ''enrollment'', ''payment'', ''announcement'', ''reminder'')';
  else
    select count(*)
    into missing_notification_types
    from unnest(array['course', 'quiz', 'certificate', 'review', 'enrollment', 'payment', 'announcement', 'reminder']::text[]) required_type(type_name)
    where not exists (
      select 1 from pg_enum e join pg_type t on t.oid = e.enumtypid
      join pg_namespace n on n.oid = t.typnamespace
      where n.nspname = 'public'
        and t.typname = 'notification_type'
        and e.enumlabel = required_type.type_name
    );

    if missing_notification_types > 0 then
      raise exception 'Existing public.notification_type enum is missing required values';
    end if;
  end if;
end;
$$;

do $$
declare
  type_udt text;
begin
  if to_regclass('public.transactions') is not null then
    select udt_name into type_udt
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'transactions'
      and column_name = 'status';

    if type_udt is not null and type_udt <> 'transaction_status' then
      raise exception 'Existing public.transactions.status column uses %, expected public.transaction_status. Review before migrating.', type_udt;
    end if;
  end if;

  if to_regclass('public.notifications') is not null then
    select udt_name into type_udt
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'notifications'
      and column_name = 'type';

    if type_udt is not null and type_udt <> 'notification_type' then
      raise exception 'Existing public.notifications.type column uses %, expected public.notification_type. Review before migrating.', type_udt;
    end if;
  end if;
end;
$$;

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  type public.notification_type not null,
  title text not null,
  message text not null,
  action_url text,
  course_id uuid references public.courses(id) on delete set null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id),
  instructor_id uuid not null references public.profiles(id),
  course_id uuid not null references public.courses(id),
  amount numeric(10,2) not null,
  status public.transaction_status not null default 'pending',
  transaction_type text not null default 'course_sale',
  provider text,
  provider_reference text,
  created_at timestamptz not null default now(),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  constraint transaction_amount_nonnegative check (amount >= 0),
  constraint transaction_completion_consistency check (
    (status = 'completed' and completed_at is not null)
    or (status != 'completed' and completed_at is null)
  ),
  unique (provider, provider_reference)
);

create table if not exists public.instructor_payouts (
  id uuid primary key default gen_random_uuid(),
  instructor_id uuid not null references public.profiles(id),
  amount numeric(10,2) not null,
  status text not null default 'pending',
  requested_at timestamptz not null default now(),
  paid_at timestamptz,
  constraint payout_amount_positive check (amount > 0),
  constraint payout_status_valid check (status in ('pending', 'paid', 'cancelled'))
);

alter table public.notifications
  add column if not exists recipient_id uuid,
  add column if not exists type public.notification_type,
  add column if not exists title text,
  add column if not exists message text,
  add column if not exists action_url text,
  add column if not exists course_id uuid,
  add column if not exists read_at timestamptz,
  add column if not exists created_at timestamptz default now();

alter table public.transactions
  add column if not exists student_id uuid,
  add column if not exists instructor_id uuid,
  add column if not exists course_id uuid,
  add column if not exists amount numeric(10,2),
  add column if not exists status public.transaction_status,
  add column if not exists transaction_type text,
  add column if not exists provider text,
  add column if not exists provider_reference text,
  add column if not exists created_at timestamptz default now(),
  add column if not exists completed_at timestamptz,
  add column if not exists updated_at timestamptz default now();

alter table public.instructor_payouts
  add column if not exists instructor_id uuid,
  add column if not exists amount numeric(10,2),
  add column if not exists status text,
  add column if not exists requested_at timestamptz default now(),
  add column if not exists paid_at timestamptz;

create index if not exists notifications_recipient_created_idx
  on public.notifications(recipient_id, created_at desc);
create index if not exists notifications_unread_idx
  on public.notifications(recipient_id)
  where read_at is null;
create index if not exists transactions_instructor_status_idx
  on public.transactions(instructor_id, status);
create index if not exists transactions_course_idx
  on public.transactions(course_id);
create index if not exists transactions_student_idx
  on public.transactions(student_id);

alter table public.notifications enable row level security;
alter table public.transactions enable row level security;
alter table public.instructor_payouts enable row level security;

drop policy if exists "Users read their notifications" on public.notifications;
drop policy if exists "Users mark own notifications read" on public.notifications;
drop policy if exists "Users delete own notifications" on public.notifications;
drop policy if exists "Students read own transactions" on public.transactions;
drop policy if exists "Instructors read course transactions" on public.transactions;
drop policy if exists "Server creates transactions" on public.transactions;
drop policy if exists "Server updates transactions" on public.transactions;
drop policy if exists "Instructors read own payouts" on public.instructor_payouts;
drop policy if exists "Admins manage payouts" on public.instructor_payouts;
create policy "Users read their notifications"
  on public.notifications for select
  using (recipient_id = auth.uid() or public.is_admin());

create policy "Users mark own notifications read"
  on public.notifications for update
  using (recipient_id = auth.uid())
  with check (recipient_id = auth.uid());

create policy "Users delete own notifications"
  on public.notifications for delete
  using (recipient_id = auth.uid());

create policy "Students read own transactions"
  on public.transactions for select
  using (student_id = auth.uid() or public.is_admin());

create policy "Instructors read course transactions"
  on public.transactions for select
  using (instructor_id = auth.uid());

create policy "Server creates transactions"
  on public.transactions for insert
  with check (false);

create policy "Server updates transactions"
  on public.transactions for update
  using (false)
  with check (false);

create policy "Instructors read own payouts"
  on public.instructor_payouts for select
  using (instructor_id = auth.uid() or public.is_admin());

create policy "Admins manage payouts"
  on public.instructor_payouts for all
  using (public.is_admin())
  with check (public.is_admin());

create or replace function public.prevent_notification_content_update()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.type is distinct from old.type
    or new.title is distinct from old.title
    or new.message is distinct from old.message
    or new.action_url is distinct from old.action_url
    or new.course_id is distinct from old.course_id
    or new.recipient_id is distinct from old.recipient_id
  then
    raise exception 'Notification content is immutable';
  end if;
  if new.read_at is not null and old.read_at is not null and new.read_at is distinct from old.read_at then
    raise exception 'Read status cannot be changed once read';
  end if;
  return new;
end;
$$;

-- Trigger references the function; function must exist before trigger creation.
drop trigger if exists notifications_created_no_owner_update on public.notifications;
create trigger notifications_created_no_owner_update
before update on public.notifications
for each row execute function public.prevent_notification_content_update();

create or replace function public.validate_transaction()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_owner uuid;
  v_price numeric(10,2);
begin
  select instructor_id, price
  into v_owner, v_price
  from public.courses
  where id = new.course_id;

  if v_owner is null then
    raise exception 'Course not found';
  end if;

  if new.instructor_id != v_owner then
    raise exception 'Transaction instructor must own the course';
  end if;

  if new.status = 'completed' and new.amount != v_price then
    raise exception 'Transaction amount must match the course price';
  end if;

  if new.status = 'failed' or new.status = 'pending' then
    new.completed_at = null;
  end if;

  return new;
end;
$$;

drop trigger if exists validate_transaction on public.transactions;
create trigger validate_transaction
before insert or update on public.transactions
for each row execute function public.validate_transaction();

drop trigger if exists transactions_updated_at on public.transactions;
create trigger transactions_updated_at
before update on public.transactions
for each row execute function public.set_updated_at();

create or replace view public.instructor_earnings
with (security_invoker = false) as
select
  instructor_id,
  count(*) filter (where status = 'completed')::integer as completed_sales,
  coalesce(sum(amount) filter (where status = 'completed'), 0)::numeric(12,2) as total_earnings,
  coalesce(sum(amount) filter (where status = 'pending'), 0)::numeric(12,2) as pending_earnings,
  coalesce(sum(amount) filter (where status = 'refunded'), 0)::numeric(12,2) as refunded_amount
from public.transactions
group by instructor_id;

create or replace view public.instructor_monthly_earnings
with (security_invoker = false) as
select
  instructor_id,
  date_trunc('month', completed_at)::date as month,
  coalesce(sum(amount), 0)::numeric(12,2) as revenue
from public.transactions
where status = 'completed'
  and completed_at is not null
group by instructor_id, date_trunc('month', completed_at);

revoke all on public.instructor_earnings from public, anon, authenticated;
revoke all on public.instructor_monthly_earnings from public, anon, authenticated;
