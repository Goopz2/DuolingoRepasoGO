-- Repaso GO · Materias creadas desde PDF (para cuando se sincronicen en la nube).
-- Hoy la app las guarda en localStorage (src/lib/customCourses.js). Ejecuta esto
-- en Supabase → SQL Editor cuando quieras moverlas a la nube.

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
  for select using (auth.uid() = user_id);

drop policy if exists "custom_courses_write_own" on public.custom_courses;
create policy "custom_courses_write_own" on public.custom_courses
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
