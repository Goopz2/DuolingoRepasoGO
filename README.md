> **V15:** interfaz rediseñada según `DESIGN.md` (estilo Duolingo) y base lista para crear materias desde PDF. Lee `V15_REDISENO_Y_PDF.md`.

# IMPORTANTE — V10.1 lista para tu backend actual

Para tu proyecto existente **NO hace falta ejecutar una migración SQL**. Los datos nuevos de perfil se guardan en Supabase Auth metadata. La carpeta `supabase/` queda solo para instalaciones nuevas desde cero.

La forma más fácil de ejecutar es hacer doble clic en `INICIAR_REPASO_GO.bat`.

---

# Repaso GO

Aplicación **mobile-first** de estudio gamificado construida con React + Vite. La pantalla inicial pide iniciar sesión con Google y luego permite elegir la materia que quieres repasar. Cada usuario tiene su propia cuenta y, dentro de ella, cada curso conserva por separado su XP, racha, dominio, errores e historial de simulacros — todo guardado en la nube con Supabase.

## Materias incluidas

- **Metodología de la Investigación**: conserva la ruta, preguntas, casos, tarjetas y simulacros del proyecto original.
- **Ética**: curso creado a partir de las diapositivas entregadas para esta materia, con ruta propia, microlecciones, casos de análisis y simulacros.

## Sistema de estudio

Cada materia incluye:

1. **Ruta de aprendizaje** por unidades.
2. **Conceptos** para fijar teoría.
3. **Práctica** con selección, multiselección y ordenamiento.
4. **Casos** para aplicar conceptos en situaciones concretas.
5. **Repaso adaptativo** de los módulos con menor dominio.
6. **Errores guardados** hasta resolverlos correctamente.
7. **Tarjetas** de memoria.
8. **Simulacro de 30 retos** con diagnóstico final.

La materia se puede cambiar desde el selector principal, desde el botón de materia de la barra superior en celular o desde el selector del menú lateral en escritorio.

## Cuentas y progreso en la nube

La app usa **Supabase** (plan gratuito, de sobra para ti y tus amigos) para dos cosas:

- **Autenticación**: inicio de sesión con Google. Nadie entra sin cuenta.
- **Base de datos**: una tabla `progress` con una fila por usuario y por materia (XP, racha, lecciones hechas, dominio, errores, sonido, historial de simulacros). Cada usuario **solo puede leer y escribir su propia fila** gracias a Row Level Security — tu progreso y el de tus amigos nunca se mezclan.

El `localStorage` del navegador se sigue usando como caché rápido **separado por usuario y materia** (para que la app cargue al instante y funcione un momento sin internet), pero la fuente de verdad ahora es Supabase, así que tu racha y tu XP te esperan aunque cambies de computador o celular.

---

## Configuración de Supabase (una sola vez)

### 1. Crear el proyecto

