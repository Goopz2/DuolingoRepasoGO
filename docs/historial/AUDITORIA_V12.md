# Auditoría V12

## Rediseño de acceso
- Portada responsive nueva, inspirada en jerarquías de apps educativas modernas pero con identidad propia de Repaso GO.
- Sin Google/Facebook ni OAuth social.
- Flujo: Bienvenida → Iniciar sesión / Crear cuenta → Perfil → Cuenta → Avatar.
- Recuperación de contraseña conservada.
- Backend Supabase existente conservado.

## Validaciones realizadas
- 31 archivos JS/JSX transpilados sintácticamente con TypeScript: OK.
- Metodología: 154 retos válidos.
- Ética: 128 retos válidos.
- global.css: llaves balanceadas.
- path-duo.css: llaves balanceadas.
- No hay llamadas a OAuth social en src/.

## Responsive
- Desktop: hero de dos columnas con formulario en pantallas dedicadas.
- Tablet: hero vertical y formularios centrados.
- Móvil: una columna, controles táctiles grandes, safe-area y sin panel partido.
- Breakpoints revisados: 900px, 600px, 380px y altura reducida.

## Build
El `npm install` del entorno de generación agotó el tiempo disponible antes de completar Vite. `npm run validate:data` sí pasó. En un equipo con npm funcional, ejecutar `npm install` y luego `npm run check` para la compilación real de Vite.
