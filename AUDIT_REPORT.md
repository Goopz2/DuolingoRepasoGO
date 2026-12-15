# Auditoría técnica · Repaso GO V9

## Correcciones aplicadas

- Caché local separado por usuario y materia para evitar mezclar progreso entre cuentas en el mismo dispositivo.
- Migración segura del progreso local antiguo al primer usuario que lo usa.
- Fecha diaria y racha calculadas con la fecha local del dispositivo en vez de UTC.
- Reintento de flashcards corregido: si la última tarjeta se marca como “Necesito repetir”, ya no se cierra antes de repetirla.
- Combo máximo del simulacro corregido en la última respuesta.
- Sesiones sin preguntas ahora muestran un estado seguro en vez de romper React.
- IDs de errores/preguntas estables para que una reordenación futura del banco no cambie qué pregunta quedó guardada como error; mantiene compatibilidad con índices antiguos.
- Eliminación de duplicados al rellenar microlecciones con preguntas de respaldo.
- Resultados de simulacro/repaso muestran una etiqueta correcta, no siempre “Lección completada”.
- Manejo más seguro de errores de sesión y sincronización de Supabase.
- Service worker actualizado para reducir pantallas antiguas/stale después de desplegar una nueva versión.
- Fallback SPA añadido para Netlify y Vercel.
- `overflow-x: clip` para evitar que el scroll horizontal rompa elementos `position: sticky`.
- Corrección de desborde en escritorio de ancho medio (1050–1249 px): se oculta el rail derecho hasta que realmente cabe.
- Safe area inferior corregida para la navegación fija en iPhone/PWA.
- Se eliminó una carga duplicada de Google Fonts desde CSS (las fuentes ya se cargan en `index.html`).

## Validaciones realizadas

- 29 archivos JS/JSX transpilados con TypeScript 5.8: **0 errores de sintaxis**.
- Todos los `.js` comprobados con `node --check`: **OK**.
- `global.css` y `path-duo.css` parseados con PostCSS: **OK**.
- Imports locales: **0 archivos faltantes**.
- Metodología: 9 módulos, 27 microlecciones, 154 retos, IDs estables únicos: **OK**.
- Ética: 8 módulos, 24 microlecciones, 128 retos, IDs estables únicos: **OK**.

## Build de Vite

Se intentó ejecutar `npm ci` y posteriormente `npm run build`. El entorno de auditoría no tiene acceso DNS al registro de npm (`EAI_AGAIN`), por lo que no pudo descargar React/Vite/Supabase y no fue posible generar `dist/` aquí.

En una PC con internet, la comprobación final es:

```bash
npm ci
npm run check
```

`npm run check` ejecuta primero la validación interna de los bancos y después `vite build`.
