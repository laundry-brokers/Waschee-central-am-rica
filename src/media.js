// ============================================================
//  MEDIA: imágenes y videos propios.
//  Archivos en  public/media/images · public/media/video ·
//  public/media/products · public/media/pages
//  Si un archivo no existe se usa `fallback` (imagen temporal).
// ============================================================
import { catalog, sectors, bigMachine, heroMachine } from './assets'

const base = import.meta.env.BASE_URL
const m = (path) => `${base}media/${path}`

export const media = {
  // ---- VIDEO ----
  heroVideo: m('video/hero.mp4'), // banner del inicio (sin sonido, bucle)
  heroVideoWebm: m('video/hero.webm'), // opcional
  heroPoster: m('images/hero-poster.jpg'),
  showcaseVideo: m('video/presentacion.mp4'), // sección "Conoce Wäschee en acción"
  showcasePoster: m('images/presentacion-poster.jpg'),

  // ---- IMÁGENES DEL INICIO ----
  heroMachine: { src: m('images/maquina-hero.png'), fallback: heroMachine },
  bigMachine: { src: m('images/maquina-grande.png'), fallback: bigMachine },
  gallery: [
    { src: m('images/galeria-01.jpg'), fallback: catalog[0], alt: 'Lavadora industrial Wäschee' },
    { src: m('images/galeria-02.jpg'), fallback: catalog[1], alt: 'Secadora industrial Wäschee' },
    { src: m('images/galeria-03.jpg'), fallback: catalog[2], alt: 'Panel de control' },
    { src: m('images/galeria-04.jpg'), fallback: sectors.hotel, alt: 'Lavandería de hotel' },
    { src: m('images/galeria-05.jpg'), fallback: sectors.hospital, alt: 'Lavandería de hospital' },
    { src: m('images/galeria-06.jpg'), fallback: sectors.institucional, alt: 'Lavandería institucional' }
  ],

  // ---- IMÁGENES DE LAS PÁGINAS (recortadas de tus capturas: reemplázalas por las originales) ----
  pages: {
    trustHero1: m('pages/confianza-hero-1.jpg'),
    trustHero2: m('pages/confianza-hero-2.jpg'),
    trustPhilosophy: m('pages/confianza-filosofia.jpg'),
    trustSpecialty: m('pages/confianza-especialidad.jpg'),
    trustBrand: m('pages/confianza-marca.jpg'),
    engCycle: m('pages/ingenieria-ciclo.jpg'),
    engSteel: m('pages/ingenieria-acero.jpg'),
    engWarranty: m('pages/ingenieria-garantia.jpg')
  }
}

// Si la imagen local no existe, cambia a la temporal (una sola vez).
export function onImgError(event, fallback) {
  const el = event.target
  if (!fallback || el.dataset.fb) return
  el.dataset.fb = '1'
  el.src = fallback
}
