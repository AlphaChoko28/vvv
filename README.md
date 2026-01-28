# TechScopeLab (versión Astro)

Esta versión de **TechScopeLab** utiliza el framework [Astro](https://astro.build/) para facilitar la publicación de artículos y la gestión de contenido en formato Markdown. Incluye un sistema de modo claro/oscuro accesible, un diseño minimalista y moderno y componentes reutilizables para que puedas extender el proyecto fácilmente.

## Estructura

```
techscopelab_astro/
├── package.json          # Dependencias y scripts
├── astro.config.mjs      # Configuración de Astro
├── public/               # Archivos estáticos (imágenes, sitemap, robots)
│   ├── assets/images/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── styles/global.css     # Variables CSS y estilos globales con modo claro/oscuro
│   ├── layouts/BaseLayout.astro
│   ├── components/           # Componentes como Navigation, Footer, ThemeToggle, ArticleCard
│   ├── pages/                # Rutas del sitio (index.astro, categorías, etc.)
│   └── content/
│       └── blog/             # Artículos en formato Markdown con frontmatter
│           └── mejores-docking-stations-usb-c-2026.md
└── README.md
```

Los artículos del blog viven en `src/content/blog/` como archivos Markdown. Cada archivo incluye metadatos en un bloque YAML (`frontmatter`) con campos como `title`, `description`, `pubDate`, `categories`, `image` y `slug`. Astro genera automáticamente la URL a partir del nombre del archivo o del campo `slug`.

## Instalación y ejecución

1. Instala las dependencias ejecutando `npm install` en la raíz del proyecto.
2. Para desarrollar en local, usa `npm run dev` y abre la URL indicada por Astro (normalmente `http://localhost:4321`).
3. Para generar el sitio estático listo para producción, ejecuta `npm run build`. El resultado se almacenará en el directorio `dist/`, que puedes subir a cualquier hosting estático.
4. Para previsualizar el sitio generado, ejecuta `npm run preview` después de la build.

## Añadir nuevos artículos

Para crear una nueva entrada de blog:

1. Crea un archivo `.md` en `src/content/blog/` con un nombre descriptivo (por ejemplo, `mi-nuevo-articulo.md`).
2. Al comienzo del archivo, incluye un bloque YAML con al menos los siguientes campos:

   ```
   ---
   title: "Título del artículo"
   description: "Breve descripción para SEO y listados"
   pubDate: "2026-01-28"
   slug: "mi-nuevo-articulo"        # opcional; se deduce del nombre del archivo si se omite
   categories:
     - categoria-principal
   image: "/assets/images/imagen-ejemplo.png"  # opcional
   alt: "Texto alternativo de la imagen"        # opcional
   ---
   ```

3. Añade el contenido del artículo en formato Markdown (encabezados `#`, `##`, listas, tablas, etc.). Astro se encargará de convertirlo a HTML.
4. Si defines una nueva categoría en `categories`, crea una página en `src/pages/` con el mismo nombre que filtre los artículos por esa categoría. Puedes usar las páginas de ejemplo como plantilla.
5. Ejecuta `npm run dev` o `npm run build` para ver los cambios.

## Modo claro/oscuro

El sitio utiliza variables CSS y un pequeño script para alternar entre modo claro y oscuro. El componente `ThemeToggle.astro` coloca un botón (icono de sol/luna) en la barra de navegación. Al hacer clic, cambia el atributo `data-theme` en el elemento `html` y guarda la preferencia en `localStorage`. También se detecta la preferencia de tema del sistema operativo al cargar la página. Puedes ajustar los colores en `src/styles/global.css`.

## Deployment

El proyecto se puede desplegar en plataformas como Vercel, Netlify o GitHub Pages siguiendo estos pasos generales:

- **Vercel / Netlify:** conecta el repositorio, instala dependencias y configura el comando de build (`npm run build`) y el directorio de salida (`dist`).
- **GitHub Pages:** usa la acción oficial de GitHub para Astro o copia el contenido de `dist/` a la rama `gh-pages` tras ejecutar `npm run build`.

Consulta la documentación oficial de Astro y de tu proveedor de hosting para detalles específicos.

## Licencia

Puedes modificar y usar este proyecto para fines personales o comerciales. No se incluyen dependencias pesadas y se ha diseñado para un despliegue rápido y mantenimiento sencillo.