# Auditoría Repaso GO V11

## Cambios de autenticación
- Eliminado Google OAuth del frontend y AuthContext.
- Acceso únicamente por email + contraseña.
- Registro en 2 pasos: datos básicos -> avatar.
- Recuperación de contraseña por correo.
- Supabase client con fallback público para evitar el error visual de configuración en Netlify.

## Base de datos
- `profiles` relacionado 1:1 con `auth.users`.
- `progress` relacionado N:1 con `auth.users` y PK `(user_id, course_id)`.
- Trigger `handle_new_user` crea perfil al registrarse.
- Backfill para usuarios ya existentes.
- RLS y grants limitados a la fila del usuario autenticado.
- `updated_at` automático.

## Validaciones ejecutadas
- Banco Metodología: 9 módulos, 27 lecciones, 154 retos: OK.
- Banco Ética: 8 módulos, 24 lecciones, 128 retos: OK.
- Todos los archivos JS/JSX parseados con TypeScript en modo noEmit: OK.
- Imports relativos faltantes: 0.
- Balance de llaves CSS global.css: 0.
- Balance de llaves CSS path-duo.css: 0.
- Referencias de Google OAuth en código de autenticación: 0.

## Build Vite en este entorno
Se intentó `npm ci`, pero el entorno no consiguió descargar todas las dependencias del registro npm antes del timeout. Por eso no se generó `dist` aquí. El código sí pasó las validaciones estáticas anteriores. En Windows usa `npm install` y `npm run check`; tu entorno ya había instalado las dependencias correctamente en pruebas anteriores.
