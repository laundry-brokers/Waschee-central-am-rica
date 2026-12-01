<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { Collapse } from 'bootstrap'
import { wordmark, WHATSAPP } from '../assets'
import { t, region, openRegionModal } from '../i18n'

const route = useRoute()
const isHome = computed(() => route.path === '/')

const scrolled = ref(false)
const onScroll = () => (scrolled.value = window.scrollY > window.innerHeight * 0.05)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

// En celular, cierra el menú al cambiar de página
watch(
  () => route.fullPath,
  () => {
    const el = document.getElementById('mainNav')
    if (el?.classList.contains('show')) Collapse.getOrCreateInstance(el).hide()
  }
)

const links = computed(() => [
  { label: t('nav.ingenieria'), to: '/ingenieria' },
  { label: t('nav.confianza'), to: '/confianza' },
  { label: t('nav.catalogo'), to: '/catalogo' },
  { label: t('nav.contacto'), to: '/contacto' }
])
</script>

<template>
  <!-- Inicio: transparente sobre el video · Páginas internas: barra blanca -->
  <nav
    class="navbar navbar-expand-lg fixed-top w-nav"
    :class="{ light: !isHome, scrolled: isHome && scrolled }"
  >
    <div class="container">
      <RouterLink class="navbar-brand" to="/">
        <img :src="wordmark" alt="Wäschee" class="img-vh brand" />
      </RouterLink>

      <div class="d-flex align-items-center gap-2 order-lg-last">
        <!-- Región / idioma: abre la ventanita con el mundito -->
        <button class="btn-region" :aria-label="t('nav.region')" :title="t('nav.region')" @click="openRegionModal">
          <img :src="`https://flagcdn.com/w40/${region.flag}.png`" :alt="region.name" class="mini-flag" />
          <span class="d-none d-sm-inline">{{ region.code }} · {{ region.lang.toUpperCase() }}</span>
          <i class="bi bi-globe-americas"></i>
        </button>

        <a :href="WHATSAPP" target="_blank" rel="noopener" class="btn-wa d-none d-lg-inline-flex">
          <i class="bi bi-whatsapp"></i> {{ t('nav.write') }}
        </a>

        <button class="navbar-toggler border-0" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Menú">
          <i class="bi bi-list fs-2 toggler-icon"></i>
        </button>
      </div>

      <div id="mainNav" class="collapse navbar-collapse justify-content-center">
        <ul class="navbar-nav gap-lg-2 align-items-lg-center">
          <li v-for="l in links" :key="l.to" class="nav-item">
            <RouterLink class="nav-link" :to="l.to" active-class="active">{{ l.label }}</RouterLink>
          </li>
          <li class="nav-item">
            <a class="nav-link nav-pill" href="#">{{ t('nav.my') }}</a>
          </li>
          <!-- WhatsApp dentro del menú en celular -->
          <li class="nav-item d-lg-none mt-2">
            <a :href="WHATSAPP" target="_blank" rel="noopener" class="btn-wa w-100 justify-content-center">
              <i class="bi bi-whatsapp"></i> {{ t('nav.write') }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped lang="scss">
.brand { height: 5vh; filter: brightness(0) invert(1); transition: filter 0.3s; }
.toggler-icon { color: #fff; }

.w-nav {
  min-height: var(--nav-h);
  background: transparent;
  transition: background 0.35s ease, backdrop-filter 0.35s ease, box-shadow 0.35s ease;

  &.scrolled {
    background: rgba(8, 47, 102, 0.85);
    backdrop-filter: blur(1.2vh);
  }

  /* Barra blanca de las páginas internas */
  &.light {
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(1.2vh);
    box-shadow: 0 0.1vh 0 #e9ecf1;
    .brand { filter: none; }
    .toggler-icon { color: var(--w-navy); }
    .nav-link { color: var(--w-text); &:hover, &.active { color: var(--w-blue); } }
    .nav-pill { background: var(--w-navy); color: #fff !important; }
    .btn-region {
      background: var(--w-bg-soft);
      color: var(--w-text);
      border-color: #e4e7ec;
      &:hover { background: var(--w-blue-soft); }
    }
  }
}

.nav-link {
  color: rgba(255, 255, 255, 0.85);
  font-size: var(--fs-sm);
  font-weight: 500;
  transition: color 0.2s;
  &:hover, &.active { color: #fff; }
  &.active { font-weight: 700; }
}
.nav-pill {
  background: var(--w-blue);
  color: #fff;
  border-radius: 10vh;
  padding: 0.8vh 2vh !important;
  font-weight: 600;
}

.btn-region {
  display: inline-flex;
  align-items: center;
  gap: 0.9vh;
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
  border: 0.15vh solid rgba(255, 255, 255, 0.28);
  border-radius: 10vh;
  padding: 0.8vh 1.6vh;
  font-size: var(--fs-xs);
  font-weight: 600;
  transition: background 0.25s, transform 0.25s;
  i { font-size: var(--fs-md); transition: transform 0.6s; }
  &:hover { background: rgba(255, 255, 255, 0.26); transform: translateY(-0.2vh); i { transform: rotate(360deg); } }
}
.mini-flag { height: 1.9vh; width: auto; border-radius: 0.3vh; }

@media (max-width: 991px) {
  .navbar-collapse {
    background: rgba(8, 47, 102, 0.97);
    padding: 2vh;
    border-radius: 2vh;
    margin: 1vh 0;
  }
  .nav-link { font-size: 1rem; padding: 1.2vh 1vh; color: #fff !important; }
  .nav-pill { display: inline-block; margin-top: 0.5vh; background: var(--w-blue) !important; }
}
</style>
