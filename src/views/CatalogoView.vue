<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { catalog, WHATSAPP } from '../assets'
import { products, filters } from '../data/products'
import { t } from '../i18n'

const route = useRoute()
const router = useRouter()

// Categoría activa. Se puede abrir directo con /catalogo?serie=BW
const active = ref('all')
watch(
  () => route.query.serie,
  (s) => { active.value = filters.some((f) => f.key === s) ? s : 'all' },
  { immediate: true }
)

function pick(key) {
  active.value = key
  router.replace({ query: key === 'all' ? {} : { serie: key } })
}

const label = (f) => (f.i18n ? t(f.i18n) : f.label)
const list = computed(() => products.filter(filters.find((f) => f.key === active.value).test))
const loop = [...catalog, ...catalog]
const imgError = (e) => { e.target.style.visibility = 'hidden' }

/* ---------- Ficha técnica en ventana (sin salir de la página) ---------- */
// Se puede abrir directo con /catalogo?modelo=WLA-300F
const current = ref(null)
const currentIdx = computed(() => (current.value ? list.value.findIndex((p) => p.model === current.value.model) : -1))

function openFicha(p) {
  current.value = p
  router.replace({ query: { ...route.query, modelo: p.model } })
}
function closeFicha() {
  current.value = null
  const { modelo, ...rest } = route.query
  router.replace({ query: rest })
}
function step(d) {
  const n = list.value.length
  if (!n || currentIdx.value < 0) return
  openFicha(list.value[(currentIdx.value + d + n) % n])
}
watch(
  () => route.query.modelo,
  (m) => {
    if (!m) { current.value = null; return }
    current.value = products.find((p) => p.model === String(m).toUpperCase()) || null
  },
  { immediate: true }
)
const onKey = (e) => {
  if (!current.value) return
  if (e.key === 'Escape') closeFicha()
  else if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}
window.addEventListener('keydown', onKey)
watch(current, (v) => { document.body.style.overflow = v ? 'hidden' : '' })
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' })
const waLink = (p) => `${WHATSAPP.split('?')[0]}?text=${encodeURIComponent('Hola, quiero cotizar el equipo ' + p.model)}`
</script>

<template>
  <div class="page">
    <header class="container text-center head">
      <h1 v-reveal class="section-title">{{ t('shop.title') }}</h1>
      <p v-reveal="{ delay: 100 }" class="section-sub mt-3">{{ t('shop.sub') }}</p>
    </header>

    <!-- Carrusel superior -->
    <div class="track-wrap" v-reveal>
      <div class="track">
        <div v-for="(src, i) in loop" :key="i" class="cat-img">
          <img :src="src" class="img-vh vh-40" :alt="t('catalog.alt')" />
        </div>
      </div>
    </div>

    <!-- Categorías + productos -->
    <section class="shop">
      <div class="container">
        <div class="chips" role="tablist" :aria-label="t('shop.filterLabel')">
          <button
            v-for="f in filters"
            :key="f.key"
            class="chip"
            :class="{ on: active === f.key, big: !f.label || f.i18n }"
            role="tab"
            :aria-selected="active === f.key"
            @click="pick(f.key)"
          >
            {{ label(f) }}
          </button>
        </div>
        <p class="count">{{ list.length }} {{ t('shop.count') }}</p>

        <TransitionGroup name="grid" tag="div" class="row g-3 g-lg-4 products">
          <div v-for="p in list" :key="p.model" class="col-6 col-md-4 col-lg-3">
            <button type="button" class="product" :title="t('shop.open')" @click="openFicha(p)">
              <span class="tile">
                <img :src="p.img" :alt="p.model" loading="lazy" @error="imgError" />
              </span>
              <span class="name">{{ p.model }}</span>
            </button>
          </div>
        </TransitionGroup>

        <p v-if="!list.length" class="text-center text-muted py-5">{{ t('shop.empty') }}</p>
      </div>
    </section>

    <!-- Ficha técnica del producto -->
    <Teleport to="body">
      <Transition name="sheet">
        <div v-if="current" class="sheet-back" role="dialog" aria-modal="true" :aria-label="current.model" @click.self="closeFicha">
          <div class="sheet">
            <div class="sheet-bar">
              <button class="nav-btn" :aria-label="t('shop.prev')" @click="step(-1)"><i class="bi bi-chevron-left"></i></button>
              <div class="sheet-title">
                <small>{{ t('shop.sheet') }}</small>
                <strong>{{ current.model }}</strong>
              </div>
              <button class="nav-btn" :aria-label="t('shop.next')" @click="step(1)"><i class="bi bi-chevron-right"></i></button>
              <a v-if="current.pdf" :href="current.pdf" :download="current.model + '.pdf'" class="act d-none d-sm-inline-flex">
                <i class="bi bi-download"></i> {{ t('shop.pdf') }}
              </a>
              <a :href="waLink(current)" target="_blank" rel="noopener" class="act wa d-none d-md-inline-flex">
                <i class="bi bi-whatsapp"></i> {{ t('shop.quote') }}
              </a>
              <button class="nav-btn close" :aria-label="t('shop.close')" @click="closeFicha"><i class="bi bi-x-lg"></i></button>
            </div>

            <div class="sheet-body">
              <template v-if="current.hasFicha">
                <img
                  v-for="(src, i) in current.ficha"
                  :key="current.model + i"
                  :src="src"
                  :alt="`${current.model} — ${t('shop.page')} ${i + 1}`"
                  class="page-img"
                  :loading="i ? 'lazy' : 'eager'"
                />
              </template>
              <div v-else class="nofile">
                <img :src="current.img" :alt="current.model" @error="imgError" />
                <h3>{{ current.model }}</h3>
                <p>{{ t('shop.missing') }}</p>
                <a :href="current.url" target="_blank" rel="noopener" class="act">{{ t('shop.original') }} <i class="bi bi-box-arrow-up-right"></i></a>
                <a :href="waLink(current)" target="_blank" rel="noopener" class="act wa"><i class="bi bi-whatsapp"></i> {{ t('shop.quote') }}</a>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped lang="scss">
