# Auditoría V13.2

## Avatares
- Se eliminó el sistema que insertaba el SVG maestro completo dentro de cada tarjeta.
- Se generaron 18 SVG independientes, uno por animal.
- Se eliminó el fondo azul global y la capa de sombra azul original del SVG maestro.
- Fondo, borde superior y sombra inferior ahora dependen de `avatar_bg`.
- Se forzó `overflow:hidden` en avatar y tarjetas para evitar desbordes.
- Se validaron los 18 SVG con parser XML.

## Autenticación
- Login normaliza el correo a minúsculas.
- Registro distingue cuenta existente cuando Supabase devuelve identidad vacía.
- Con Confirm email activo, el usuario pasa a la pantalla de confirmación.
- Errores `email_not_confirmed` e `invalid_credentials` tienen mensajes distintos.
- Recuperación de contraseña permanece disponible.
- Se incluye `SUPABASE_AUTH_DIAGNOSTICO.sql` (solo lectura).

## Validaciones
- Metodología: 154 retos OK.
- Ética: 128 retos OK.
- 31 archivos JS/JSX parseados sin errores sintácticos.
- 0 imports locales faltantes.
- 18 SVG individuales válidos.

## Build
El build real de Vite requiere las dependencias npm. En el entorno de auditoría, `npm install` agotó el tiempo de red. Ejecutar en PC:

```powershell
npm install
npm run check
```
