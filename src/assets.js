// Imágenes remotas del sitio original (framerusercontent). Para producción,
// descárgalas a public/media/images y cambia las rutas aquí o en media.js.
// PLACEHOLDER = imagen que en el original era de plantilla; reemplázala.

const f = (id, w = 1200) => `https://framerusercontent.com/images/${id}?width=${w}`

// Logotipo "Wäschee" (palabra completa) del encabezado, y el icono "ä".
export const wordmark = f('tK7QE0nOTxv60tt05Y6STTMflY.png', 2501)
export const logo = f('h92ZufaVwq7BV69SOkn7TbC8fs8.png', 658)

export const heroMachine = f('jx5RQsAcdf7YAFmWlBXNXn5AM.png', 997) // PLACEHOLDER
export const bigMachine = f('bMH1SxYH5Z4XQ7NwqbvWAoE.png', 997) // PLACEHOLDER

// Equipos flotantes (hero, prioridad, confianza)
export const floating = [
  f('98D2fuG6gIaydGcSyjgezITg.png'),
  f('FkNjiUbfGg1wWxV16xu5ZCzx2E.png'),
  f('tBID5JX51ojL1RFI8ouqeYMOmw.png'),
  f('PS5Hs4tTpdZXkPyNpxfOgdEwomA.png'),
  f('qAcE0HUZmYJYRa6Fe6sfZKpoQ.png'),
  f('jrAMkgp4pCJLuATN23UuAA8d0M.png')
]

export const luxury = f('4fhNvW0HdowANnss2f73M30SRw.webp', 1024)

export const investment = [
  f('TCaJmEutqfExhBi9Am964xdKRw.png', 1000),
  f('rLUursTayCyR3r8k28PVuecpfo.png', 1000),
  f('Cqp6thQJsvOwJxPvLLCA991oTE.png', 1000),
  f('quQJH5cq7a1Eid9krKeo0YG2Z0A.png', 1000)
] // PLACEHOLDER

// Carrusel del catálogo (fotos de equipos)
export const catalog = [
  f('Tldt7b7w0E3iusgnMJXSJvty26U.png'),
  f('qAcE0HUZmYJYRa6Fe6sfZKpoQ.png'),
  f('3dAJW3R1Z4VjaUV2iF39vur3Omc.png'),
  f('tBID5JX51ojL1RFI8ouqeYMOmw.png'),
  f('XrDwLeUDAUN0nO6UAocLAiGrRs.png'),
  f('PS5Hs4tTpdZXkPyNpxfOgdEwomA.png')
]

export const sectors = {
  hotel: f('0UruoZifwtR5GoMQZcJGzIBIQ.png', 1024),
  hospital: f('ebYBZEmnIiOTKVWPmOr0wSOclBE.webp', 1024),
  franquicia: f('PAaneYZkvPcrToKCcPy9LBrSRX8.webp', 1024),
  institucional: f('P74Yp7oMdLRLb4b8ECnh2jpYls.png', 1024)
}

export const models = [
  { name: 'BW-300', img: f('98D2fuG6gIaydGcSyjgezITg.png') },
  { name: 'WLA-500', img: f('pWQ3vwznguyY90Oi0TvBYjTrZKM.png') }
]

export const WHATSAPP =
  'https://wa.me/523323105242?text=Hola%2C%20quiero%20recibir%20m%C3%A1s%20informaci%C3%B3n%20sobre%20sus%20equipos'

export const CONTACT = {
  email: 'sales@waschee.com',
  phone: '+52 33 2310 5242',
  phoneHref: 'tel:+523323105242',
  address: 'Av. Adolfo López Mateos Sur, Plaza comercial la Gourmetería 1710 local PB4C',
  map: 'https://maps.app.goo.gl/ZVWZf1UK5Mysa7RT7'
}