.head { padding: 2vh 0 4vh; }

.track-wrap { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); padding: 1vh 0 5vh; }
.track { display: flex; gap: 4vh; width: max-content; animation: marquee 40s linear infinite; &:hover { animation-play-state: paused; } }
.cat-img img { height: 40vh; width: auto; }

.shop { background: var(--w-bg-soft); padding: 4vh 0 10vh; }

.chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.2vh; margin-bottom: 1.4vh; }
.chip {
  border: 0.15vh solid #2a2f36;
  background: transparent;
  color: #2a2f36;
  border-radius: 1.2vh;
  padding: 0.7vh 1.6vh;
  font-size: var(--fs-xs);
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  transition: background 0.2s, color 0.2s, transform 0.2s, border-color 0.2s;
  &:hover { transform: translateY(-0.3vh); border-color: var(--w-blue); color: var(--w-blue); }
  &.on { background: var(--w-navy); border-color: var(--w-navy); color: #fff; }
}
.count { text-align: center; color: var(--w-muted); font-size: var(--fs-xs); margin: 0 0 3vh; }

.products { position: relative; }
.product { display: block; width: 100%; text-align: center; text-decoration: none; border: 0; background: transparent; padding: 0; }
.tile {
  display: block;
  height: 30vh;
  background: #fff;
  border-radius: 1.6vh;
  padding: 1.2vh;
  box-shadow: 0 0.2vh 1vh rgba(0, 0, 0, 0.04);
  transition: transform 0.35s ease, box-shadow 0.35s ease;
  img { width: 100%; height: 100%; object-fit: contain; }
}
.name { display: block; margin-top: 1.2vh; font-size: var(--fs-lg); font-weight: 800; color: #0b5aa6; letter-spacing: -0.01em; transition: color 0.2s; }
.product:hover .tile { transform: translateY(-0.8vh); box-shadow: 0 2vh 4vh rgba(11, 74, 158, 0.18); }
.product:hover .name { color: var(--w-navy); }

/* Animación al filtrar */
.grid-enter-active, .grid-leave-active { transition: opacity 0.35s ease, transform 0.35s ease; }
.grid-enter-from, .grid-leave-to { opacity: 0; transform: scale(0.92); }
.grid-move { transition: transform 0.4s ease; }
.grid-leave-active { position: absolute; }

/* ---------- Ficha ---------- */
.sheet-back { position: fixed; inset: 0; z-index: 2000; background: rgba(6, 18, 40, 0.72); backdrop-filter: blur(0.6vh); display: grid; place-items: center; padding: 2vh; }
.sheet { width: min(76vh, 100%); max-height: 100%; display: flex; flex-direction: column; background: #fff; border-radius: 2.4vh; overflow: hidden; box-shadow: 0 4vh 12vh rgba(0, 0, 0, 0.45); }
.sheet-bar { display: flex; align-items: center; gap: 1vh; padding: 1.2vh 1.6vh; background: var(--w-navy); color: #fff; flex: 0 0 auto; }
.sheet-title { flex: 1; min-width: 0; line-height: 1.1; small { display: block; opacity: 0.7; font-size: var(--fs-xs); } strong { font-size: var(--fs-md); } }
.nav-btn, .act { border: 0; border-radius: 1vh; background: rgba(255, 255, 255, 0.14); color: #fff; font-size: var(--fs-sm); transition: background 0.2s; }
.nav-btn { width: 4.4vh; height: 4.4vh; min-width: 2.4rem; min-height: 2.4rem; display: grid; place-items: center; &:hover { background: rgba(255, 255, 255, 0.28); } }
.act { align-items: center; gap: 0.8vh; padding: 1vh 1.6vh; text-decoration: none; font-weight: 600; font-size: var(--fs-xs); display: inline-flex; &:hover { background: rgba(255, 255, 255, 0.28); color: #fff; } &.wa { background: #25d366; } }
.sheet-body { overflow-y: auto; overscroll-behavior: contain; background: #fff; }
.page-img { display: block; width: 100%; height: auto; }
.nofile { padding: 5vh 3vh; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 1.6vh; img { height: 28vh; width: auto; max-width: 100%; object-fit: contain; } h3 { margin: 0; color: var(--w-blue); font-weight: 800; font-size: var(--fs-lg); } p { margin: 0; color: var(--w-muted); font-size: var(--fs-sm); } .act { background: var(--w-navy); } .act.wa { background: #25d366; } }
.sheet-enter-active, .sheet-leave-active { transition: opacity 0.3s ease; .sheet { transition: transform 0.3s ease; } }
.sheet-enter-from, .sheet-leave-to { opacity: 0; .sheet { transform: translateY(3vh) scale(0.97); } }

@media (max-width: 767px) {
  .sheet-back { padding: 0; }
  .sheet { width: 100%; height: 100%; border-radius: 0; }
  .cat-img img { height: 28vh; }
  .tile { height: 24vh; }
}
</style>
