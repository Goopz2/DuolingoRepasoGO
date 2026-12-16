# Auditoría V13.1

## Corregido
- Avatares recortados individualmente desde el SVG maestro suministrado por el usuario mediante viewBox exacto.
- Se eliminó del sprite el fondo azul y la sombra azul fija.
- Fondo del avatar editable.
- Sombra del avatar derivada automáticamente del color de fondo (aprox. 30% más oscura).
- Sombra de la tarjeta y silueta cambian junto al fondo.
- Compatibilidad con claves de avatar antiguas.
- Inicio de sesión normaliza el correo a minúsculas.
- Registro detecta la respuesta obfuscada de Supabase para un correo que ya existe.
- Pantalla específica de confirmación de correo.
- Botón para reenviar confirmación.
- Botón "Ya confirmé" que vuelve a intentar el login.
- Mensajes diferenciados para email no confirmado, credenciales inválidas, email existente y errores SMTP.
- Redirect de confirmación y recuperación apunta a la raíz de la app.

## Validación ejecutada
- `node scripts/validate-data.mjs`: OK (154 retos Metodología, 128 retos Ética).
- Parseo de todos los JS/JSX con TypeScript: 0 errores sintácticos.
- `vite build`: no pudo ejecutarse en este entorno porque `vite` no está instalado y `npm install` agotó el tiempo de red. Ejecutar `npm install && npm run check` en el PC del usuario.
