-- Master Roller admin, blog, inquiries, and click analytics.
-- Run this once in the Supabase SQL editor after the project exists.
--
-- Then:
-- 1. Authentication → Providers → Email: turn OFF "Allow new users to sign up".
-- 2. Authentication → Users → Add user: the one admin email and password.
-- 3. Run: insert into public.admin_emails (email) values ('the-admin@email');
-- 4. Put the project URL and publishable key in .env.local (see supabase/env.example).

create table if not exists public.admin_emails (
  email text primary key
);

alter table public.admin_emails enable row level security;
revoke all on table public.admin_emails from anon, authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_emails
    where lower(email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
  );
$$;

revoke all on function public.is_admin() from public;
revoke all on function public.is_admin() from anon;
grant execute on function public.is_admin() to authenticated;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  title_ar text,
  excerpt text,
  excerpt_ar text,
  body text not null,
  body_ar text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  phone text not null,
  email text,
  location text,
  product text,
  message text not null,
  page text,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('page', 'click', 'impression')),
  path text not null,
  label text,
  href text,
  created_at timestamptz not null default now()
);

create index if not exists events_created_at_idx on public.events (created_at desc);
create index if not exists events_path_idx on public.events (path);
create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);

alter table public.posts enable row level security;
alter table public.inquiries enable row level security;
alter table public.events enable row level security;

grant select on table public.posts to anon, authenticated;
grant insert, update, delete on table public.posts to authenticated;

grant insert on table public.inquiries to anon, authenticated;
grant select on table public.inquiries to authenticated;

grant insert on table public.events to anon, authenticated;
grant select on table public.events to authenticated;

drop policy if exists "public reads published posts" on public.posts;
create policy "public reads published posts"
  on public.posts
  for select
  to anon
  using (published = true);

drop policy if exists "admin reads posts" on public.posts;
create policy "admin reads posts"
  on public.posts
  for select
  to authenticated
  using ((select public.is_admin()));

drop policy if exists "admin inserts posts" on public.posts;
create policy "admin inserts posts"
  on public.posts
  for insert
  to authenticated
  with check ((select public.is_admin()));

drop policy if exists "admin updates posts" on public.posts;
create policy "admin updates posts"
  on public.posts
  for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "admin deletes posts" on public.posts;
create policy "admin deletes posts"
  on public.posts
  for delete
  to authenticated
  using ((select public.is_admin()));

drop policy if exists "visitors insert inquiries" on public.inquiries;
create policy "visitors insert inquiries"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "admin reads inquiries" on public.inquiries;
create policy "admin reads inquiries"
  on public.inquiries
  for select
  to authenticated
  using ((select public.is_admin()));

drop policy if exists "visitors insert events" on public.events;
create policy "visitors insert events"
  on public.events
  for insert
  to anon, authenticated
  with check (kind in ('page', 'click', 'impression') and path like '/%');

drop policy if exists "admin reads events" on public.events;
create policy "admin reads events"
  on public.events
  for select
  to authenticated
  using ((select public.is_admin()));
