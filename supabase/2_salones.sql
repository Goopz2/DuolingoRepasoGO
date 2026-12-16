-- ============================================================================
-- REPASO GO · SALONES (panel del profesor)
-- Ejecuta TODO este archivo en Supabase > SQL Editor, después de
-- supabase/1_base.sql. No borra datos y se puede volver a ejecutar.
--
-- Privacidad: el salón es una materia aparte para el alumno (course_id = 'class-<id>').
-- El profesor solo ve lo que se responde dentro de su salón, nunca el correo
-- ni el progreso del alumno en otras materias.
-- ============================================================================

-- Código de 6 caracteres sin letras que se confunden (0/O, 1/I/L)
create or replace function public.new_class_code()
returns text language sql volatile set search_path = '' as $$
  select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1), '')
  from generate_series(1, 6);
$$;

create table if not exists public.classes (
  id           uuid primary key default gen_random_uuid(),
  teacher_id   uuid not null default auth.uid() references auth.users (id) on delete cascade,
  teacher_name text not null check (char_length(teacher_name) between 1 and 60),
  name         text not null check (char_length(name) between 2 and 60),
  code         text not null unique default public.new_class_code(),
  icon         text not null default 'book',
  color        text not null default '#0e7c86',
  published    boolean not null default false,   -- los alumnos solo entran si está publicado
  data         jsonb not null check (octet_length(data::text) < 3000000), -- CourseData
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index if not exists classes_teacher_idx on public.classes (teacher_id);

create table if not exists public.class_members (
  class_id     uuid not null references public.classes (id) on delete cascade,
  student_id   uuid not null references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 60),
  joined_at    timestamptz not null default now(),
  primary key (class_id, student_id)
);
create index if not exists class_members_student_idx on public.class_members (student_id);

-- Cada respuesta dentro del salón. Si el alumno sale, sus respuestas se borran con él.
create table if not exists public.class_answers (
  id          uuid primary key,
  class_id    uuid not null,
  student_id  uuid not null default auth.uid(),
  module_id   text not null check (char_length(module_id) <= 80),
  question_id text not null check (char_length(question_id) <= 80),
  ok          boolean not null,
  created_at  timestamptz not null default now(),
  foreign key (class_id, student_id) references public.class_members (class_id, student_id) on delete cascade
);
create index if not exists class_answers_class_idx on public.class_answers (class_id, student_id);

drop trigger if exists classes_set_updated_at on public.classes;
create trigger classes_set_updated_at before update on public.classes
for each row execute function public.set_updated_at();

-- Comprobaciones usadas por las reglas (security definer evita la recursión entre tablas)
create or replace function public.is_class_teacher(p_class uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.classes c where c.id = p_class and c.teacher_id = (select auth.uid()));
$$;
create or replace function public.is_class_member(p_class uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.class_members m where m.class_id = p_class and m.student_id = (select auth.uid()));
$$;

-- ---------- Permisos ----------
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.class_answers enable row level security;

revoke all on public.classes, public.class_members, public.class_answers from anon, authenticated;
grant select, insert, delete on public.classes to authenticated;
grant update (name, teacher_name, icon, color, published, data) on public.classes to authenticated;
grant select, delete on public.class_members to authenticated; -- para entrar se usa join_class
grant insert (id, class_id, module_id, question_id, ok, created_at) on public.class_answers to authenticated;

drop policy if exists "classes_select" on public.classes;
create policy "classes_select" on public.classes for select to authenticated
  using (teacher_id = (select auth.uid()) or (published and public.is_class_member(id)));
drop policy if exists "classes_insert" on public.classes;
create policy "classes_insert" on public.classes for insert to authenticated
  with check (teacher_id = (select auth.uid()));
drop policy if exists "classes_update" on public.classes;
create policy "classes_update" on public.classes for update to authenticated
  using (teacher_id = (select auth.uid())) with check (teacher_id = (select auth.uid()));
drop policy if exists "classes_delete" on public.classes;
create policy "classes_delete" on public.classes for delete to authenticated
  using (teacher_id = (select auth.uid()));

