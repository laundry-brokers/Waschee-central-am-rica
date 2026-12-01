<script setup>
import { computed } from 'vue'
import { sectors } from '../assets'
import { t } from '../i18n'

// El orden de las imágenes coincide con t('sectors.items')
const imgs = [sectors.hotel, sectors.hospital, sectors.franquicia, sectors.institucional]
const items = computed(() => t('sectors.items').map((it, i) => ({ ...it, img: imgs[i] })))
</script>

<template>
  <section class="section-pad">
    <div class="container text-center">
      <h2 v-reveal class="section-title">{{ t('sectors.title') }}</h2>
      <p v-reveal="{ delay: 100 }" class="section-sub mx-auto mt-3 sub">{{ t('sectors.sub') }}</p>
    </div>

    <div class="container-fluid px-0 mt-5">
      <div class="row g-0">
        <div v-for="(it, i) in items" :key="i" class="col-12 col-md-6 col-lg-3" v-reveal="{ dir: 'up', delay: i * 120 }">
          <article class="sector">
            <img :src="it.img" class="sector-bg" alt="" />
            <div class="sector-body">
              <h3>{{ it.title }}</h3>
              <p>{{ it.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.sub { max-width: 55ch; }
.sector {
  position: relative;
  height: 70vh;
  overflow: hidden;
  color: #fff;
  &:hover .sector-bg { transform: scale(1.08); }
  &:hover .sector-body p { max-height: 30vh; opacity: 1; }
}
.sector-bg {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.8s ease;
}
.sector::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 40%, rgba(5, 20, 45, 0.92)); }
.sector-body {
  position: absolute; left: 0; right: 0; bottom: 0; z-index: 2;
  padding: 3vh;
  text-align: left;
  h3 { font-size: var(--fs-lg); font-weight: 700; }
  p { font-size: var(--fs-xs); line-height: 1.5; margin: 0; max-height: 14vh; overflow: hidden; opacity: 0.85; transition: max-height 0.5s ease, opacity 0.5s ease; }
}
/* Celular / tablet: no hay hover, el texto se muestra completo */
@media (max-width: 991px) {
  .sector { height: 55vh; min-height: 24rem; }
  .sector-body p { max-height: none; opacity: 1; }
}
</style>
