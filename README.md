# Lente Verde Mañongo · Cineclub DocuLab

Sitio web del cineclub **Lente Verde Mañongo — Cineclub DocuLab**, en Mañongo, Valencia, Carabobo.

> Documental · Tecnología humana · Ecología · Cartelera abierta

## Contenido del sitio

| Sección | Archivo |
| --- | --- |
| Portada con identidad (Lente Verde Mañongo + Cineclub DocuLab) | `index.html` → `.portada` |
| Cartelera / próximas funciones | `index.html` → `#cartelera` |
| Manifiesto DocuLab | `index.html` → `#manifiesto` |
| Contacto (WhatsApp, Telegram, Instagram) | `index.html` → `#contacto` |
| SEO local (datos estructurados) | `index.html` → `<script type="application/ld+json">` |
| Indexación | `robots.txt`, `sitemap.xml` |

> **Importante:** las fechas y películas de la cartelera son un ejemplo de programación.
> Reemplázalas por tu agenda real antes de publicar.

## Cómo editar

- **Cartelera:** en `index.html` busca `EDITAR AQUÍ`. Cada función es un bloque
  `<article class="pelicula">`. Duplica uno para agregar más películas.
- **Datos de contacto:** en `index.html` busca `#contacto` y reemplaza los enlaces
  vacíos de WhatsApp (`https://wa.me/`) y Telegram (`https://t.me/`) por los del grupo.
- **Colores:** variables en `css/styles.css` dentro de `:root`.
- **Logo:** `assets/logo.svg` y `assets/favicon.svg`.

## Desarrollo local

No hay build: basta abrir `index.html` en el navegador, o servirlo:

```bash
npx serve .
```

## Publicar en GitHub Pages

1. Sube los archivos al repositorio.
2. En **Settings → Pages**, elige *Deploy from a branch* y la rama `main` / raíz `/`.
3. El sitio quedará en `https://neoeliecer.github.io/cineclublenteverdemanongo/`.

## Identidad de marca

- **Nombre:** Lente Verde Mañongo
- **Subtítulo / descriptor:** Cineclub DocuLab
- **Usuario:** `@lenteverdemanongo`