drop policy if exists "members_select" on public.class_members;
create policy "members_select" on public.class_members for select to authenticated
  using (student_id = (select auth.uid()) or public.is_class_teacher(class_id));
drop policy if exists "members_delete" on public.class_members;
create policy "members_delete" on public.class_members for delete to authenticated
  using (student_id = (select auth.uid()) or public.is_class_teacher(class_id));

drop policy if exists "answers_insert" on public.class_answers;
create policy "answers_insert" on public.class_answers for insert to authenticated
  with check (student_id = (select auth.uid()) and public.is_class_member(class_id));

-- ---------- Entrar con código ----------
create or replace function public.join_class(p_code text, p_name text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_class public.classes;
  v_user uuid := auth.uid();
begin
  if v_user is null then raise exception 'NO_SESSION'; end if;
  select * into v_class from public.classes
    where code = upper(regexp_replace(coalesce(p_code, ''), '[^a-zA-Z0-9]', '', 'g')) and published;
  if v_class.id is null then raise exception 'CLASS_NOT_FOUND'; end if;
  if v_class.teacher_id = v_user then raise exception 'OWN_CLASS'; end if;
  insert into public.class_members (class_id, student_id, display_name)
    values (v_class.id, v_user, left(trim(p_name), 60))
    on conflict (class_id, student_id) do update set display_name = excluded.display_name;
  return v_class.id;
end;
$$;

-- Guarda respuestas en lote. Repetir un envío (por mala conexión) no las duplica.
create or replace function public.log_class_answers(p_class uuid, p_items jsonb)
returns void language sql security invoker set search_path = '' as $$
  insert into public.class_answers (id, class_id, module_id, question_id, ok, created_at)
  select x.id, p_class, x.m, x.q, x.ok, least(coalesce(x.at, now()), now())
  from jsonb_to_recordset(p_items) as x(id uuid, m text, q text, ok boolean, at timestamptz)
  limit 500
  on conflict do nothing;
$$;

-- ---------- Informe para el profesor ----------
create or replace function public.class_report(p_class uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_class_teacher(p_class) then raise exception 'NOT_ALLOWED'; end if;
  return jsonb_build_object(
    'students', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', m.student_id, 'name', m.display_name, 'joinedAt', m.joined_at,
        'lessons', coalesce(jsonb_array_length(p.lesson_done), 0), 'xp', coalesce(p.xp, 0),
        'answers', coalesce(a.total, 0), 'correct', coalesce(a.good, 0), 'lastAt', a.last_at
      ) order by m.display_name)
      from public.class_members m
      left join public.progress p on p.user_id = m.student_id and p.course_id = 'class-' || p_class::text
      left join (
        select student_id, count(*) total, count(*) filter (where ok) good, max(created_at) last_at
        from public.class_answers where class_id = p_class group by student_id
      ) a on a.student_id = m.student_id
      where m.class_id = p_class
    ), '[]'::jsonb),
    'modules', coalesce((
      select jsonb_agg(jsonb_build_object('id', x.module_id, 'answers', x.total, 'correct', x.good))
      from (select module_id, count(*) total, count(*) filter (where ok) good
            from public.class_answers where class_id = p_class group by module_id) x
    ), '[]'::jsonb),
    'questions', coalesce((
      select jsonb_agg(jsonb_build_object('id', x.question_id, 'answers', x.total, 'correct', x.good, 'students', x.students))
      from (select question_id, count(*) total, count(*) filter (where ok) good, count(distinct student_id) students
            from public.class_answers where class_id = p_class group by question_id) x
    ), '[]'::jsonb)
  );
end;
$$;

revoke all on function public.new_class_code(), public.is_class_teacher(uuid), public.is_class_member(uuid),
  public.join_class(text, text), public.log_class_answers(uuid, jsonb), public.class_report(uuid) from public, anon;
grant execute on function public.new_class_code(), public.is_class_teacher(uuid), public.is_class_member(uuid),
  public.join_class(text, text), public.log_class_answers(uuid, jsonb), public.class_report(uuid) to authenticated;

select 'LISTO: los salones de Repaso GO están activados' as resultado;
