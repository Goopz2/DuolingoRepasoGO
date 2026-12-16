# Registro e inicio de sesión · V13.1

## Flujo correcto con Confirm email activado
1. El usuario crea la cuenta.
2. Supabase devuelve usuario, pero no una sesión hasta confirmar el email.
3. Repaso GO muestra una pantalla de **Confirmar correo**.
4. El usuario abre el email y confirma.
5. Pulsa **Ya confirmé** o inicia sesión normalmente.

## Si dice credenciales incorrectas
- Verifica que el email esté confirmado en **Supabase > Authentication > Users**.
- El acceso es con **correo**, no con el nombre de usuario.
- Si el correo ya existía, usa **¿Olvidaste tu contraseña?** en lugar de volver a registrarlo.
- La app ahora detecta la respuesta obfuscada de Supabase para correos ya existentes y evita mostrar falsamente “Cuenta creada”.

## Supabase
Mantén `Confirm email` activado si quieres verificación de correo. Las Redirect URLs deben incluir tu dominio Netlify y localhost.
