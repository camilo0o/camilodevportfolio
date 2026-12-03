# myPortfolio

## Configurar el formulario de contacto

El formulario envía los mensajes usando una cuenta de Gmail. El correo ingresado
por la persona se configura como dirección de respuesta, sin incluirlo en el
cuerpo del mensaje.

1. Activá la verificación en dos pasos de la cuenta de Gmail que enviará los
   mensajes y generá una contraseña de aplicación.
2. Copiá `.env.example` a `.env.local` en la raíz del proyecto y completá
   `GMAIL_USER` y `GMAIL_APP_PASSWORD`. Usá la contraseña de aplicación, no la
   contraseña normal de Gmail.
3. En el proveedor donde despliegues el portfolio, agregá esas mismas variables
   de entorno para producción.

No compartas ni subas `.env.local` o la contraseña de aplicación al repositorio.
