# Repaso GO 14.1 - Nueva materia

Se añadió una tercera materia basada en el PDF adjunto:

**Administración de Sistemas Operativos**

> Nota: el archivo fuente lleva este nombre de asignatura. Aunque en el mensaje se mencionó “Ingeniería en Software I”, el contenido del PDF corresponde a Administración de Sistemas Operativos (Ubuntu Server). Para evitar estudiar bajo una etiqueta incorrecta, la materia se agregó con el nombre que aparece en el documento.

## Contenido incluido

- Procesos y PID: `ps`, PID, usuario, nombre/comando, `sleep 600 &`.
- Monitoreo: `top`, `htop`, CPU, memoria, ordenar procesos.
- Control y prioridades: `kill`, `nice`, `renice`.
- Automatización: `cron/crontab`, registro cada 2 minutos, `at`, mensaje de una sola ejecución y `wall`.

## Sistema de estudio

- 4 secciones / módulos.
- 12 lecciones (Conceptos, Práctica y Casos).
- 36 retos distintos.
- Tarjetas rápidas.
- Casos empresariales basados en los ocho retos del taller.
- Simulacro, errores, XP y progreso independientes.

## Supabase

No requiere nuevas tablas ni migraciones. La tabla `progress` ya admite cualquier `course_id`; esta materia utiliza `sysadmin`.

## Verificación

`npm run validate:data`:
- Metodología: OK
- Ética: OK
- Sistemas Operativos: OK · 4 módulos · 12 lecciones · 36 retos

El build de Vite no pudo ejecutarse en el entorno de generación porque las dependencias npm no estaban instaladas y la descarga agotó el tiempo de red. En el equipo local se valida con `npm install` y `npm run check`.
