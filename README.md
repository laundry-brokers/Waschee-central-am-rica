# Waschee – Vue 3 + Vue Router + Bootstrap 5

    npm install
    npm run dev       # desarrollo
    npm run build     # producción (dist/)

## Páginas (src/views)
| Ruta | Archivo | Qué tiene |
|---|---|---|
| `/` | HomeView.vue | Hero con video, secciones, galería, sectores, FAQ |
| `/ingenieria` | IngenieriaView.vue | Carrusel de 3 slides, Aplicaciones y Soluciones, FAQ |
| `/confianza` | ConfianzaView.vue | Años de experiencia, acordeón filosofía/especialidad/marca, FAQ |
| `/catalogo` | CatalogoView.vue | Carrusel + **categorías** + 20 productos |
| `/contacto` | ContactoView.vue | Formulario, tarjetas de contacto, FAQ |

Hosting: el sitio usa rutas reales (sin #). `public/_redirects` ya cubre Netlify; en otro hosting
configura que cualquier ruta devuelva `index.html`.

## Catálogo: categorías y productos  (src/data/products.js)
- Categorías (botones): Todos · WLA · WCLA · WDCLA · BW · DLA · DCLA · Lavadoras · Secadoras.
- Se abren por URL: `/catalogo?serie=BW` (el footer usa esto en "Barrera sanitaria").
- Agregar producto: una línea en `raw`. Agregar categoría: un objeto en `filters`.
- Fotos: `public/media/products/<modelo-en-minúsculas>.jpg` (ej. `wla-1500f.jpg`, `dcla-320-mini.jpg`).
  Hoy son recortes de las capturas: sustitúyelas por las originales con el mismo nombre.

## Imágenes y video (src/media.js)
- `public/media/video/hero.mp4` (banner) · `presentacion.mp4` (sección de video)
- `public/media/images/` portadas, máquinas y `galeria-01..06.jpg`
- `public/media/pages/` fotos de Ingeniería y Confianza (recortes provisionales)
- Todas las imágenes usan alturas en **vh** (`vh-10`, `vh-50`…, ver `src/styles/main.scss`).

## Región e idioma
- Botón en el navbar → ventanita con el mundito → elegir país → cambia el idioma (es / en / pt).
- Textos: `src/i18n/es.js`, `en.js`, `pt.js` (mismas claves). Países: `src/i18n/index.js`.
- En un componente: `import { t } from '../i18n'` → `{{ t('hero.text') }}`.

## Responsive
- Textos con `var(--fs-xs|sm|md|lg)` = `max(Xvh, rem)` (nunca bajan de ~13px en celular).
- Clases `vh-*` se reducen solas en celular (<768px). Navbar con menú desplegable y WhatsApp dentro.

## Pendiente de confirmar con el sitio original
- Contacto: el formulario abre el correo del usuario (mailto). Para enviarlo a un servidor, cambia `submit()` en ContactoView.vue.
- Las tarjetas de contacto usan sales@waschee.com y +52 33 2310 5242 (el sitio original enlazaba a hola@ y a un teléfono +91 distinto).
- Ingeniería, slide 3: el texto termina en "un servicio en sitio." porque en la captura se corta; complétalo en `eng.slides[2].text` (es/en/pt).
- Las descripciones de las 4 tarjetas de Aplicaciones (`eng.cards`) son resumen del sitio original.
- Los enlaces de cada producto apuntan a la ficha en waschee.com/mx/catalogo/…

## Fichas técnicas en el catálogo
- Al hacer clic en un equipo de `/catalogo` se abre la ficha en una ventana (sin cambiar de página). Se puede compartir con `/catalogo?modelo=WLA-300F`. Flechas ← → o los botones cambian de equipo; Esc cierra.
- Archivos: `public/media/fichas/<modelo>-1.jpg`, `-2.jpg` (páginas) y `<modelo>.pdf` (descarga).
- 18 modelos con ficha. **BW-300 y BW-500 no tienen ficha** (no venían en los zips): muestran un aviso con enlace al sitio. Para agregarlas, pon `bw-300-1.jpg`/`-2.jpg`/`.pdf` en esa carpeta y agrega el modelo a `WITH_FICHA` en `src/data/products.js`.
- Fotos reales (512 px) puestas en: WLA-200F, WLA-300F, WLA-500F, DLA-2000G, DLA-500G. El resto sigue con los recortes; reemplaza `public/media/products/<modelo>.jpg`.
