# Bbrand

Sitio web de Bbrand Consulting, publicado en [bbrand.cl](https://bbrand.cl).

Está construido con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com). Es un sitio estático, y el formulario de contacto funciona con Netlify Forms.

## Requisitos

- Node.js 24 o superior
- npm 11 o superior

## Correr en local

```bash
npm install
npm run dev
```

El sitio queda disponible en http://localhost:4321.

Otros comandos:

| Comando           | Qué hace                                        |
| ----------------- | ----------------------------------------------- |
| `npm run build`   | Genera el sitio final en la carpeta `dist/`     |
| `npm run preview` | Muestra en local el resultado del build         |

## Estructura

```
public/           Imágenes, videos, íconos y archivos estáticos
src/components/   Componentes del sitio (header, secciones, tarjetas)
src/constants/    Datos de clientes y portafolio
src/layouts/      Plantilla base de las páginas
src/pages/        Páginas del sitio (cada archivo es una ruta)
netlify.toml      Configuración de build y headers de Netlify
```

## Cómo se publica

El sitio se publica solo en Netlify: **cada push a la rama `main` de GitHub genera un deploy automático**. Netlify corre `npm run build` y publica la carpeta `dist/` con la configuración de `netlify.toml`.

Para publicar un cambio:

```bash
git add .
git commit -m "Descripción del cambio"
git push origin main
```

En el panel de Netlify (sección **Deploys**) puedes ver el estado de cada publicación y volver a una versión anterior si hace falta.

## Variables de entorno

El sitio no necesita variables de entorno. Si en el futuro se agrega alguna, debe cargarse en Netlify (**Site configuration → Environment variables**) y nunca subirse al repositorio en un archivo `.env`.

## Formulario de contacto

Netlify recibe los mensajes del formulario de contacto. Puedes verlos en el panel del sitio, en la sección **Forms**, y configurar ahí los avisos por correo.

## ⚠️ Importante

**NO publiques arrastrando carpetas a Netlify** (por ejemplo, la carpeta `dist/`). Un deploy manual reemplaza el sitio publicado desde GitHub, no aplica la configuración de `netlify.toml` (headers de seguridad y caché) y deja el sitio desincronizado del repositorio. Publica siempre haciendo push a `main`.
