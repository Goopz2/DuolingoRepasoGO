-- ============================================================================
-- REPASO GO · CREADOR DE APORTES (los que arma cada profesor desde su panel)
-- Ejecuta TODO este archivo en Supabase > SQL Editor, después de 1_base.sql.
-- No borra datos y se puede volver a ejecutar.
--
-- Es independiente de 3_aportes.sql: usa otras tablas, otras funciones y códigos
-- de 7 caracteres (los de 3_aportes.sql son de 6). No modifica nada de aquel archivo.
--
-- · content  lo que ve el alumno: preguntas y opciones, sin decir cuál es la correcta.
-- · keys     las respuestas correctas. Solo las recibe el profesor dueño del aporte.
-- ============================================================================

create or replace function public.new_aporte_code()
returns text language sql volatile set search_path = '' as $$
  select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1), '')
  from generate_series(1, 7);
$$;

create table if not exists public.aportes (
  id            uuid primary key default gen_random_uuid(),
  owner_id      uuid not null references auth.users (id) on delete cascade,
  code          text not null unique default public.new_aporte_code(),
  title         text not null check (char_length(title) between 2 and 120),
  teacher_label text not null default '' check (char_length(teacher_label) <= 60),
  content       jsonb not null check (jsonb_typeof(content -> 'sections') = 'array' and octet_length(content::text) < 3000000),
  keys          jsonb not null check (jsonb_typeof(keys) = 'object' and octet_length(keys::text) < 60000),
  open          boolean not null default true,
  created_at    timestamptz not null default now()
);
create index if not exists aportes_owner_idx on public.aportes (owner_id);

create table if not exists public.aporte_submissions (
  id           uuid primary key default gen_random_uuid(),
  aporte_id    uuid not null references public.aportes (id) on delete cascade,
  student_name text not null check (char_length(student_name) between 3 and 80),
  name_key     text not null,                       -- nombre sin tildes ni mayúsculas: evita dos envíos con el mismo nombre
  device       text not null check (char_length(device) between 6 and 64),
  answers      jsonb not null check (jsonb_typeof(answers) = 'object' and octet_length(answers::text) < 20000),
  marks        jsonb not null default '{}'::jsonb check (jsonb_typeof(marks) = 'object' and octet_length(marks::text) < 20000),
  score        numeric(6, 2),
  reviewed     boolean not null default false,
  created_at   timestamptz not null default now(),
  unique (aporte_id, name_key)
);
create index if not exists aporte_submissions_device_idx on public.aporte_submissions (aporte_id, device);

create or replace function public.is_aporte_owner(p_aporte uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.aportes a where a.id = p_aporte and a.owner_id = (select auth.uid()));
$$;

-- ---------- Permisos ----------
alter table public.aportes enable row level security;
alter table public.aporte_submissions enable row level security;

revoke all on public.aportes, public.aporte_submissions from anon, authenticated;
grant select, delete on public.aportes to authenticated;
grant update (open) on public.aportes to authenticated;
grant select, delete on public.aporte_submissions to authenticated;
grant update (marks, score, reviewed) on public.aporte_submissions to authenticated;

drop policy if exists "aportes_select" on public.aportes;
create policy "aportes_select" on public.aportes for select to authenticated using (owner_id = (select auth.uid()));
drop policy if exists "aportes_update" on public.aportes;
create policy "aportes_update" on public.aportes for update to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
drop policy if exists "aportes_delete" on public.aportes;
create policy "aportes_delete" on public.aportes for delete to authenticated using (owner_id = (select auth.uid()));

drop policy if exists "aporte_subs_select" on public.aporte_submissions;
create policy "aporte_subs_select" on public.aporte_submissions for select to authenticated using (public.is_aporte_owner(aporte_id));
drop policy if exists "aporte_subs_update" on public.aporte_submissions;
create policy "aporte_subs_update" on public.aporte_submissions for update to authenticated
  using (public.is_aporte_owner(aporte_id)) with check (public.is_aporte_owner(aporte_id));
drop policy if exists "aporte_subs_delete" on public.aporte_submissions;
create policy "aporte_subs_delete" on public.aporte_submissions for delete to authenticated using (public.is_aporte_owner(aporte_id));

