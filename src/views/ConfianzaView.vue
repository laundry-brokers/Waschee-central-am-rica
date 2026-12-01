<script setup>
import { ref, computed } from 'vue'
import { logo, floating, WHATSAPP } from '../assets'
import { media } from '../media'
import { t } from '../i18n'
import FaqSection from '../components/FaqSection.vue'

// Columna abierta (0 = filosofía, 1 = especialidad, 2 = marca)
const open = ref(0)
const colImgs = [media.pages.trustPhilosophy, media.pages.trustSpecialty, media.pages.trustBrand]
const cols = computed(() => t('trust.cols').map((c, i) => ({ ...c, img: colImgs[i] })))
</script>

<template>
  <div class="page">
    <!-- Hero -->
    <header class="container text-center hero position-relative">
      <img :src="floating[0]" class="img-vh vh-10 fl f1 floaty" alt="" />
      <img :src="floating[1]" class="img-vh vh-10 fl f2 floaty" alt="" />
      <img :src="floating[2]" class="img-vh vh-10 fl f3 floaty" alt="" />
      <img :src="floating[3]" class="img-vh vh-10 fl f4 floaty" alt="" />

      <img v-reveal :src="logo" class="img-vh vh-10 mx-auto mb-3" alt="Wäschee" />
      <h1 v-reveal="{ delay: 80 }" class="section-title mx-auto hero-title">{{ t('trust.title') }}</h1>
      <p v-reveal="{ delay: 160 }" class="section-sub mx-auto mt-3 hero-sub">{{ t('trust.sub') }}</p>

      <div class="duo mt-5">
        <img v-reveal="{ dir: 'up', delay: 0 }" :src="media.pages.trustHero1" class="duo-img d1" alt="Wäschee" />
        <img v-reveal="{ dir: 'up', delay: 150 }" :src="media.pages.trustHero2" class="duo-img d2" alt="Wäschee" />
      </div>

      <a v-reveal :href="WHATSAPP" target="_blank" rel="noopener" class="btn-wa mt-4">
        <i class="bi bi-whatsapp"></i> {{ t('nav.write') }}
      </a>
    </header>

    <!-- Acordeón horizontal: filosofía · especialidad · marca -->
    <section class="container cols-wrap">
      <div class="cols">
        <article
          v-for="(c, i) in cols"
          :key="i"
          class="col-item"
          :class="{ active: open === i }"
          @click="open = i"
          @mouseenter="open = i"
        >
          <button class="col-head" :aria-expanded="open === i" @click.stop="open = i">
            <h2>{{ c.title }}</h2>
            <h3>{{ c.sub }}</h3>
          </button>
          <div class="col-body">
            <div class="col-inner">
              <p>{{ c.text }}</p>
              <img :src="c.img" :alt="c.title" class="col-img" loading="lazy" />
            </div>
          </div>
        </article>
      </div>
    </section>

    <FaqSection />
  </div>
</template>

<style scoped lang="scss">
.hero { padding: 3vh 0 4vh; }
.hero-title { max-width: 16ch; }
.hero-sub { max-width: 40ch; }
.fl { position: absolute; filter: blur(0.2vh) saturate(0.7); opacity: 0.8; }
.f1 { left: 16%; top: 4vh; --r: -10deg; }
.f2 { left: 12%; top: 20vh; --r: 6deg; animation-delay: -2s; }
.f3 { right: 18%; top: 0; --r: 8deg; animation-delay: -1s; }
.f4 { right: 14%; top: 22vh; --r: -5deg; animation-delay: -3s; }
@media (max-width: 767px) { .fl { display: none; } }

.duo { display: flex; justify-content: center; align-items: flex-start; gap: 2vh; }
.duo-img { height: 46vh; width: auto; max-width: 46%; object-fit: cover; border-radius: 3vh; }
.d2 { margin-top: 3vh; height: 43vh; }
@media (max-width: 767px) { .duo-img { height: 30vh; } .d2 { height: 28vh; } }

/* ---------- Acordeón horizontal ---------- */
.cols-wrap { padding: 8vh 0 6vh; }
.cols { display: flex; align-items: stretch; }
.col-item {
  flex: 1 1 0;
  min-width: 0;
  padding: 0 2.4vh;
  border-left: 0.2vh solid #e3e5e8;
  cursor: pointer;
  transition: flex-grow 0.6s cubic-bezier(0.3, 0.7, 0.2, 1);
  position: relative;
  &:last-child { border-right: 0.2vh solid #e3e5e8; }
  &.active { flex-grow: 2.4; &::before { content: ''; position: absolute; left: -0.2vh; bottom: 0; width: 0.25vh; height: 55%; background: #1f5a9a; } }
  &.active h2 { color: #1f5a9a; }
  &.active h3 { color: #000; }
}
.col-head {
  display: block; width: 100%; text-align: left; border: 0; background: transparent; padding: 0 0 1.4vh;
  h2 { font-size: clamp(1.5rem, 3vh + 1vw, 2.6rem); font-weight: 700; letter-spacing: -0.02em; line-height: 1.05; color: #8aa3c4; margin: 0 0 1vh; transition: color 0.4s; }
  h3 { font-size: var(--fs-lg); font-weight: 600; color: #4a4f57; margin: 0; transition: color 0.4s; }
}
.col-body { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 0.6s ease, opacity 0.5s ease; }
.active .col-body { grid-template-rows: 1fr; opacity: 1; }
.col-inner { overflow: hidden; min-height: 0; padding-bottom: 3vh; }
.col-inner p { font-size: var(--fs-sm); line-height: 1.55; color: #1b1f24; margin: 0 0 1.6vh; }
.col-img { width: 100%; height: 44vh; object-fit: cover; border-radius: 2.4vh; }

/* Celular: columnas apiladas, una abierta a la vez */
@media (max-width: 767px) {
  .cols { flex-direction: column; }
  .col-item { border-left: 0; border-top: 0.2vh solid #e3e5e8; padding: 2vh 0; &:last-child { border-right: 0; border-bottom: 0.2vh solid #e3e5e8; } &.active::before { display: none; } }
  .col-img { height: 32vh; }
}
</style>
