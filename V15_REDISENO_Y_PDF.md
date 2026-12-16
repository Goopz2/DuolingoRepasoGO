# V15 · Rediseño fiel a Duolingo + base para "PDF → repaso"

## 1. Sistema de diseño

Toda la UI se reescribió sobre un único sistema basado en `DESIGN.md` (Duolingo):

| Archivo | Contenido |
|---|---|
| `src/styles/tokens.css` | Colores (Eager Green `#58cc02`, Spark Blue `#1cb0f6`, Charcoal, Pencil Gray…), tipografía, espaciado (base 4px), radios (12px) |
| `src/styles/base.css` | Botones "sticker" (`.btn`, `.btn-secondary`, `.btn-outline`…), barra de progreso, campos, tarjetas |
| `src/styles/shell.css` | Barra lateral, barra superior, navegación inferior, carril derecho, capas a pantalla completa |
| `src/styles/path.css` | Ruta de lecciones (nodos en zigzag, globo "EMPEZAR", cartel de unidad fijo) |
| `src/styles/lesson.css` | Retos, opciones numeradas, pie verde/rojo de corrección, tarjetas, resultados |
| `src/styles/screens.css` | Bienvenida, acceso, materias, centros, perfil, importador de PDF |

Reglas: tipografía Nunito (sustituto de *feather* / *duolingo-sans*), sin degradados ni sombras difusas, solo el "borde inferior" sólido de 4px que da el efecto de botón presionable. No escribas colores sueltos: usa las variables de `tokens.css`.

Breakpoints: `<768px` móvil (barra superior + navegación inferior) · `768–1159px` barra lateral compacta · `≥1160px` escritorio completo con carril derecho.

Se eliminaron `global.css` y `path-duo.css` (capas de versiones anteriores con `!important`).

## 2. Flujo "Subir PDF → materia de repaso"

```
PdfImport.jsx  ──►  extractPdfText.js  ──►  generateCourse.js  ──►  POST /api/generate-course  ──►  IA
 (3 pasos)          (pdf.js, en el         (normaliza + valida        (netlify/functions/
                     navegador)             con courseSchema.js)        generate-course.mjs)
                                   │
                                   ▼
                     customCourses.js (guarda) ──► useCourses.js (registro) ──► aparece en el selector
```

| Pieza | Estado |
|---|---|
| Lectura de PDF en el navegador (`src/features/pdf-import/extractPdfText.js`) | **Funciona.** pdf.js se carga solo al abrir el importador. Detecta PDF escaneados sin texto. |
| Pantalla de importación (`PdfImport.jsx`) | **Funciona.** Nombre, ícono, color, arrastrar PDF, vista previa de diapositivas. |
| Esquema y validación (`src/lib/courseSchema.js`) | **Funciona.** Lo usa también `npm run validate:data`. |
| Registro de materias creadas (`src/lib/customCourses.js`, `src/hooks/useCourses.js`) | **Funciona** en `localStorage` por usuario. |
| Generador con IA (`netlify/functions/generate-course.mjs` + `netlify/lib/courseGenerator.mjs`) | **Conectado a Gemini** (gratis, `netlify/lib/gemini.mjs`) y a Claude. Se activa al configurar `GEMINI_API_KEY` o `ANTHROPIC_API_KEY`. |
| Control de acceso (`netlify/lib/auth.mjs`) | Solo usuarios con sesión de Supabase pueden generar (cada llamada consume créditos). |
| Sincronizar materias creadas en Supabase | Hecho. La tabla se crea con `SUPABASE_SETUP_COMPLETO.sql`. |

### Activar el generador

1. Crea una clave gratis en https://aistudio.google.com/apikey (Google exige ser mayor de 18 años).
2. **Vercel:** Settings → Environment Variables → agrega `GEMINI_API_KEY` y vuelve a desplegar. (En Netlify: Site settings → Environment variables.)
3. **Local:** agrega `GEMINI_API_KEY=...` a tu `.env` y corre `npm run dev`; Vite sirve `/api/generate-course` con la misma función.

La key vive solo en el servidor: nunca le pongas el prefijo `VITE_` (eso la publicaría en el navegador).

Se usa `gemini-4-hydrogen` y, si se agota su cupo gratis, `gemini-3.5-flash-lite`. En el plan gratuito Google puede usar el texto enviado para mejorar sus productos.

Para usar Claude (de pago): `ANTHROPIC_API_KEY` y, si también hay clave de Gemini, `AI_PROVIDER=claude`. Opcionales: `AI_MODEL` (por defecto `claude-opus-5-5`) y `AI_EFFORT` (`low` por defecto; `medium` da retos algo mejores pero tarda más).

### Cómo se genera (y por qué en partes)

Netlify corta cada función a los **60 segundos**, así que el navegador divide el trabajo:

1. `step: "outline"` → la IA lee todas las diapositivas y propone de 3 a 8 módulos con sus ideas clave y sus páginas.
2. `step: "module"` → por cada módulo (2 en paralelo), la IA escribe 6 preguntas, 2 casos, 1 "marca todas", 1 ordenar (si hay un proceso) y tarjetas, usando solo las diapositivas de ese módulo.
3. El navegador mezcla las opciones (para que la correcta no quede siempre en la A), descarta retos repetidos, valida todo con `courseSchema.js` y guarda la materia.

Cada llamada usa salida JSON con esquema, así que la respuesta siempre se puede leer. Si un módulo falla tres veces se omite y la app lo avisa; el resto de la materia se guarda igual. Si Claude rechaza una solicitud, su API la reintenta sola con otro modelo (`fallbacks: "default"`).

### Contrato del endpoint

```
POST /api/generate-course          Authorization: Bearer <token de sesión de Supabase>
{ "step": "outline", "title": "Redes", "sources": [{ "fileName": "clase1.pdf", "slides": [{ "page": 1, "text": "..." }] }] }
{ "step": "module",  "title": "Redes", "module": { "title", "desc", "notes" }, "slides": [{ "page", "text" }] }

→ 200 { "data": ... }
→ 401 sin sesión · 501 sin clave de IA · 429 cupo gratis agotado · 504 la IA tardó más de 50 s (el navegador reintenta)
```

## 3. Modo demo (solo desarrollo)

Para probar sin iniciar sesión: `npm run dev` y abre `http://localhost:5173/?demo`. Usa un usuario local y no toca Supabase. No existe en el build de producción.

## 4. Otros cambios

- El service worker solo se registra en producción (antes cacheaba los módulos de Vite en desarrollo).
- Atajos de teclado en lecciones: `1–4` eligen opción, `Enter` comprueba / continúa.
- Las ilustraciones de la mascota ya no tienen el recuadro gris de fondo.
- La pantalla de resultados muestra todo el XP ganado en la sesión.
