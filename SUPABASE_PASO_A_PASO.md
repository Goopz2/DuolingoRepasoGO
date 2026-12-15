# Supabase · Repaso GO V11

## Haz esto una sola vez

1. Entra a tu proyecto de Supabase.
2. Ve a **SQL Editor** → **New query**.
3. Abre `SUPABASE_SETUP_COMPLETO.sql` de este proyecto.
4. Copia TODO el contenido, pégalo en Supabase y pulsa **Run**.
5. Debe terminar sin errores.

El script crea/repara automáticamente:

- `profiles`: perfil de cada estudiante.
- `progress`: XP, racha, lecciones, dominio, errores y simulacros por materia.
- relaciones con `auth.users`.
- trigger que crea el perfil al registrarse.
- Row Level Security para que cada usuario solo pueda acceder a sus propias filas.

## Authentication

En Supabase ve a **Authentication → Providers**:

- Email: **ON**.
- Google: puedes dejarlo **OFF**. La aplicación V11 no usa Google.

### Confirmación de correo

Para una experiencia sencilla mientras pruebas puedes desactivar temporalmente **Confirm email**. Así una cuenta entra inmediatamente después de registrarse.

Si quieres mantener la confirmación (recomendable al publicar), déjala activada y configura las URLs siguientes.

## URL Configuration

En **Authentication → URL Configuration**:

- **Site URL**: tu dominio de producción de Netlify, por ejemplo `https://tu-sitio.netlify.app`.
- **Redirect URLs** agrega:
  - `http://localhost:5173/**`
  - `https://tu-sitio.netlify.app/**`

Esto se usa para confirmación de correo y recuperación de contraseña.

## Netlify

La V11 tiene una configuración de Supabase de respaldo para evitar la pantalla "Falta configurar Supabase". Aun así, es recomendable crear en Netlify → Site configuration → Environment variables:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

con los mismos valores de tu `.env`.

## Probar

1. `npm install`
2. `npm run check`
3. `npm run dev`
4. Crea una cuenta nueva.
5. Completa una lección.
6. Recarga la página.
7. Cierra sesión y vuelve a entrar.
8. Comprueba que el progreso sigue guardado.

## V13 · Fondo personalizable del avatar

Si ya ejecutaste este setup antes de actualizar a V13, NO vuelvas a crear las tablas. Ejecuta únicamente `SUPABASE_MIGRACION_AVATAR_FONDO.sql` una vez. Agrega la columna `avatar_bg` y actualiza el trigger de registro sin borrar progreso.
