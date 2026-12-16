# Repaso GO V10.1 — ejecución rápida

## Uso recomendado
Haz doble clic en `INICIAR_REPASO_GO.bat`.

La V10.1 guarda `username`, `avatar_key` y el nombre visible dentro de `Supabase Auth user_metadata`, así que **no necesita una migración SQL obligatoria** para funcionar sobre el backend V9 existente.

La carpeta `supabase/` se conserva como referencia para instalaciones nuevas desde cero, pero si tu V9 ya guardaba usuarios y progreso, no ejecutes nada ahí.

## Publicación
Ejecuta `COMPILAR_PARA_NETLIFY.bat` y publica `dist/`, o mantén tu deploy conectado a GitHub.
