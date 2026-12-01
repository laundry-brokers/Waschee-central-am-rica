<script setup>
import { ref, computed } from 'vue'
import { floating, sectors } from '../assets'
import { media } from '../media'
import { t } from '../i18n'
import FaqSection from '../components/FaqSection.vue'

/* ---------- Carrusel ---------- */
const slideImgs = [media.pages.engCycle, media.pages.engSteel, media.pages.engWarranty]
const index = ref(0)
const slides = computed(() => t('eng.slides'))
const slide = computed(() => ({ ...slides.value[index.value], img: slideImgs[index.value] }))
const prev = () => { if (index.value > 0) index.value-- }
const next = () => { if (index.value < slides.value.length - 1) index.value++ }

/* ---------- Tarjetas de aplicaciones ---------- */
const cardMeta = [
  { icon: 'bi-hospital', img: sectors.hospital },
  { icon: 'bi-house-door', img: sectors.hotel },
  { icon: 'bi-grid', img: sectors.franquicia },
  { icon: 'bi-buildings', img: sectors.institucional }
]
const cards = computed(() => t('eng.cards').map((c, i) => ({ ...c, ...cardMeta[i] })))
</script>

<template>
  <div class="page">
    <!-- Encabezado con equipos flotantes -->
    <header class="container text-center head position-relative">
      <img :src="floating[0]" class="img-vh vh-10 fl f1 floaty" alt="" />
      <img :src="floating[1]" class="img-vh vh-10 fl f2 floaty" alt="" />
      <img :src="floating[2]" class="img-vh vh-10 fl f3 floaty" alt="" />
      <img :src="floating[3]" class="img-vh vh-10 fl f4 floaty" alt="" />
      <h1 v-reveal class="section-title">{{ t('eng.title') }}</h1>
      <p v-reveal="{ delay: 100 }" class="section-sub mx-auto mt-3 head-sub">{{ t('eng.sub') }}</p>
    </header>

    <!-- Carrusel de ingeniería -->
    <section class="container carousel-wrap">
      <Transition name="slide" mode="out-in">
        <div :key="index" class="row align-items-center g-4 g-lg-5">
          <div class="col-lg-6 order-2 order-lg-1">
            <small class="tag">{{ t('eng.tag') }}</small>
            <h2 class="slide-title">{{ slide.title }}</h2>
            <h3 class="slide-sub">{{ slide.subtitle }}</h3>
            <p class="slide-text">{{ slide.text }}</p>
          </div>
          <div class="col-lg-6 order-1 order-lg-2">
            <img :src="slide.img" :alt="slide.title" class="slide-img" />
          </div>
        </div>
      </Transition>

      <div class="arrows">
        <button class="arrow" :disabled="index === 0" :aria-label="t('eng.prev')" @click="prev">
          <i class="bi bi-caret-left-fill"></i>
        </button>
        <button class="arrow" :disabled="index === slides.length - 1" :aria-label="t('eng.next')" @click="next">
          <i class="bi bi-caret-right-fill"></i>
        </button>
      </div>
    </section>

    <!-- Aplicaciones y soluciones -->
    <section class="container text-center apps">
      <h2 v-reveal class="apps-title">{{ t('eng.appsTitle') }}</h2>
      <p v-reveal="{ delay: 100 }" class="section-sub mx-auto apps-text">{{ t('eng.appsText') }}</p>

      <div class="row g-3 mt-4">
        <div v-for="(c, i) in cards" :key="i" class="col-6 col-lg-3" v-reveal="{ dir: 'up', delay: i * 100 }">
          <article class="app-card">
            <img :src="c.img" alt="" class="app-bg" />
            <span class="app-icon"><i class="bi" :class="c.icon"></i></span>
            <div class="app-body">
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <FaqSection />
  </div>
</template>

