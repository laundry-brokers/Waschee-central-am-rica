<script setup>
import { computed } from 'vue'
import { floating, WHATSAPP } from '../assets'
import { media, onImgError } from '../media'
import { t } from '../i18n'

const chips = computed(() => [
  { label: t('hero.laundry'), sub: t('hero.hotel'), icon: 'bi-building', style: { left: '8%', bottom: '14vh', '--r': '-6deg' } },
  { label: t('hero.laundry'), sub: t('hero.institutional'), icon: 'bi-bank', style: { right: '8%', bottom: '10vh', '--r': '5deg' } },
  { label: t('hero.franchise'), sub: t('hero.franchiseSub'), icon: 'bi-shop', style: { left: '14%', top: '48%', '--r': '4deg' } },
  { label: t('hero.laundry'), sub: t('hero.hospital'), icon: 'bi-hospital', style: { right: '14%', top: '40%', '--r': '-4deg' } }
])
</script>

<template>
  <section class="hero-wrap">
    <!-- Banner: video de fondo (media.heroVideo); si no carga se ve la portada -->
    <div class="hero-banner" :style="{ backgroundImage: `url(${media.heroPoster})` }">
      <video class="hero-video" autoplay muted loop playsinline preload="auto" :poster="media.heroPoster">
        <source :src="media.heroVideoWebm" type="video/webm" />
        <source :src="media.heroVideo" type="video/mp4" />
      </video>
    </div>

    <div class="container text-center hero-content">
      <h1 v-reveal class="hero-title">
        {{ t('hero.title1') }} <span class="text-highlight">{{ t('hero.titleHl') }}</span><br />{{ t('hero.title2') }}
      </h1>
      <p v-reveal="{ delay: 150 }" class="section-sub mx-auto hero-text">{{ t('hero.text') }}</p>
      <a v-reveal="{ delay: 300 }" :href="WHATSAPP" target="_blank" rel="noopener" class="btn-wa">
        <i class="bi bi-whatsapp"></i> {{ t('hero.cta') }}
      </a>

      <div class="hero-stage" v-reveal="'zoom'">
        <img :src="floating[0]" class="img-vh vh-15 float-img f1 floaty" alt="" />
        <img :src="floating[1]" class="img-vh vh-10 float-img f2 floaty" alt="" />
        <img :src="floating[2]" class="img-vh vh-15 float-img f3 floaty" alt="" />
        <img :src="floating[3]" class="img-vh vh-10 float-img f4 floaty" alt="" />

        <div class="machine-card">
          <img
            :src="media.heroMachine.src"
            class="img-vh vh-50 mx-auto"
            alt="Wäschee"
            @error="onImgError($event, media.heroMachine.fallback)"
          />
          <h2 class="machine-label">{{ t('hero.continuous') }} <span>{{ t('hero.continuousSub') }}</span></h2>
        </div>

        <div v-for="(c, i) in chips" :key="i" class="chip floaty" :style="c.style">
          <i class="bi" :class="c.icon"></i>
          <div class="lh-1">
            <small>{{ c.label }}</small><br /><strong>{{ c.sub }}</strong>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero-banner {
  height: 100vh;
  height: 100svh;
  background-size: cover;
  background-position: center;
  background-color: var(--w-blue-dark);
  position: relative;
  overflow: hidden;
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(8, 47, 102, 0.7), rgba(8, 47, 102, 0.15) 22%, transparent 40%, transparent 72%, #fff);
  }
}
.hero-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hero-content { margin-top: -4vh; position: relative; z-index: 2; }
.hero-title {
  font-size: clamp(2rem, 3vh + 3.4vw, 4.6rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.05;
  margin-bottom: 2vh;
}
.hero-text { max-width: 55ch; margin-bottom: 3vh; }
.hero-stage { position: relative; margin-top: 6vh; min-height: 85vh; }
.machine-card {
  position: relative;
  margin: 0 auto;
  width: fit-content;
  padding: 3vh 6vh 6vh;
  border-radius: 5vh;
  background: linear-gradient(180deg, #eaf2ff, #fff 80%);
}
.machine-label {
  position: absolute;
  left: 0; right: 0; bottom: -3vh;
  font-size: clamp(1.4rem, 4vh, 2.6rem);
  font-weight: 800;
  background: linear-gradient(transparent, #fff 45%);
  padding-top: 4vh;
  span { display: block; font-size: 0.55em; font-weight: 600; color: var(--w-muted); }
}
.float-img { position: absolute; filter: blur(0.15vh) saturate(0.7); opacity: 0.75; }
.f1 { left: 8%; top: 4vh; --r: -8deg; }
.f2 { left: 18%; top: 30vh; --r: 6deg; animation-delay: -2s; }
.f3 { right: 10%; top: 8vh; --r: 8deg; animation-delay: -1s; }
.f4 { right: 20%; top: 36vh; --r: -5deg; animation-delay: -3s; }
.chip {
  position: absolute;
  display: flex; align-items: center; gap: 1vh;
  background: #fff;
  border-radius: 2vh;
  padding: 1.2vh 2vh;
  box-shadow: 0 1vh 3vh rgba(0, 0, 0, 0.12);
  font-size: var(--fs-xs);
  i { font-size: 2.4vh; color: var(--w-blue); }
}
@media (max-width: 767px) {
  .hero-stage { min-height: 60vh; }
  .machine-card { padding: 3vh 4vh 6vh; }
  .chip { display: none; }
  .f2, .f4 { display: none; }
}
</style>
