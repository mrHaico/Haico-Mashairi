-- IBN HAICO POETRY PLATFORM — Supabase SQL setup
-- Run in Supabase Dashboard > SQL Editor. Then add your own admin account as described below.
create extension if not exists pgcrypto;

create table if not exists public.poems (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 author text not null default 'Ibn Haico',
 language text not null default 'Swahili',
 category text not null default 'Ushairi',
 mood text not null default 'Reflective',
 tags text[] not null default '{}',
 excerpt text not null default '',
 content text not null,
 cover_image text,
 voice_audio text,
 background_audio text,
 status text not null default 'draft' check (status in ('draft','published')),
 featured boolean not null default false,
 poem_of_the_day boolean not null default false,
 allow_download boolean not null default true,
 views integer not null default 0,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 published_at timestamptz
);

create table if not exists public.admin_users (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
create table if not exists public.favorites (
 user_id uuid not null references auth.users(id) on delete cascade,
 poem_id uuid not null references public.poems(id) on delete cascade,
 created_at timestamptz not null default now(),
 primary key(user_id,poem_id)
);
create table if not exists public.comments (
 id uuid primary key default gen_random_uuid(),
 poem_id uuid not null references public.poems(id) on delete cascade,
 user_id uuid references auth.users(id) on delete set null,
 display_name text not null,
 body text not null check (char_length(body) between 2 and 2000),
 approved boolean not null default false,
 created_at timestamptz not null default now()
);
create table if not exists public.poem_requests (
 id uuid primary key default gen_random_uuid(),
 user_id uuid references auth.users(id) on delete set null,
 display_name text not null,
 email text,
 details text not null check (char_length(details) between 5 and 3000),
 status text not null default 'new' check (status in ('new','reviewing','completed','rejected')),
 created_at timestamptz not null default now()
);

create or replace function public.is_poetry_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.admin_users where user_id=auth.uid()); $$;
grant execute on function public.is_poetry_admin() to anon, authenticated;

alter table public.poems enable row level security;
alter table public.admin_users enable row level security;
alter table public.favorites enable row level security;
alter table public.comments enable row level security;
alter table public.poem_requests enable row level security;

drop policy if exists "Published poems are public" on public.poems;
create policy "Published poems are public" on public.poems for select to anon,authenticated using (status='published' or public.is_poetry_admin());
drop policy if exists "Admins manage poems" on public.poems;
create policy "Admins manage poems" on public.poems for all to authenticated using(public.is_poetry_admin()) with check(public.is_poetry_admin());
drop policy if exists "Admins can view admin list" on public.admin_users;
create policy "Admins can view admin list" on public.admin_users for select to authenticated using(user_id=auth.uid() or public.is_poetry_admin());
drop policy if exists "Users manage own favorites" on public.favorites;
create policy "Users manage own favorites" on public.favorites for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists "Read approved comments" on public.comments;
create policy "Read approved comments" on public.comments for select to anon,authenticated using(approved=true or public.is_poetry_admin());
drop policy if exists "Submit comments" on public.comments;
create policy "Submit comments" on public.comments for insert to anon,authenticated with check(char_length(body) between 2 and 2000);
drop policy if exists "Admins moderate comments" on public.comments;
create policy "Admins moderate comments" on public.comments for update to authenticated using(public.is_poetry_admin()) with check(public.is_poetry_admin());
drop policy if exists "Submit poem requests" on public.poem_requests;
create policy "Submit poem requests" on public.poem_requests for insert to anon,authenticated with check(char_length(details) between 5 and 3000);
drop policy if exists "Admins manage requests" on public.poem_requests;
create policy "Admins manage requests" on public.poem_requests for all to authenticated using(public.is_poetry_admin()) with check(public.is_poetry_admin());

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('poetry-media','poetry-media',true,20971520,array['image/jpeg','image/png','image/webp','audio/mpeg','audio/mp4','audio/wav','audio/ogg'])
on conflict(id) do nothing;
drop policy if exists "Public can view poetry media" on storage.objects;
create policy "Public can view poetry media" on storage.objects for select to anon,authenticated using(bucket_id='poetry-media');
drop policy if exists "Admins upload poetry media" on storage.objects;
create policy "Admins upload poetry media" on storage.objects for insert to authenticated with check(bucket_id='poetry-media' and public.is_poetry_admin());
drop policy if exists "Admins update poetry media" on storage.objects;
create policy "Admins update poetry media" on storage.objects for update to authenticated using(bucket_id='poetry-media' and public.is_poetry_admin()) with check(bucket_id='poetry-media' and public.is_poetry_admin());
drop policy if exists "Admins delete poetry media" on storage.objects;
create policy "Admins delete poetry media" on storage.objects for delete to authenticated using(bucket_id='poetry-media' and public.is_poetry_admin());

-- IMPORTANT: Create an Auth user first in Authentication > Users.
-- Then run this separately, replacing the UUID with that user's ID:
-- insert into public.admin_users(user_id) values ('YOUR-AUTH-USER-UUID');
