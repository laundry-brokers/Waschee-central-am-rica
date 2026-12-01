<script setup>
import { catalog } from '../assets'
import { t } from '../i18n'
const loop = [...catalog, ...catalog]
</script>

<template>
  <section class="section-pad text-center overflow-hidden">
    <div class="container">
      <h2 v-reveal class="section-title">{{ t('catalog.title') }}</h2>
      <p v-reveal="{ delay: 100 }" class="section-sub mt-2">{{ t('catalog.sub') }}</p>
    </div>

    <!-- Carrusel infinito -->
    <div class="track-wrap my-5" v-reveal>
      <div class="track">
        <div v-for="(src, i) in loop" :key="i" class="cat-card">
          <img :src="src" class="img-vh vh-40 mx-auto" :alt="t('catalog.alt')" />
        </div>
      </div>
    </div>

    <RouterLink to="/catalogo" class="btn-dark-pill d-inline-block">{{ t('catalog.cta') }}</RouterLink>
  </section>
</template>

<style scoped lang="scss">
.track-wrap { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
.track { display: flex; gap: 3vh; width: max-content; animation: marquee 35s linear infinite; &:hover { animation-play-state: paused; } }
.cat-card { background: var(--w-bg-soft); border-radius: 3vh; padding: 3vh 5vh; transition: transform 0.4s ease; &:hover { transform: translateY(-1vh); } }
</style>
