import { ref, computed } from 'vue'
import es from './es'
import en from './en'
import pt from './pt'

export const messages = { es, en, pt }

export const languageNames = { es: 'Español', en: 'English', pt: 'Português' }

// Países del selector. `flag` = código ISO en minúsculas (flagcdn.com).
// Para agregar un país: añade una línea (lang debe ser es, en o pt).
export const countries = [
  { code: 'MX', name: 'México', lang: 'es', flag: 'mx' },
  { code: 'ES', name: 'España', lang: 'es', flag: 'es' },
  { code: 'CO', name: 'Colombia', lang: 'es', flag: 'co' },
  { code: 'AR', name: 'Argentina', lang: 'es', flag: 'ar' },
  { code: 'CL', name: 'Chile', lang: 'es', flag: 'cl' },
  { code: 'PE', name: 'Perú', lang: 'es', flag: 'pe' },
  { code: 'US', name: 'United States', lang: 'en', flag: 'us' },
  { code: 'GB', name: 'United Kingdom', lang: 'en', flag: 'gb' },
  { code: 'CA', name: 'Canada', lang: 'en', flag: 'ca' },
  { code: 'BR', name: 'Brasil', lang: 'pt', flag: 'br' },
  { code: 'PT', name: 'Portugal', lang: 'pt', flag: 'pt' }
]

const STORAGE_KEY = 'waschee-region'

function readSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function applyHtmlLang(lang) {
  if (typeof document !== 'undefined') document.documentElement.lang = lang
}

const initial = countries.find((c) => c.code === readSaved()) || countries[0]

export const region = ref(initial)
export const locale = computed(() => region.value.lang)
export const modalOpen = ref(false)

applyHtmlLang(initial.lang)

export function openRegionModal() {
  modalOpen.value = true
}
export function closeRegionModal() {
  modalOpen.value = false
}

export function setRegion(code) {
  const c = countries.find((x) => x.code === code)
  if (!c) return
  region.value = c
  applyHtmlLang(c.lang)
  try {
    localStorage.setItem(STORAGE_KEY, c.code)
  } catch {
    /* sin almacenamiento: se ignora */
  }
}

// t('hero.text') → texto del idioma activo (si falta, usa español).
// También devuelve arrays/objetos: t('faq.items') para usar en v-for.
export function t(key) {
  const get = (m) => key.split('.').reduce((o, k) => (o == null ? o : o[k]), m)
  return get(messages[locale.value]) ?? get(messages.es) ?? key
}
