<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { WHATSAPP } from '../assets'
import { products } from '../data/products'
import { t } from '../i18n'

const route = useRoute()
const p = computed(() => products.find((x) => x.model === String(route.params.modelo).toUpperCase()))
const wa = computed(() => `${WHATSAPP.split('?')[0]}?text=${encodeURIComponent('Hola, quiero cotizar el equipo ' + p.value.model)}`)
const imgError = (e) => { e.target.style.visibility = 'hidden' }
</script>

<template>
  <div class="page">
    <section class="container ficha">
      <RouterLink :to="{ name: 'catalogo', query: p ? { serie: p.series } : {} }" class="back">
        <i class="bi bi-arrow-left"></i> {{ t('shop.title') }}
      </RouterLink>

      <template v-if="p">
        <small class="tag">{{ t('shop.sheet') }}</small>
        <h1 class="model">{{ p.model }}</h1>

        <div class="actions">
          <a v-if="p.pdf" :href="p.pdf" :download="p.model + '.pdf'" class="btn-dl"><i class="bi bi-download"></i> {{ t('shop.pdf') }}</a>
          <a :href="wa" target="_blank" rel="noopener" class="btn-wa"><i class="bi bi-whatsapp"></i> {{ t('shop.quote') }}</a>
        </div>

        <div v-if="p.hasFicha" class="pages">
          <img v-for="(src, i) in p.ficha" :key="i" :src="src" :alt="`${p.model} — ${t('shop.page')} ${i + 1}`" :loading="i ? 'lazy' : 'eager'" />
        </div>
        <div v-else class="nofile">
          <img :src="p.img" :alt="p.model" @error="imgError" />
          <p>{{ t('shop.missing') }}</p>
          <a :href="p.url" target="_blank" rel="noopener" class="btn-dl">{{ t('shop.original') }} <i class="bi bi-box-arrow-up-right"></i></a>
        </div>
      </template>
      <p v-else class="text-center py-5">{{ t('shop.empty') }}</p>
    </section>
  </div>
</template>

<style scoped lang="scss">
.ficha { padding: 2vh 0 10vh; max-width: 80vh; }
.back { display: inline-flex; gap: 0.8vh; align-items: center; color: var(--w-blue); font-weight: 600; font-size: var(--fs-sm); text-decoration: none; margin-bottom: 2vh; }
.tag { display: block; color: #8aa3c4; font-size: var(--fs-xs); }
.model { font-size: var(--fs-lg); font-weight: 800; color: var(--w-blue); margin: 0 0 2vh; }
.actions { display: flex; flex-wrap: wrap; gap: 1.2vh; margin-bottom: 3vh; }
.btn-dl { display: inline-flex; align-items: center; gap: 1vh; background: var(--w-navy); color: #fff; border-radius: 1.2vh; padding: 1.4vh 2.4vh; font-weight: 700; font-size: var(--fs-sm); text-decoration: none; }
.pages img { display: block; width: 100%; height: auto; border-radius: 1.6vh; box-shadow: 0 0.4vh 2vh rgba(0, 0, 0, 0.1); margin-bottom: 2vh; }
.nofile { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 2vh; img { height: 28vh; width: auto; max-width: 100%; object-fit: contain; } p { color: var(--w-muted); } }
</style>
