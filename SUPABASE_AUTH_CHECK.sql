-- REPASO GO · DIAGNÓSTICO DE CUENTAS (solo lectura)
-- Ejecuta esto en SQL Editor si una cuenta no puede iniciar sesión.
select
  id,
  email,
  email_confirmed_at,
  last_sign_in_at,
  created_at,
  raw_app_meta_data->>'provider' as provider
from auth.users
order by created_at desc;

-- Qué mirar:
-- email_confirmed_at = NULL  -> todavía no confirmó el correo.
-- provider distinto de 'email' en una cuenta antigua -> pudo haberse creado con Google.
-- En ese caso usa "¿Olvidaste tu contraseña?" para crear una contraseña de acceso por email.
