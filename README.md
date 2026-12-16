# Repaso GO

Convierte las diapositivas de una clase en práctica corta para los alumnos y le muestra al profesor qué temas necesita reforzar.

**Pruébalo sin cuenta:** [como profesor](https://repaso-go.vercel.app/?demo=profesor) · [como alumno](https://repaso-go.vercel.app/?demo=alumno) (código del salón de ejemplo: `PUNCH7`)

![Panel del profesor: tema por reforzar, aciertos por tema y preguntas más falladas](docs/capturas/panel.webp)

## El problema

Las diapositivas se suben al aula virtual y casi nadie vuelve a abrirlas hasta la noche antes del examen. El profesor descubre qué no se entendió cuando corrige, y ahí ya es tarde.

## La solución

1. El profesor sube sus PDF. Una IA propone módulos, preguntas, casos y tarjetas.
2. Revisa y corrige cada pregunta. El salón hecho con IA empieza cerrado hasta que el profesor lo abre.
3. Comparte un código de 6 caracteres. Los alumnos practican en lecciones cortas desde el celular.
4. El panel muestra los aciertos por tema, las preguntas más falladas y quién necesita apoyo.

También sirve para estudiar por cuenta propia: cada persona puede crear sus materias desde PDF y usar las cuatro que ya vienen incluidas.

![Pantallas del alumno: unirse con código, ruta de estudio y lección](docs/capturas/alumno.webp)

## Decisiones que vale la pena mirar

| Decisión | Por qué |
| --- | --- |
| Un salón es una materia aparte para el alumno | El profesor ve solo lo que pasa dentro de su salón. Nunca ve el correo ni el progreso en otras materias. |
| Los permisos están en la base de datos | Las reglas de PostgreSQL (RLS) deciden quién lee cada fila. Aunque alguien modifique la app en su navegador, no puede leer datos ajenos. |
| Las respuestas se guardan como eventos con identificador propio | Si falla la conexión quedan en cola y se reenvían sin duplicarse. |
| Cada pregunta conserva su identificador al editarse | Corregir una errata no borra las estadísticas del grupo. |
| El PDF se lee en el dispositivo | Solo viaja el texto a la IA. El archivo no se guarda en el servidor. |
| La clave de la IA vive en una función del servidor | Nunca llega al navegador. La función exige sesión y limita el tamaño del material. |

## Tecnología

- **Interfaz:** React 18 y Vite 6, CSS propio con variables, con un estilo inspirado en Duolingo ([referencia de diseño](DESIGN.md)). Las animaciones de la mascota son SVG y CSS, sin librerías.
- **Datos y cuentas:** Supabase (PostgreSQL, inicio de sesión con correo o Google).
- **IA:** función en Vercel que usa Gemini o Claude y valida el resultado antes de guardarlo.
- **App instalable:** service worker con soporte sin conexión.

```text
src/
  components/            pantallas del alumno
  features/classes/      salones: panel, editor de preguntas, unirse con código
  features/pdf-import/   leer PDF, pedir las lecciones, revisar
  lib/                   datos, sincronización, informes y demo
  mascot/                personajes y animaciones
netlify/ y api/          función que habla con la IA
supabase/                tablas, permisos y funciones SQL
```

## Ejecutarlo

Necesitas Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abre `http://localhost:5173/?demo=profesor` para probar sin configurar nada.

Para usar tu propia base de datos:

1. Crea un proyecto en Supabase y copia `.env.example` a `.env` con sus datos.
2. En **SQL Editor** ejecuta `supabase/1_base.sql` y luego `supabase/2_salones.sql`.
3. Para crear lecciones desde PDF, agrega `GEMINI_API_KEY` o `ANTHROPIC_API_KEY` en las variables de entorno del servidor. Nunca uses el prefijo `VITE_` en esas claves.

`npm run check` valida el contenido de las materias y compila la app.

## Estado

Versión 20. Todavía no se ha probado con un grupo real de alumnos: el siguiente paso es un piloto con un profesor. La [propuesta de piloto](docs/PROPUESTA.md) explica cómo se haría.

## Autoría

Proyecto de [Goopz2](https://github.com/Goopz2): idea, contenido de las materias, dirección del producto y pruebas. El código se desarrolló con ayuda de Claude Code.

© 2026. Todos los derechos reservados. El código se publica para consulta; para usarlo o venderlo se necesita permiso.
