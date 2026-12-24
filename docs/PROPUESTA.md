# Propuesta de piloto

Para profesores de institutos, academias y universidad que enseñan con diapositivas.

## Qué recibe el profesor

- Un salón con sus propias diapositivas convertidas en lecciones cortas.
- Un código para que sus alumnos entren desde el celular.
- Un panel con los aciertos por tema, las preguntas más falladas y los alumnos que necesitan apoyo.
- La lista de alumnos con su avance en CSV, para abrirla en Excel.

Demostración sin registro: https://repaso-go.vercel.app/?demo=profesor

## Cómo funciona el piloto

Cuatro semanas, sin costo, con un solo grupo.

| Semana | Qué hacemos |
| --- | --- |
| 1 | El profesor entrega un tema. Juntos revisamos las preguntas y abrimos el salón. |
| 2 y 3 | Los alumnos practican. El profesor mira el panel antes de cada clase. |
| 4 | Revisamos los resultados y decidimos si continúa. |

## Qué medimos

- Cuántos alumnos entran y cuántos practican cada semana.
- Cuántas preguntas tuvo que corregir el profesor.
- Si el panel le hizo cambiar algo en una clase.
- Si pagaría por seguir usándolo, y cuánto.

El piloto vale la pena si al menos la mitad del grupo practica cada semana y el profesor quiere repetirlo con otro tema.

## Después del piloto

Precio por profesor al mes o por grupo y ciclo. Conviene fijarlo con lo que digan los primeros tres profesores.

Antes de cobrar hace falta:

- [ ] Pasar la IA a un plan de pago. El plan gratuito de Gemini permite a Google usar los textos para mejorar sus productos, y un material de clase no siempre se puede compartir así.
- [ ] Revisar los planes de Supabase y Vercel. El plan gratuito de Vercel es solo para uso personal, no comercial.
- [x] Límite diario de IA por persona (`supabase/5_cuentas.sql`), para que el gasto no se dispare.
- [ ] Copias de seguridad cada semana con `npm run copia`.
- [ ] Tener términos de servicio y un acuerdo de datos con la institución.
- [ ] Definir quién responde las dudas y en qué plazo.

## Límites actuales

- Pensado para alumnos adultos. Con menores de edad se necesita la autorización de sus familias, de la institución y revisar las condiciones de edad del servicio de IA.
- La IA puede equivocarse. Por eso el profesor revisa las preguntas antes de abrir el salón.
- Los PDF deben tener texto seleccionable. Una foto o un escaneo no se puede leer.
- No se conecta todavía con Moodle, Classroom ni otras aulas virtuales.

## Mensaje para el primer contacto

> Hola, profe. Hice una app que convierte sus diapositivas en práctica corta para el celular y le muestra qué temas no se entendieron. ¿Le puedo mostrar un ejemplo de 5 minutos con un tema suyo? Si le sirve, la probamos gratis cuatro semanas con un grupo.
