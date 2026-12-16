-- REPASO GO V13 · MIGRACION DE AVATAR
-- Ejecuta este archivo una sola vez si YA ejecutaste el setup de V11/V12.

alter table public.profiles
  add column if not exists avatar_bg text default '#74A7D6';

update public.profiles
set avatar_bg = '#74A7D6'
where avatar_bg is null or trim(avatar_bg) = '';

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
