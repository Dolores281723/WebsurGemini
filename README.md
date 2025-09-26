# WebSur Studio - Sitio Web Corporativo

Este es el código fuente del sitio web corporativo para WebSur Studio, S.L. El proyecto es un sitio web estático moderno, diseñado para ser desplegado en Cloudflare Pages, con funcionalidades dinámicas (formulario de contacto) gestionadas a través de Cloudflare Functions y Resend.

## Características

*   **Sitio web multi-página:** Incluye secciones de Inicio, Nosotros, Servicios, Equipo y Contacto.
*   **Diseño Responsive:** Totalmente adaptable a dispositivos móviles, tablets y ordenadores de escritorio usando Bootstrap 5.
*   **Páginas Legales:** Contiene plantillas para Aviso Legal, Política de Privacidad y Política de Cookies.
*   **Banner de Cookies Funcional:** Un banner de consentimiento de cookies que guarda la preferencia del usuario.
*   **Formulario de Contacto Dinámico:**
    *   Validación de campos en el frontend para una mejor experiencia de usuario.
    *   Envío de correos electrónicos a través de la API de [Resend](https://resend.com).
    *   Procesamiento seguro en el backend mediante una **Cloudflare Function** serverless.

## Estructura del Proyecto

```
/
├── index.html              # Página de Inicio
├── nosotros.html           # Página Sobre Nosotros
├── servicios.html          # Página de Servicios
├── equipo.html             # Página del Equipo
├── contacto.html           # Página de Contacto
├── aviso-legal.html        # Páginas legales
├── politica-privacidad.html
├── politica-cookies.html
|
├── style.css               # Hoja de estilos principal
├── cookie.js               # Lógica para el banner de cookies
├── contact-form.js         # Lógica para la validación y envío del formulario
|
├── functions/              # Carpeta para las Cloudflare Functions
│   └── api/
│       └── send-email.js   # Función para procesar el formulario de contacto
|
├── imagenes/               # Carpeta con todas las imágenes y logos
│   ├── websur-logo.svg
│   └── ...
|
└── README.md               # Este archivo
```

## Tecnologías Utilizadas

*   **Frontend:**
    *   HTML5
    *   CSS3
    *   JavaScript (ES6)
    *   [Bootstrap 5](https://getbootstrap.com/)
    *   [Cookie Consent](https://github.com/insites/cookieconsent)
*   **Backend (Serverless):**
    *   [Cloudflare Pages](https://pages.cloudflare.com/)
    *   [Cloudflare Functions](https://developers.cloudflare.com/pages/functions/)
*   **Servicio de Email:**
    *   [Resend](https://resend.com/)

## Configuración y Despliegue

Para desplegar el sitio y hacer que el formulario de contacto funcione, sigue estos pasos.

### Paso 1: Configurar Resend

1.  **Crea una cuenta:** Ve a [resend.com](https://resend.com) y regístrate.
2.  **Genera una API Key:**
    *   En tu panel de Resend, navega a la sección "API Keys".
    *   Crea una nueva clave con permisos de "Sending Access".
    *   **Copia y guarda esta clave.** La necesitarás para Cloudflare.
3.  **Verifica tu dominio (Recomendado):** Para que los correos se envíen desde tu propio dominio (ej. `noreply@websurstudio.com`), ve a la sección "Domains" en Resend y sigue los pasos para añadir los registros DNS necesarios. Esto es crucial para evitar que los correos lleguen a la carpeta de spam.

### Paso 2: Desplegar en Cloudflare Pages

1.  **Sube el código:** Asegúrate de que todo el código de este proyecto esté en un repositorio de GitHub o GitLab.
2.  **Crea un nuevo sitio en Cloudflare:**
    *   Inicia sesión en tu cuenta de Cloudflare y ve a `Workers & Pages`.
    *   Selecciona `Create application` > `Pages` > `Connect to Git`.
    *   Elige tu repositorio.
3.  **Configura el despliegue:**
    *   **Framework preset:** No necesitas ningún preset. Selecciona `None`.
    *   **Build settings:** No se requiere ningún comando de build.
4.  **Añade la Variable de Entorno (¡Paso más importante!):**
    *   Antes de lanzar el despliegue, ve a `Settings` > `Environment Variables`.
    *   En la sección "Production", haz clic en `Add variable`.
    *   **Variable name:** `RESEND_API_KEY`
    *   **Variable value:** Pega aquí la clave de API que copiaste de Resend.
    *   Marca la opción `Encrypt` para mantenerla segura.
5.  **Guarda y Despliega:** Haz clic en `Save and Deploy`. Cloudflare construirá y desplegará tu sitio. La función en la carpeta `/functions` será detectada y desplegada automáticamente.

## Uso Local

Para ver el sitio en tu máquina local, simplemente abre cualquiera de los archivos `.html` (empezando por `index.html`) en tu navegador.

**Nota:** El formulario de contacto **no funcionará** en local, ya que depende de la infraestructura de Cloudflare Functions para ejecutarse. Solo funcionará una vez que el sitio esté desplegado en Cloudflare.