1. Entra a [supabase.com](https://supabase.com), crea una cuenta y un **New project** (plan Free).
2. Cuando el proyecto termine de aprovisionarse, ve a **Project Settings → Data API** y copia:
   - **Project URL** → será tu `VITE_SUPABASE_URL`
   - **anon / public key** → será tu `VITE_SUPABASE_ANON_KEY`

### 2. Crear las tablas

1. En el panel de Supabase, abre **SQL Editor → New query**.
2. Pega **todo** el contenido de [`supabase/schema.sql`](./supabase/schema.sql) (incluido en este proyecto) y dale **Run**.
3. Esto crea `profiles` (perfil de cada usuario) y `progress` (XP/racha/lecciones por usuario y materia), con seguridad a nivel de fila ya activada.

### 3. Crear credenciales de Google (OAuth)

1. Ve a [Google Cloud Console](https://console.cloud.google.com/) y crea un proyecto (o usa uno existente).
2. Ve a **APIs & Services → OAuth consent screen** (también llamado "Google Auth Platform"):
   - Tipo de usuario: **External**.
   - Nombre de la app, correo de soporte, etc. (puedes poner datos básicos, no hace falta logo).
   - En **Audience**, dentro de **Test users**, agrega los correos de Gmail tuyos y de tus amigos que van a usar la app.
   - **No hace falta publicar la app ni pasar la verificación de Google.** Mientras el proyecto solo pida los datos básicos de perfil (que es justo lo que Supabase pide para el login), el modo "Testing" funciona indefinidamente para hasta 100 usuarios — no expira a los 7 días como sí pasa cuando se piden permisos adicionales (Gmail, Drive, etc.).
3. Ve a **APIs & Services → Credentials → Create Credentials → OAuth client ID**:
   - Tipo de aplicación: **Web application**.
   - En **Authorized JavaScript origins** agrega la URL donde vivirá tu app, por ejemplo `http://localhost:5173` (desarrollo) y tu dominio de producción cuando lo tengas (Netlify/Vercel/Hostinger).
   - En **Authorized redirect URIs** agrega la **Callback URL** que te da Supabase (paso siguiente) — tiene el formato `https://TU-PROYECTO.supabase.co/auth/v1/callback`.
   - Guarda y copia el **Client ID** y **Client Secret**.

### 4. Conectar Google dentro de Supabase

1. En Supabase: **Authentication → Providers → Google**.
2. Actívalo y pega el **Client ID** y **Client Secret** del paso anterior.
3. Copia la **Callback URL** que se muestra ahí (es la que agregaste en Google Cloud) y guarda.
4. Ve a **Authentication → URL Configuration**:
   - **Site URL**: la URL principal de tu app (en desarrollo, `http://localhost:5173`; en producción, tu dominio final).
   - **Redirect URLs**: agrega `http://localhost:5173/*` y, cuando despliegues, `https://tu-dominio.com/*`.

### 5. Variables de entorno del proyecto

1. Copia `.env.example` a un archivo nuevo llamado `.env` (mismo folder).
2. Completa con los valores del paso 1:

```bash
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU-ANON-KEY
```

El archivo `.env` ya está en `.gitignore`, así que no se sube a ningún repositorio por accidente.

---

## Ejecutar en desarrollo

Requiere Node.js 18+.

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`, inicia sesión con una de las cuentas de Google que agregaste como *test user* y listo: tu progreso ya se guarda en Supabase.

## Producción

```bash
npm run build
```

El resultado se genera en `dist/`.

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Agrega `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en **Site settings → Environment variables**.

### Vercel

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Agrega `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en **Project Settings → Environment Variables**.

### Hostinger u otro hosting estático

Como las variables `VITE_...` se incrustan en el código al momento del build (no se leen en tiempo real), crea el archivo `.env` localmente con tus valores reales, corre `npm run build`, y sube el contenido de `dist/` a la carpeta pública del dominio.

> Importante: sea cual sea el hosting final, no olvides volver al paso 3 y agregar esa URL de producción tanto en **Authorized JavaScript origins** (Google Cloud) como en **Site URL / Redirect URLs** (Supabase). Si no, el login funcionará en `localhost` pero fallará en producción.

---

## Próximos pasos (ya con la base lista)

Con login y base de datos en pie, quedan preparados para más adelante:

- **Ranking entre amigos**: ya existe el XP por usuario en `progress`; solo falta una vista de solo-lectura (nombre + XP) y una pantalla que la muestre.
- **IA para exámenes simulacro / plan de estudio**: se puede sumar un endpoint o función que reciba diapositivas y genere preguntas nuevas para `courseData.js` / `ethicsData.js`, o que lea el `progress` del usuario para armar un plan personalizado.

---

## V10 · Cuentas, correo/contraseña y avatares

Esta versión amplía el acceso que antes era solo Google.

### Nuevas funciones
- Iniciar sesión con **Google**.
- Iniciar sesión con **correo + contraseña**.
- Crear una cuenta con nombre, usuario, correo y contraseña.
- Elegir uno de **8 avatares vectoriales** propios de Repaso GO.
- Recuperar / cambiar contraseña por correo.
- Perfil con XP total, racha, nivel y progreso por materia.
- Editar nombre, usuario y avatar.
- Los perfiles y el progreso siguen protegidos por Row Level Security.

### Migración necesaria en Supabase
Si ya tenías funcionando la V9, NO borres las tablas. Abre:

`supabase/migration_v10_auth_profile.sql`

Copia todo su contenido en **Supabase → SQL Editor → New query → Run**.

La migración agrega `username`, `avatar_key` y `updated_at` a `profiles`, conserva las cuentas existentes y actualiza el trigger de nuevos usuarios.

### Authentication
En **Supabase → Authentication → Providers**:
- Email debe estar activado para permitir correo/contraseña.
- Google puede seguir activo como antes.

En **Authentication → URL Configuration** añade tu dominio de producción y, para desarrollo, `http://localhost:5173` a Redirect URLs.

### Comprobación local
```bash
npm install
npm run check
npm run dev
```

Si `npm run check` termina sin errores, el proyecto está listo para desplegar.

## V13 · Avatares personalizados

Si tu Supabase ya estaba configurado con V11/V12, ejecuta una sola vez `SUPABASE_MIGRACION_AVATAR_FONDO.sql`. Consulta `V13_AVATARES_Y_STATS.md`.
