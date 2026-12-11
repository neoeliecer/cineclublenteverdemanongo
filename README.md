# Lente Verde Mañongo · Cineclub DocuLab

Sitio web del cineclub **Lente Verde Mañongo — Cineclub DocuLab**, en Mañongo, Valencia, Carabobo.

> Documental · Tecnología humana · Ecología · Cartelera abierta

## Contenido del sitio

| Sección | Archivo |
| --- | --- |
| Portada con identidad (Lente Verde Mañongo + Cineclub DocuLab) | `index.html` → `.portada` |
| Cartelera / próxima función | `index.html` → `#cartelera` |
| Propuestas sin fecha (futuras películas) | `index.html` → `.propuestas` |
| Manifiesto DocuLab | `index.html` → `#manifiesto` |
| Contacto (WhatsApp, Telegram, Instagram) | `index.html` → `#contacto` |
| SEO local (datos estructurados) | `index.html` → `<script type="application/ld+json">` |
| Indexación | `robots.txt`, `sitemap.xml` |

> **Cartelera actual:** Minority Report, domingo 13 de diciembre de 2026, 7:00 p. m.
> **Propuestas:** las cuatro películas de `.propuestas` son sugerencias sin fecha;
> cámbialas por las que la gente proponga.

## Cómo editar

- **Cartelera:** en `index.html` busca `EDITAR AQUÍ`. Cada función es un bloque
  `<article class="pelicula">`. Duplica uno para agregar más películas.
  Si cambias la fecha, actualiza también el `startDate` del `Event` en el JSON-LD.
- **Propuestas:** bloque `.propuestas`. Cada sugerencia es un `<li class="propuesta">`.
  Cuando elijas la película, muévela a `.cartelera` y bórrala de aquí.
- **Datos de contacto:** en `index.html` busca `#contacto` y reemplaza los enlaces
  vacíos de WhatsApp (`https://wa.me/`) y Telegram (`https://t.me/`) por los del grupo.
- **Colores:** variables en `css/styles.css` dentro de `:root`.
- **Logo:** `assets/logo.svg` y `assets/favicon.svg`.

## Desarrollo local

No hay build: basta abrir `index.html` en el navegador, o servirlo:

```bash
npx serve .
```

## Publicar

El repositorio está conectado a **Cloudflare Workers & Pages** (producción):

- URL: `https://cineclublenteverdemanongo.matrixpaginas.workers.dev`
- El build se dispara con el **deploy hook** del Worker (el webhook de GitHub
  que debía activarlo por push no estaba respondiendo). Después del `git push`,
  dispara el hook desde el panel de Cloudflare o vía API.

Si agregas un dominio propio en *Workers & Pages → Domains*, actualiza las URLs en:

- `robots.txt`
- `sitemap.xml`
- `index.html` → bloque `<script type="application/ld+json">` (campo `url`)

## Identidad de marca

- **Nombre:** Lente Verde Mañongo
- **Subtítulo / descriptor:** Cineclub DocuLab
- **Usuario:** `@lenteverdemanongo`
