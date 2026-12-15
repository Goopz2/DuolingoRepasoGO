# V13.5 — corrección sticky móvil

Cambios limitados a comportamiento móvil del encabezado:
- Barra superior móvil fija, no sticky.
- Banner de sección fijo debajo de la barra superior.
- Se eliminó el degradado pseudo-elemento que producía una franja blanca debajo del banner.
- Se eliminó padding inferior del shell sticky.
- Se reserva espacio fijo en la lista de secciones para evitar saltos de layout.
- Se desactivan transiciones geométricas del banner en móvil.
- Se mantiene sin cambios la lógica de cursos, Supabase, login, avatares y bancos de preguntas.

Validación de datos:
- Metodología: 9 módulos, 27 lecciones, 154 retos.
- Ética: 8 módulos, 24 lecciones, 128 retos.

El build Vite debe ejecutarse en el equipo local con `npm run check`; este entorno no dispone de una instalación completa de Vite.
