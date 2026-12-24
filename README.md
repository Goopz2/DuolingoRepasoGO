# Repaso GO

App web de estudio con dos partes: **cursos** listos para aprender desde cero (programación, matemáticas, ajedrez e inglés) y **materias** propias, que cada persona crea subiendo los PDF de su clase. El profesor puede compartir una materia con su salón y ver qué temas necesita reforzar.

**Pruébalo sin cuenta:** [como profesor](https://repaso-go.vercel.app/?demo=profesor) · [como alumno](https://repaso-go.vercel.app/?demo=alumno) (código del salón de ejemplo: `PUNCH7`)

![Panel del profesor: tema por reforzar, aciertos por tema y preguntas más falladas](docs/capturas/panel.webp)

## El problema

Las diapositivas se suben al aula virtual y casi nadie vuelve a abrirlas hasta la noche antes del examen. El profesor descubre qué no se entendió cuando corrige, y ahí ya es tarde.

## La solución

1. El profesor sube sus PDF. Una IA propone módulos, preguntas, casos y tarjetas.
2. Revisa y corrige cada pregunta. El salón hecho con IA empieza cerrado hasta que el profesor lo abre.
3. Comparte un código de 6 caracteres. Los alumnos practican en lecciones cortas desde el celular.
4. El panel muestra los aciertos por tema, las preguntas más falladas y quién necesita apoyo.

También sirve para estudiar por cuenta propia: en el inicio, «Cursos» tiene los que vienen incluidos (matemáticas desde cero, programación, ajedrez e inglés), con certificado al terminarlos, y «Mis materias» los repasos que creas tú o te comparte tu profesor.

![Pantallas del alumno: unirse con código, ruta de estudio y lección](docs/capturas/alumno.webp)

## Cursos incluidos

| Área | Rutas | Cómo se aprende |
| --- | --- | --- |
| Matemáticas | Aritmética, Fracciones, Álgebra, Geometría, Trigonometría, Estadística, Cálculo | Desde contar hasta integrar: dibujos, ejemplos paso a paso, gráficas que se mueven y ejercicios con números nuevos cada vez |
| Programación | Lógica, Python, JavaScript, HTML y CSS, SQL | Cada lección es un laboratorio: explicación corta a la izquierda, editor a la derecha, botón Ejecutar, consola y casos de prueba visibles desde el inicio, con pistas que se van destapando |
| Ajedrez | De las piezas a los finales | Cada idea se juega en el tablero |
| Inglés | De presentarse a una entrevista de trabajo | Escuchar, armar frases y escribir |

Al aprobar todas las lecciones de un curso, la persona gana un trofeo de Punch de oro con el nombre del curso y un certificado con su nombre para descargar. Es un reconocimiento, no un título oficial.

Las palabras nuevas salen subrayadas en azul: al tocarlas o pasar el mouse se ve su significado. Los retos vuelven a aparecer a los 1, 3, 7, 16 y 35 días para que no se olviden.

La experiencia sube de nivel y da insignias, marcos y banners exclusivos. Las gemas se ganan estudiando y se gastan en la tienda: marcos, banners ilustrados, avatares y ropa para Punch. Los paisajes se pintan con `scripts/banners.py`. Hay siete juegos, entre ellos ajedrez contra Punch y un taller de código.

## Decisiones que vale la pena mirar

| Decisión | Por qué |
| --- | --- |
| Un salón es una materia aparte para el alumno | El profesor ve solo lo que pasa dentro de su salón. Nunca ve el correo ni el progreso en otras materias. |
| Los permisos están en la base de datos | Las reglas de PostgreSQL (RLS) deciden quién lee cada fila. Aunque alguien modifique la app en su navegador, no puede leer datos ajenos. |
| Las respuestas se guardan como eventos con identificador propio | Si falla la conexión quedan en cola y se reenvían sin duplicarse. |
| Cada pregunta conserva su identificador al editarse | Corregir una errata no borra las estadísticas del grupo. |
| El código del alumno corre en un Web Worker | No puede tocar la página ni la cuenta, y si entra en un bucle infinito se corta a los 5 segundos. |
| `npm run validate:data` ejecuta las materias | Corre cada solución de código, comprueba cada salida y juega cada línea de ajedrez antes de publicar. |
| El PDF se lee en el dispositivo | Solo viaja el texto a la IA. El archivo no se guarda en el servidor. |
| La clave de la IA vive en una función del servidor | Nunca llega al navegador. La función exige sesión y limita el tamaño del material. |

## Tecnología

Los logos de los lenguajes son de [Devicon](https://devicon.dev) (licencia MIT, copia en `src/assets/langs/LICENSE-devicon.txt`). En pantallas muy grandes la app se agranda con `zoom` y las medidas de pantalla usan variables (`--vh`, `--vw`) para no desbordarse.

- **Interfaz:** React 18 y Vite 6, CSS propio con variables, con un estilo inspirado en Duolingo ([referencia de diseño](DESIGN.md)). Las animaciones de la mascota son SVG y CSS, sin librerías.
- **Datos y cuentas:** Supabase (PostgreSQL, inicio de sesión con correo o Google).
- **IA:** función en Vercel que usa Gemini o Claude y valida el resultado antes de guardarlo.
- **Retos interactivos:** [Skulpt](https://skulpt.org) (Python), [sql.js](https://sql.js.org) (SQL) y [chess.js](https://github.com/jhlywa/chess.js) (reglas del ajedrez), todo en el navegador.
- **App instalable:** service worker con soporte sin conexión.

```text
src/
  components/            pantallas del alumno
  content/               los cursos y sus ejercicios
  features/shop/         tienda, avatares, marcos y banners
  features/games/        juegos y rival de ajedrez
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

Versión 24. Todavía no se ha probado con un grupo real de alumnos: el siguiente paso es un piloto con un profesor. La [propuesta de piloto](docs/PROPUESTA.md) explica cómo se haría.

## Autoría

Proyecto de [Goopz2](https://github.com/Goopz2): idea, contenido de las materias, dirección del producto y pruebas. El código se desarrolló con ayuda de Claude Code.

© 2026. Todos los derechos reservados. El código se publica para consulta; para usarlo o venderlo se necesita permiso.
