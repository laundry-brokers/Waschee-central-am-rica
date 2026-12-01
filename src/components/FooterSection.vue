<script setup>
import { computed } from 'vue'
import { logo } from '../assets'
import { t } from '../i18n'

const year = new Date().getFullYear()

// `to` = ruta interna (RouterLink) · `href` = enlace externo
const links = computed(() => [
  { label: t('footer.home'), to: '/' },
  { label: t('nav.ingenieria'), to: '/ingenieria' },
  { label: t('nav.confianza'), to: '/confianza' },
  { label: t('nav.catalogo'), to: '/catalogo' },
  { label: t('footer.warranty'), href: 'https://api-email-radiografia-de-tu-negocio.danube.mx/garantias_pdf/Waschee_Garantia_Premium.pdf' },
  { label: t('footer.promos'), href: '#' },
  { label: t('footer.barrier'), to: { path: '/catalogo', query: { serie: 'BW' } } }
])
const social = computed(() => [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'YouTube', href: 'https://www.youtube.com/' },
  { label: t('nav.contacto'), to: '/contacto' }
])
</script>

<template>
  <footer class="footer pt-5">
    <div class="container">
      <div class="row g-4 pb-5">
        <div class="col-lg-5">
          <img :src="logo" class="img-vh vh-8 mb-3" alt="Wäschee" />
          <strong class="d-block">Wäschee</strong>
          <small class="text-muted">{{ t('footer.tagline') }}</small>
        </div>

        <div class="col-6 col-lg-4">
          <small class="text-muted d-block mb-2">{{ t('footer.links') }}</small>
          <template v-for="l in links" :key="l.label">
            <RouterLink v-if="l.to" :to="l.to" class="flink" active-class="">{{ l.label }}</RouterLink>
            <a v-else :href="l.href" class="flink" target="_blank" rel="noopener">{{ l.label }}</a>
          </template>
        </div>

        <div class="col-6 col-lg-3">
          <small class="text-muted d-block mb-2">{{ t('footer.connect') }}</small>
          <template v-for="l in social" :key="l.label">
            <RouterLink v-if="l.to" :to="l.to" class="flink">{{ l.label }}</RouterLink>
            <a v-else :href="l.href" class="flink" target="_blank" rel="noopener">{{ l.label }}</a>
          </template>
        </div>
      </div>

      <h2 class="big-claim text-center">{{ t('footer.claim') }}</h2>

      <div class="legal d-flex flex-wrap justify-content-between gap-2 py-4">
        <small class="text-muted">© {{ year }} Wäschee · {{ t('footer.rights') }}</small>
        <small>
          <a href="#" class="text-muted me-3">{{ t('footer.terms') }}</a>
          <a href="#" class="text-muted">{{ t('footer.privacy') }}</a>
        </small>
      </div>
    </div>
    <img :src="logo" class="img-vh vh-30 mx-auto footer-logo" alt="" />
  </footer>
</template>

<style scoped lang="scss">
.footer { background: #fff; border-top: 1px solid #eceff3; overflow: hidden; }
.flink { display: block; color: var(--w-text); font-weight: 600; font-size: var(--fs-sm); text-decoration: none; margin-bottom: 1vh; &:hover { color: var(--w-blue); } }
.big-claim { font-size: clamp(1.3rem, 2.4vh + 2.4vw, 3rem); font-weight: 800; color: var(--w-blue); letter-spacing: -0.03em; padding: 4vh 0; }
.legal { border-top: 1px solid #eceff3; }
.footer-logo { margin-bottom: -6vh; opacity: 0.95; }
</style>
