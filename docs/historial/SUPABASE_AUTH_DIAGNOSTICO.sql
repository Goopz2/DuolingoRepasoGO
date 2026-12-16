-- Repaso GO · diagnóstico de cuentas (solo lectura)
-- NO modifica nada. Úsalo si una cuenta confirmada no puede iniciar sesión.
select
  u.id,
  u.email,
  u.email_confirmed_at,
  u.last_sign_in_at,
  u.raw_app_meta_data->>'provider' as provider_principal,
  coalesce(array_agg(distinct i.provider) filter (where i.provider is not null), '{}') as identidades
from auth.users u
left join auth.identities i on i.user_id = u.id
group by u.id, u.email, u.email_confirmed_at, u.last_sign_in_at, u.raw_app_meta_data
order by u.created_at desc;

-- Lectura rápida:
-- email_confirmed_at con fecha = correo confirmado.
-- identidades {email} = puede iniciar con correo/contraseña si conoce su contraseña.
-- identidades {google} sin email = cuenta antigua de Google; usa "Olvidaste tu contraseña"
-- para establecer acceso por contraseña o crea una cuenta de prueba nueva.
