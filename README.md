# TechScopeLab

**TechScopeLab** es un blog estático de comparativas y guías de compra de gadgets tecnológicos. Está diseñado con HTML, CSS moderno y una estructura de carpetas limpia para que pueda desplegarse fácilmente en cualquier plataforma de hosting estático como Vercel, Netlify o GitHub Pages.

## Estructura

```
techscopelab/
├── index.html
├── docking-stations/index.html
├── nas-storage/index.html
├── mini-pc/index.html
├── smart-home/index.html
├── home-office/index.html
├── guides/index.html
├── blog/mejores-docking-stations-usb-c-2026.html
├── assets/
│   ├── css/style.css
│   └── images/
├── sitemap.xml
├── robots.txt
└── README.md
```

Todos los archivos son estáticos y no requieren un servidor backend. El sitio utiliza sólo HTML y CSS, lo que permite desplegarlo en cualquier servicio de hosting estático de manera sencilla.

## Despliegue en Vercel

1. Crea una cuenta en [Vercel](https://vercel.com/).
2. Instala la [CLI de Vercel](https://vercel.com/docs/cli) opcionalmente o usa la interfaz web.
3. Clona este repositorio en tu máquina local o súbelo a un repositorio de Git (GitHub, GitLab, etc.).
4. En Vercel, pulsa en **New Project** y selecciona el repositorio que contiene la carpeta `techscopelab`.
5. Vercel detectará que es un proyecto estático. Asegúrate de que el **Output Directory** esté establecido en `techscopelab` si subes el código con una carpeta superior, o deja vacío si los archivos están en la raíz del repositorio.
6. Haz clic en **Deploy**. En pocos segundos tendrás una URL generada por Vercel donde se servirá tu blog.

## Despliegue en Netlify

1. Crea una cuenta en [Netlify](https://netlify.com/) si no la tienes.
2. Sube el contenido de `techscopelab` a un repositorio en GitHub, GitLab o Bitbucket.
3. En Netlify, selecciona **Add new site** → **Import an existing project**.
4. Conecta tu repositorio y selecciona la rama donde se encuentre la carpeta `techscopelab`.
5. En **Build command** deja el campo en blanco (no hay procesos de build) y en **Publish directory** escribe `techscopelab` si el repositorio contiene una carpeta superior; si los archivos están en la raíz, pon `./`.
6. Haz clic en **Deploy site**. Netlify generará una URL pública y podrás asignar un dominio personalizado si lo deseas.

## Despliegue en GitHub Pages

1. Crea un nuevo repositorio en GitHub y sube los archivos del directorio `techscopelab` a la raíz del repositorio.
2. En la configuración del repositorio (Settings) ve a la sección **Pages**.
3. En **Source**, elige la rama (generalmente `main` o `master`) y la carpeta `/` (root) como directorio de publicación.
4. Guarda la configuración. GitHub generará una URL del tipo `https://tuusuario.github.io/nombre-repo/` donde se servirá el sitio estático.
5. Si prefieres publicar sólo el contenido de la carpeta `techscopelab`, puedes mover sus archivos a la raíz del repositorio o configurar GitHub Pages para servir desde una carpeta `/docs` y renombrar `techscopelab` a `docs`.

## Dominio personalizado

Todos los servicios mencionados permiten configurar un dominio propio. Para ello deberás apuntar tu dominio a los registros DNS que te proporcione el servicio de hosting y seguir sus instrucciones específicas.

## Personalización

El diseño utiliza CSS moderno con variables y puede personalizarse fácilmente. Puedes cambiar los colores en `assets/css/style.css` o añadir nuevas páginas siguiendo la estructura existente. Las imágenes de ejemplo se encuentran en `assets/images/` y pueden sustituirse por fotografías reales respetando los tamaños y nombres de archivo.

## Licencia

Este proyecto se entrega como un ejemplo educativo. Puedes modificarlo y usarlo para tus propios proyectos personales o comerciales sin restricciones.