-- ============================================================================
-- REPASO GO · SETUP COMPLETO SUPABASE (EMAIL + PASSWORD)
-- Ejecuta TODO este archivo una sola vez en Supabase > SQL Editor.
-- Es idempotente: puedes volver a ejecutarlo si necesitas reparar el esquema.
-- ============================================================================

-- 1) PERFIL 1:1 CON auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text not null default 'Estudiante',
  username text not null default 'estudiante',
  avatar_key text not null default 'lion',
  avatar_bg text not null default '#74A7D6',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists display_name text default 'Estudiante';
alter table public.profiles add column if not exists username text default 'estudiante';
alter table public.profiles add column if not exists avatar_key text default 'lion';
alter table public.profiles add column if not exists avatar_bg text default '#74A7D6';
alter table public.profiles add column if not exists created_at timestamptz not null default now();
alter table public.profiles add column if not exists updated_at timestamptz not null default now();

-- 2) PROGRESO: un usuario puede tener una fila por materia
create table if not exists public.progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  xp integer not null default 0 check (xp >= 0),
  streak integer not null default 0 check (streak >= 0),
  last_date date,
  today_date date,
  today_xp integer not null default 0 check (today_xp >= 0),
  lesson_done jsonb not null default '[]'::jsonb,
  mastery jsonb not null default '{}'::jsonb,
  mistakes jsonb not null default '[]'::jsonb,
  seen jsonb not null default '{}'::jsonb,
  sound boolean not null default true,
  exam_history jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

create index if not exists progress_user_id_idx on public.progress(user_id);
create index if not exists progress_course_id_idx on public.progress(course_id);

-- 3) CREAR / REPARAR PERFIL AUTOMÁTICAMENTE AL REGISTRARSE
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
  v_username text;
  v_avatar text;
  v_avatar_bg text;
begin
  v_name := coalesce(
    nullif(trim(new.raw_user_meta_data->>'display_name'), ''),
    nullif(trim(new.raw_user_meta_data->>'full_name'), ''),
    split_part(new.email, '@', 1),
    'Estudiante'
  );

  v_username := lower(regexp_replace(
    coalesce(nullif(new.raw_user_meta_data->>'username',''), split_part(new.email,'@',1), 'estudiante'),
    '[^a-zA-Z0-9._]', '', 'g'
  ));

  if length(v_username) < 3 then
    v_username := 'estudiante_' || substr(new.id::text, 1, 6);
  end if;

  v_avatar := coalesce(nullif(new.raw_user_meta_data->>'avatar_key',''), 'lion');
  v_avatar_bg := coalesce(nullif(new.raw_user_meta_data->>'avatar_bg',''), '#74A7D6');

  insert into public.profiles(id,email,display_name,username,avatar_key,avatar_bg,updated_at)
  values(new.id,new.email,v_name,v_username,v_avatar,v_avatar_bg,now())
  on conflict(id) do update set
    email = excluded.email,
    display_name = coalesce(nullif(public.profiles.display_name,''), excluded.display_name),
    username = coalesce(nullif(public.profiles.username,''), excluded.username),
    avatar_key = coalesce(nullif(public.profiles.avatar_key,''), excluded.avatar_key),
    avatar_bg = coalesce(nullif(public.profiles.avatar_bg,''), excluded.avatar_bg),
    updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Backfill para usuarios que ya existían antes de ejecutar este script.
insert into public.profiles(id,email,display_name,username,avatar_key,avatar_bg)
select
  u.id,
  u.email,
  coalesce(nullif(u.raw_user_meta_data->>'display_name',''), split_part(u.email,'@',1), 'Estudiante'),
  lower(regexp_replace(coalesce(nullif(u.raw_user_meta_data->>'username',''),split_part(u.email,'@',1),'estudiante'),'[^a-zA-Z0-9._]','','g')),
  coalesce(nullif(u.raw_user_meta_data->>'avatar_key',''),'lion'),
  coalesce(nullif(u.raw_user_meta_data->>'avatar_bg',''),'#74A7D6')
from auth.users u
on conflict(id) do nothing;

-- 4) UPDATED_AT AUTOMÁTICO
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists progress_set_updated_at on public.progress;
create trigger progress_set_updated_at before update on public.progress
for each row execute function public.set_updated_at();

-- 5) RLS: nadie puede leer el progreso/perfil de otra cuenta
alter table public.profiles enable row level security;
alter table public.progress enable row level security;

-- Quitar acceso anónimo directo y dar solo lo necesario a usuarios autenticados.
revoke all on table public.profiles from anon, authenticated;
revoke all on table public.progress from anon, authenticated;
grant select, insert, update on table public.profiles to authenticated;
grant select, insert, update on table public.progress to authenticated;

-- Profiles
DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
DROP POLICY IF EXISTS "select_own_profile" ON public.profiles;
DROP POLICY IF EXISTS "insert_own_profile" ON public.profiles;
DROP POLICY IF EXISTS "update_own_profile" ON public.profiles;

create policy "profiles_select_own"
on public.profiles for select
to authenticated
using ((select auth.uid()) = id);

create policy "profiles_insert_own"
on public.profiles for insert
to authenticated
with check ((select auth.uid()) = id);

create policy "profiles_update_own"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

-- Progress
DROP POLICY IF EXISTS "progress_select_own" ON public.progress;
DROP POLICY IF EXISTS "progress_insert_own" ON public.progress;
DROP POLICY IF EXISTS "progress_update_own" ON public.progress;
DROP POLICY IF EXISTS "select_own_progress" ON public.progress;
DROP POLICY IF EXISTS "insert_own_progress" ON public.progress;
DROP POLICY IF EXISTS "update_own_progress" ON public.progress;

create policy "progress_select_own"
on public.progress for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "progress_insert_own"
on public.progress for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "progress_update_own"
on public.progress for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

-- FIN. No necesitas crear relaciones manualmente en la UI de Supabase:
-- profiles.id -> auth.users.id
-- progress.user_id -> auth.users.id
-- ya están declaradas como FOREIGN KEY en este script.

-- MATERIAS CREADAS DESDE PDF (se ven en todos los dispositivos del estudiante)
create table if not exists public.custom_courses (
  id          text        not null,
  user_id     uuid        not null references auth.users (id) on delete cascade,
  name        text        not null,
  icon        text        not null default 'book',
  color       text        not null default '#1cb0f6',
  data        jsonb       not null,              -- CourseData (src/lib/courseSchema.js)
  sources     jsonb       not null default '[]', -- [{ fileName, pageCount }]
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  primary key (user_id, id)
);

alter table public.custom_courses enable row level security;

drop policy if exists "custom_courses_select_own" on public.custom_courses;
create policy "custom_courses_select_own" on public.custom_courses
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "custom_courses_write_own" on public.custom_courses;
create policy "custom_courses_write_own" on public.custom_courses
  for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

revoke all on table public.custom_courses from anon, authenticated;
grant select, insert, update, delete on table public.custom_courses to authenticated;
