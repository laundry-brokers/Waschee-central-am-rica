<script setup>
import { computed } from 'vue'
import { media, onImgError } from '../media'
import { t } from '../i18n'

const tags = computed(() => [
  { label: t('about.tags.robust'), cls: 'tl' },
  { label: t('about.tags.hotels'), cls: 'tr' },
  { label: t('about.tags.industry'), cls: 'ml' },
  { label: t('about.tags.institutions'), cls: 'br' },
  { label: t('about.tags.franchises'), cls: 'bl' }
])
</script>

<template>
  <section class="section-pad">
    <div class="container text-center">
      <h2 v-reveal class="section-title">{{ t('about.title') }}</h2>
      <p v-reveal="{ delay: 120 }" class="section-sub mx-auto about-text">{{ t('about.text') }}</p>

      <div class="exploded" v-reveal="'zoom'">
        <img
          :src="media.heroMachine.src"
          class="img-vh vh-70 mx-auto"
          alt="Wäschee"
          @error="onImgError($event, media.heroMachine.fallback)"
        />
        <span v-for="tg in tags" :key="tg.cls" class="tag" :class="tg.cls">{{ tg.label }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.about-text { max-width: 52ch; margin-top: 2vh; }
.exploded { position: relative; margin-top: 8vh; }
.tag {
  position: absolute;
  background: var(--w-blue);
  color: #fff;
  border-radius: 1.2vh;
  padding: 1.2vh 2.4vh;
  font-size: var(--fs-xs);
  font-weight: 600;
  box-shadow: 0 1vh 2.5vh rgba(11, 74, 158, 0.3);
  animation: floaty 6s ease-in-out infinite;
}
.tl { left: 12%; top: 4%; }
.tr { right: 12%; top: 22%; animation-delay: -1s; }
.ml { left: 14%; top: 52%; animation-delay: -2s; }
.br { right: 14%; bottom: 20%; animation-delay: -3s; }
.bl { left: 22%; bottom: 4%; animation-delay: -4s; }
@media (max-width: 767px) { .tag { padding: 0.8vh 1.4vh; } }
</style>