-- ---------- Crear o corregir (solo con sesión) ----------
-- Con p_id vacío crea uno nuevo. Un aporte que ya tiene respuestas no se puede cambiar.
create or replace function public.aporte_save(p_id uuid, p_title text, p_teacher text, p_content jsonb, p_keys jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := (select auth.uid());
  v_id uuid;
begin
  if v_user is null then raise exception 'NO_SESSION'; end if;
  if jsonb_typeof(p_content -> 'sections') is distinct from 'array'
    or jsonb_array_length(p_content -> 'sections') not between 1 and 60 then raise exception 'BAD_CONTENT'; end if;
  if p_id is null then
    if (select count(*) from public.aportes where owner_id = v_user) >= 100 then raise exception 'TOO_MANY'; end if;
    insert into public.aportes (owner_id, title, teacher_label, content, keys)
      values (v_user, trim(p_title), trim(coalesce(p_teacher, '')), p_content, p_keys)
      returning id into v_id;
    return v_id;
  end if;
  select id into v_id from public.aportes where id = p_id and owner_id = v_user for update;
  if v_id is null then raise exception 'EXAM_NOT_FOUND'; end if;
  if exists (select 1 from public.aporte_submissions where aporte_id = v_id) then raise exception 'HAS_ANSWERS'; end if;
  update public.aportes set title = trim(p_title), teacher_label = trim(coalesce(p_teacher, '')), content = p_content, keys = p_keys where id = v_id;
  return v_id;
end;
$$;

-- ---------- Funciones para el alumno (no necesita cuenta) ----------
create or replace function public.aporte_info(p_code text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v public.aportes;
begin
  select * into v from public.aportes where code = upper(regexp_replace(coalesce(p_code, ''), '[^a-zA-Z0-9]', '', 'g'));
  if v.id is null then raise exception 'EXAM_NOT_FOUND'; end if;
  return jsonb_build_object('title', v.title, 'teacher', v.teacher_label, 'open', v.open, 'content', v.content);
end;
$$;

create or replace function public.aporte_check(p_code text, p_device text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce((
    select jsonb_build_object('sent', true, 'name', s.student_name)
    from public.aporte_submissions s join public.aportes a on a.id = s.aporte_id
    where a.code = upper(regexp_replace(coalesce(p_code, ''), '[^a-zA-Z0-9]', '', 'g')) and s.device = p_device
    order by s.created_at desc limit 1
  ), jsonb_build_object('sent', false));
$$;

create or replace function public.aporte_submit(p_code text, p_name text, p_device text, p_answers jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_aporte uuid;
  v_open boolean;
  v_name text := left(regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g'), 80);
  v_key text;
  v_id uuid;
begin
  -- «for share»: el profesor no puede cambiar las preguntas mientras entra una respuesta.
  select id, open into v_aporte, v_open from public.aportes
    where code = upper(regexp_replace(coalesce(p_code, ''), '[^a-zA-Z0-9]', '', 'g')) for share;
  if v_aporte is null then raise exception 'EXAM_NOT_FOUND'; end if;
  if not v_open then raise exception 'EXAM_CLOSED'; end if;
  if array_length(regexp_split_to_array(v_name, ' '), 1) < 2 or char_length(v_name) < 5 then raise exception 'BAD_NAME'; end if;
  if (select count(*) from public.aporte_submissions where aporte_id = v_aporte) >= 300 then raise exception 'EXAM_FULL'; end if;
  v_key := lower(translate(v_name, 'ÁÉÍÓÚÜÑáéíóúüñÀÈÌÒÙàèìòù', 'AEIOUUNaeiouunAEIOUaeiou'));
  insert into public.aporte_submissions (aporte_id, student_name, name_key, device, answers)
    values (v_aporte, v_name, v_key, left(coalesce(p_device, ''), 64), coalesce(p_answers, '{}'::jsonb))
    returning id into v_id;
  return v_id;
exception when unique_violation then
  raise exception 'ALREADY_SENT';
end;
$$;

revoke all on function public.new_aporte_code(), public.is_aporte_owner(uuid), public.aporte_save(uuid, text, text, jsonb, jsonb),
  public.aporte_info(text), public.aporte_check(text, text), public.aporte_submit(text, text, text, jsonb) from public, anon, authenticated;
grant execute on function public.is_aporte_owner(uuid), public.aporte_save(uuid, text, text, jsonb, jsonb) to authenticated;
grant execute on function public.aporte_info(text), public.aporte_check(text, text),
  public.aporte_submit(text, text, text, jsonb) to anon, authenticated;

select 'LISTO: cada profesor ya puede crear sus aportes' as resultado;
