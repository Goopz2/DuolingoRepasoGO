-- ============================================================================
-- REPASO GO · CUENTAS: límite diario de IA y borrar la propia cuenta
-- Ejecuta todo este archivo en Supabase > SQL Editor. Se puede repetir sin problema.
-- No modifica ninguna tabla anterior.
-- ============================================================================

-- 1) LÍMITE DIARIO DE IA
-- Cuenta las llamadas al generador por persona y por día (hora de Ecuador).
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null,
  used    integer not null default 0 check (used >= 0),
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security; -- sin políticas: solo se usa desde la función de abajo
revoke all on public.ai_usage from anon, authenticated;

-- Apunta una llamada si queda cupo. p_reserve: cuántas necesita en total lo que se va a empezar,
-- para no dejar una materia a medias. Devuelve las que quedan, o -1 si ya no hay.
create or replace function public.use_ai(p_reserve integer default 1)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  c_limit constant integer := 60; -- unas 5 materias grandes
  v_user  uuid := auth.uid();
  v_day   date := (now() at time zone 'America/Guayaquil')::date;
  v_need  integer := least(greatest(coalesce(p_reserve, 1), 1), 20);
  v_used  integer;
begin
  if v_user is null then raise exception 'no_session'; end if;
  delete from public.ai_usage where user_id = v_user and day < v_day - 30;
  insert into public.ai_usage as u (user_id, day, used) values (v_user, v_day, 1)
  on conflict (user_id, day) do update set used = u.used + 1 where u.used + v_need <= c_limit
  returning u.used into v_used;
  if v_used is null then return -1; end if;
  return c_limit - v_used;
end;
$$;

-- 2) BORRAR MI CUENTA
-- Al borrar el usuario se van solos su perfil, progreso, materias, salones y aportes (on delete cascade).
-- Las cuentas con aportes hechos a medida (tabla exams) no se pueden borrar desde la app.
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then raise exception 'no_session'; end if;
  if exists (select 1 from public.exams e join auth.users u on lower(u.email) = lower(e.owner_email) where u.id = v_user) then
    raise exception 'has_exams';
  end if;
  delete from auth.users where id = v_user;
end;
$$;

revoke all on function public.use_ai(integer), public.delete_my_account() from public, anon;
grant execute on function public.use_ai(integer), public.delete_my_account() to authenticated;
