# Repaso GO V13 · Avatares y estadísticas

## Si ya ejecutaste el SQL de V11/V12

En Supabase abre **SQL Editor**, copia todo el contenido de:

`SUPABASE_MIGRACION_AVATAR_FONDO.sql`

y pulsa **Run** una sola vez.

Esto únicamente agrega `profiles.avatar_bg` y actualiza el trigger de nuevos usuarios. No borra perfiles ni progreso.

## Si estás configurando Supabase desde cero

Ejecuta `SUPABASE_SETUP_COMPLETO.sql`. Ya incluye `avatar_bg`.

## Qué cambia en V13

- Colección de 18 avatares animales a partir del SVG suministrado.
- Fondo del avatar personalizable con presets o selector libre.
- Avatar y fondo se guardan en `profiles` y también en metadata de Auth.
- Nuevos SVG de XP, racha y vidas en la interfaz.
- Editor de perfil rediseñado y responsive.
- Compatibilidad con los avatares antiguos de V12.

## Comprobar

```powershell
npm install
npm run check
npm run dev
```

Prueba: crear cuenta → escoger avatar/fondo → confirmar correo → entrar → editar perfil → cambiar avatar/fondo → recargar.