<style scoped lang="scss">
.head { padding: 4vh 0 6vh; }
.head-sub { max-width: 48ch; }
.fl { position: absolute; filter: blur(0.2vh) saturate(0.7); opacity: 0.8; }
.f1 { left: 4%; top: 0; --r: -8deg; }
.f2 { left: 8%; top: 9vh; --r: 6deg; animation-delay: -2s; }
.f3 { right: 8%; top: 0; --r: 8deg; animation-delay: -1s; }
.f4 { right: 4%; top: 8vh; --r: -5deg; animation-delay: -3s; }
@media (max-width: 767px) { .fl { display: none; } }

.carousel-wrap { position: relative; padding: 6vh 0 10vh; min-height: 70vh; }
.tag { display: block; color: #8aa3c4; font-size: var(--fs-xs); letter-spacing: 0.04em; margin-bottom: 2vh; }
.slide-title { font-size: var(--fs-lg); font-weight: 800; color: #1f5a9a; margin: 0 0 1.4vh 2vh; }
.slide-sub { font-size: var(--fs-md); font-weight: 700; color: #1f5a9a; margin: 0 0 2.4vh 2vh; max-width: 36ch; }
.slide-text { font-size: var(--fs-md); line-height: 1.7; color: #1b1f24; text-align: justify; margin: 0; }
.slide-img { width: 100%; height: 62vh; object-fit: cover; border-radius: 3vh; box-shadow: 0 2vh 6vh rgba(0, 0, 0, 0.12); }

.arrows { display: flex; gap: 1.4vh; margin-top: 4vh; }
.arrow {
  width: 6vh; height: 6vh; min-width: 2.8rem; min-height: 2.8rem;
  border: 0; border-radius: 1.4vh;
  background: #1f5a9a; color: #fff; font-size: var(--fs-md);
  box-shadow: 0 1.4vh 2.4vh rgba(31, 90, 154, 0.3);
  transition: transform 0.2s, background 0.2s, opacity 0.2s;
  &:hover:not(:disabled) { transform: translateY(-0.3vh); background: var(--w-blue-dark); }
  &:disabled { background: #a9bdd6; box-shadow: none; cursor: default; }
}
@media (min-width: 992px) { .arrows { margin-left: 0; } }

.slide-enter-active, .slide-leave-active { transition: opacity 0.35s ease, transform 0.35s ease; }
.slide-enter-from { opacity: 0; transform: translateX(3vh); }
.slide-leave-to { opacity: 0; transform: translateX(-3vh); }

.apps { padding: 4vh 0 8vh; }
.apps-title { color: #3b9cf0; font-size: var(--fs-lg); font-weight: 700; }
.apps-text { max-width: 90ch; margin-top: 1.4vh; color: #1b1f24; }

.app-card {
  position: relative;
  height: 46vh;
  border-radius: 2.4vh;
  overflow: hidden;
  background: var(--w-bg-soft);
  color: #fff;
  &::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 35%, rgba(5, 20, 45, 0.9)); }
  &:hover .app-bg { transform: scale(1.08); }
  &:hover .app-body p { max-height: 24vh; opacity: 1; }
}
.app-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s ease; }
.app-icon {
  position: absolute; top: 1.6vh; left: 1.6vh; z-index: 2;
  width: 4.6vh; height: 4.6vh; min-width: 2.2rem; min-height: 2.2rem;
  display: grid; place-items: center;
  border-radius: 1.2vh; background: #5fb4f5; color: #fff; font-size: var(--fs-md);
}
.app-body {
  position: absolute; left: 0; right: 0; bottom: 0; z-index: 2; padding: 2vh; text-align: left;
  h3 { font-size: var(--fs-md); font-weight: 600; margin: 0; }
  p { font-size: var(--fs-xs); line-height: 1.45; margin: 0; max-height: 0; opacity: 0; overflow: hidden; transition: max-height 0.5s ease, opacity 0.5s ease, margin 0.5s; }
}
.app-card:hover .app-body p { margin-top: 1vh; }
@media (max-width: 991px) {
  .app-card { height: 44vh; min-height: 18rem; }
  .app-body p { max-height: none; opacity: 0.95; margin-top: 0.8vh; }
}
</style>
