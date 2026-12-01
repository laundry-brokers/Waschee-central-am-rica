// ============================================================
//  CATÁLOGO: productos y categorías.
//  Fotos: public/media/products/<modelo-en-minúsculas>.jpg
//  (hoy son recortes de tu captura: reemplázalas por las originales
//   con el mismo nombre y se actualizan solas).
//  Para agregar un producto: añade una línea a `products`.
//  Para agregar una categoría: añade un objeto a `filters`.
// ============================================================
const BASE = 'https://waschee.com/mx/catalogo/'
const base = import.meta.env.BASE_URL

// types: 'lavadora' | 'secadora' | 'planchadora'  (un equipo puede tener varios)
const raw = [
  ['DLA-2000G', 'DLA', ['secadora'], 'secadora-industrial-dla-2000g'],
  ['FIY-3000IG', 'FIY', ['planchadora'], 'mangle-plancha-de-rodillos'],
  ['WLA-1500F', 'WLA', ['lavadora'], 'lavadora-industrial'],
  ['WLA-1300f', 'WLA', ['lavadora'], 'lavadora-industrial-wlf-1300f'],
  ['WLA-1000F', 'WLA', ['lavadora'], 'lavadora-industrial-wla-1000f'],
  ['WCLA-120G', 'WCLA', ['lavadora'], 'lavadora-industrial-ultra-tower-wcla-120g'],
  ['WCLA-160G', 'WCLA', ['lavadora', 'secadora'], 'lavadora-secadora-apilable-ultra-tower-wcla-160g'],
  ['WCLA-220G', 'WCLA', ['lavadora', 'secadora'], 'lavadora-secadora-apilable-wcla-220g'],
  ['WDCLA-120G', 'WDCLA', ['secadora'], 'space-dry-wdcla-120g'],
  ['WDCLA-160G', 'WDCLA', ['secadora'], 'secadora-apilable-space-dry-wdcla-160g'],
  ['DCLA-300S', 'DCLA', ['secadora'], 'secadora-easy-dry-dcla-300s'],
  ['DCLA-320', 'DCLA', ['secadora'], 'secadora-easy-dry-dcla-320'],
  ['DCLA-320 mini', 'DCLA', ['secadora'], 'secadora-easy-dry-dcla-320-mini'],
  ['DCLA-500', 'DCLA', ['secadora'], 'secadora-industrial'],
  ['BW-300', 'BW', ['lavadora'], 'lavadora-barrera-sanitaria'],
  ['BW-500', 'BW', ['lavadora'], 'lavadora-barrera-sanitaria-bw-500'],
  ['WLA-200F', 'WLA', ['lavadora'], 'lavadora-wla-f-wla-200f'],
  ['WLA-300F', 'WLA', ['lavadora'], 'lavadora-wla-f-wla-300f'],
  ['WLA-500F', 'WLA', ['lavadora'], 'lavadora-wla-f-wla-500f'],
  ['DLA-500G', 'DLA', ['secadora'], 'secadora-industrial-dla-500']
]

// Modelos con ficha técnica (public/media/fichas/<modelo>-1.jpg, -2.jpg y .pdf).
// BW-300 y BW-500 aún no tienen ficha: se muestra un aviso con enlace al sitio.
const WITH_FICHA = new Set([
  'DLA-2000G', 'FIY-3000IG', 'WLA-1500F', 'WLA-1300F', 'WLA-1000F', 'WCLA-120G', 'WCLA-160G',
  'WCLA-220G', 'WDCLA-120G', 'WDCLA-160G', 'DCLA-300S', 'DCLA-320', 'DCLA-320 MINI', 'DCLA-500',
  'WLA-200F', 'WLA-300F', 'WLA-500F', 'DLA-500G'
])

export const products = raw.map(([model, series, types, slug]) => {
  const key = model.toLowerCase().replace(/\s+/g, '-')
  const hasFicha = WITH_FICHA.has(model.toUpperCase())
  return {
    model: model.toUpperCase(),
    series,
    types,
    img: `${base}media/products/${key}.jpg`,
    hasFicha,
    ficha: hasFicha ? [1, 2].map((n) => `${base}media/fichas/${key}-${n}.jpg`) : [],
    pdf: hasFicha ? `${base}media/fichas/${key}.pdf` : null,
    url: BASE + slug // página original (solo para modelos sin ficha)
  }
})

// Botones de filtro (en este orden). `key` también se usa en la URL: /catalogo?serie=BW
export const filters = [
  { key: 'all', label: null, i18n: 'shop.all', test: () => true },
  ...['WLA', 'WCLA', 'WDCLA', 'BW', 'DLA', 'DCLA'].map((s) => ({
    key: s,
    label: s,
    test: (p) => p.series === s
  })),
  { key: 'washers', label: null, i18n: 'shop.washers', test: (p) => p.types.includes('lavadora') },
  { key: 'dryers', label: null, i18n: 'shop.dryers', test: (p) => p.types.includes('secadora') }
]
