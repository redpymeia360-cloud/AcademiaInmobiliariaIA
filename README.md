# Academia Inmobiliaria IA - Sitio Web Cursos

Sitio web estático listo para subir a GitHub y publicar en Netlify.

## Qué incluye

- `index.html`: landing principal con SEO, sección **Cursos**, logo, foto de agente inmobiliario, chatbot flotante, video comercial flotante, precios, herramientas, método comercial, testimonios y enlaces a WhatsApp.
- `brochure.html`: brochure de servicios y herramientas de la academia, con opción de imprimir o guardar como PDF desde el navegador.
- `soporte.html`: presentación visual de web interna para atención online de alumnos/clientes.
- `styles.css`: diseño responsive, moderno y llamativo.
- `script.js`: menú móvil, chatbot, formulario, almacenamiento local de leads y redirección a WhatsApp.
- `assets/`: logo, foto/ilustración profesional del agente, miniatura del video y favicon.
- `netlify.toml`: configuración básica para Netlify.

## Enlaces WhatsApp configurados

- Grupo de información: https://chat.whatsapp.com/HelA1FynrLhLWORpuvw5wO?s=sw&p=i&ilr=1
- Contacto Agente Academia IA: https://chat.whatsapp.com/JFOYPe0Yi8QGyKgT1nrt4G?s=sw&p=i&ilr=1

## Publicar en GitHub

1. Crea un repositorio llamado `academia-inmobiliaria-ia-cursos`.
2. Sube todos los archivos de esta carpeta a la raíz del repositorio.
3. Verifica que `index.html` esté en la raíz.

## Publicar en Netlify

1. Entra a Netlify.
2. Selecciona **Add new site > Import an existing project**.
3. Conecta GitHub y elige tu repositorio.
4. Build command: dejar vacío.
5. Publish directory: `/` o dejar vacío si subiste los archivos a la raíz.
6. Presiona **Deploy site**.

## Importante

Este proyecto es estático y funciona en Netlify sin servidor. El chatbot guarda temporalmente los datos en el navegador del usuario y luego abre el enlace de WhatsApp. Para guardar leads en Google Sheets, CRM o base de datos, se debe agregar una API o un formulario externo.

## Recomendación de despliegue verificada

Este paquete `DEPLOY_ROOT` ya viene con los archivos en la raíz. Para GitHub, sube directamente `index.html`, `styles.css`, `script.js`, `assets/`, `brochure.html`, `soporte.html`, `cursos.html`, `netlify.toml` y `_redirects` en la raíz del repositorio.

En Netlify:
- Build command: vacío
- Publish directory: `.` o vacío

No subas una carpeta madre como único contenido del repositorio, porque Netlify podría no encontrar `index.html` si queda dentro de una subcarpeta.
