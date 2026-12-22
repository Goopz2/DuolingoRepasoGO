-- ============================================================================
-- REPASO GO · APORTES (evaluaciones de un solo intento)
-- Ejecuta TODO este archivo en Supabase > SQL Editor. No borra datos y se puede
-- volver a ejecutar.
--
-- · El alumno entra con un enlace (?aporte=CODIGO), escribe su nombre completo y
--   responde una sola vez, sin crear cuenta.
-- · El aporte se asigna al correo del profesor. Solo lo ve quien entra con ese
--   correo usando Google (así el correo está comprobado).
-- · Para crear un aporte para un profesor, ejecuta aparte (cambia el correo):
--     insert into public.exams (owner_email, template, title, teacher_label)
--     values ('correo@gmail.com', 'lengua-3-u5', 'Aporte 5ta unidad · Lengua y Literatura', 'Nombre de la profe');
-- ============================================================================

create or replace function public.new_class_code()
returns text language sql volatile set search_path = '' as $$
  select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1), '')
  from generate_series(1, 6);
$$;

create table if not exists public.exams (
  id            uuid primary key default gen_random_uuid(),
  code          text not null unique default public.new_class_code(),
  owner_email   text not null check (owner_email = lower(trim(owner_email)) and position('@' in owner_email) > 1),
  template      text not null check (char_length(template) between 2 and 60),
  title         text not null check (char_length(title) between 2 and 120),
  teacher_label text not null default '' check (char_length(teacher_label) <= 60),
  open          boolean not null default true,
  created_at    timestamptz not null default now()
);
create index if not exists exams_owner_idx on public.exams (owner_email);

create table if not exists public.exam_submissions (
  id           uuid primary key default gen_random_uuid(),
  exam_id      uuid not null references public.exams (id) on delete cascade,
  student_name text not null check (char_length(student_name) between 3 and 80),
  name_key     text not null,                       -- nombre sin tildes ni mayúsculas: evita dos envíos con el mismo nombre
  device       text not null check (char_length(device) between 6 and 64),
  answers      jsonb not null check (jsonb_typeof(answers) = 'object' and octet_length(answers::text) < 20000),
  marks        jsonb not null default '{}'::jsonb check (jsonb_typeof(marks) = 'object' and octet_length(marks::text) < 20000),
  score        numeric(5, 2),
  reviewed     boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (exam_id, name_key)
);
create index if not exists exam_submissions_exam_idx on public.exam_submissions (exam_id);
create index if not exists exam_submissions_device_idx on public.exam_submissions (exam_id, device);

drop trigger if exists exam_submissions_set_updated_at on public.exam_submissions;
create trigger exam_submissions_set_updated_at before update on public.exam_submissions
for each row execute function public.set_updated_at();

-- ¿La persona con sesión es la dueña del aporte? Debe haber entrado con Google con ese correo.
create or replace function public.is_exam_owner(p_exam uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.exams e
    join auth.users u on u.id = (select auth.uid())
    where e.id = p_exam
      and lower(u.email) = e.owner_email
      and u.email_confirmed_at is not null
      and coalesce(u.raw_app_meta_data -> 'providers', '[]'::jsonb) ? 'google'
  );
$$;

create or replace function public.exam_name_key(p_name text)
returns text language sql immutable set search_path = '' as $$
  select lower(translate(regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g'),
    'ÁÉÍÓÚÜÑáéíóúüñÀÈÌÒÙàèìòù', 'AEIOUUNaeiouunAEIOUaeiou'));
$$;

-- ---------- Permisos ----------
alter table public.exams enable row level security;
alter table public.exam_submissions enable row level security;

revoke all on public.exams, public.exam_submissions from anon, authenticated;
grant select on public.exams to authenticated;
grant update (open) on public.exams to authenticated;
grant select, delete on public.exam_submissions to authenticated;
grant update (marks, score, reviewed) on public.exam_submissions to authenticated;

drop policy if exists "exams_select" on public.exams;
create policy "exams_select" on public.exams for select to authenticated using (public.is_exam_owner(id));
drop policy if exists "exams_update" on public.exams;
create policy "exams_update" on public.exams for update to authenticated
  using (public.is_exam_owner(id)) with check (public.is_exam_owner(id));

drop policy if exists "exam_subs_select" on public.exam_submissions;
create policy "exam_subs_select" on public.exam_submissions for select to authenticated using (public.is_exam_owner(exam_id));
drop policy if exists "exam_subs_update" on public.exam_submissions;
create policy "exam_subs_update" on public.exam_submissions for update to authenticated
  using (public.is_exam_owner(exam_id)) with check (public.is_exam_owner(exam_id));
drop policy if exists "exam_subs_delete" on public.exam_submissions;
create policy "exam_subs_delete" on public.exam_submissions for delete to authenticated using (public.is_exam_owner(exam_id));

-- ---------- Funciones para el alumno (no necesita cuenta) ----------
create or replace function public.exam_info(p_code text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v public.exams;
begin
  select * into v from public.exams where code = upper(regexp_replace(coalesce(p_code, ''), '[^a-zA-Z0-9]', '', 'g'));
  if v.id is null then raise exception 'EXAM_NOT_FOUND'; end if;
  return jsonb_build_object('title', v.title, 'template', v.template, 'teacher', v.teacher_label, 'open', v.open);
end;
$$;

-- ¿Ya se envió desde este dispositivo? (si el profesor da otro intento, vuelve a quedar libre)
create or replace function public.exam_check(p_code text, p_device text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce((
    select jsonb_build_object('sent', true, 'name', s.student_name)
    from public.exam_submissions s join public.exams e on e.id = s.exam_id
    where e.code = upper(regexp_replace(coalesce(p_code, ''), '[^a-zA-Z0-9]', '', 'g')) and s.device = p_device
    order by s.created_at desc limit 1
  ), jsonb_build_object('sent', false));
$$;

create or replace function public.exam_submit(p_code text, p_name text, p_device text, p_answers jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v public.exams;
  v_name text := left(regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g'), 80);
  v_id uuid;
begin
  select * into v from public.exams where code = upper(regexp_replace(coalesce(p_code, ''), '[^a-zA-Z0-9]', '', 'g'));
  if v.id is null then raise exception 'EXAM_NOT_FOUND'; end if;
  if not v.open then raise exception 'EXAM_CLOSED'; end if;
  if array_length(regexp_split_to_array(v_name, ' '), 1) < 2 or char_length(v_name) < 5 then raise exception 'BAD_NAME'; end if;
  if (select count(*) from public.exam_submissions where exam_id = v.id) >= 300 then raise exception 'EXAM_FULL'; end if;
  insert into public.exam_submissions (exam_id, student_name, name_key, device, answers)
    values (v.id, v_name, public.exam_name_key(v_name), left(coalesce(p_device, ''), 64), coalesce(p_answers, '{}'::jsonb))
    returning id into v_id;
  return v_id;
exception when unique_violation then
  raise exception 'ALREADY_SENT';
end;
$$;

revoke all on function public.is_exam_owner(uuid), public.exam_name_key(text), public.exam_info(text),
  public.exam_check(text, text), public.exam_submit(text, text, text, jsonb) from public;
grant execute on function public.is_exam_owner(uuid) to authenticated;
grant execute on function public.exam_info(text), public.exam_check(text, text),
  public.exam_submit(text, text, text, jsonb) to anon, authenticated;

select 'LISTO: los aportes de Repaso GO están activados' as resultado;
