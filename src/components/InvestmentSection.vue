<script setup>
import { investment, logo } from '../assets'
import { t } from '../i18n'
</script>

<template>
  <section class="section-pad text-center">
    <div class="container">
      <img v-reveal :src="logo" class="img-vh vh-10 mx-auto mb-3" alt="Wäschee" />
      <h2 v-reveal="{ delay: 100 }" class="section-title">{{ t('investment.title') }}</h2>
      <p v-reveal="{ delay: 200 }" class="section-sub mt-2">{{ t('investment.sub') }}</p>

      <div class="stack d-flex justify-content-center align-items-end mt-5">
        <img
          v-for="(src, i) in investment"
          :key="i"
          v-reveal="{ dir: 'up', delay: i * 120 }"
          :src="src"
          class="img-vh vh-50 stack-img"
          :style="{ zIndex: i === 1 || i === 2 ? 2 : 1 }"
          alt="Waschee"
        />
      </div>

      <div class="d-flex flex-wrap justify-content-center gap-2 mt-4">
        <span class="pill"><i class="bi bi-check-circle-fill text-success"></i> {{ t('investment.pill1') }}</span>
        <span class="pill"><i class="bi bi-lightning-charge-fill text-primary"></i> {{ t('investment.pill2') }}</span>
        <span class="pill"><i class="bi bi-cpu text-primary"></i> {{ t('investment.pill3') }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.stack-img { margin: 0 -3vh; transition: transform 0.5s ease; &:hover { transform: translateY(-1.5vh) scale(1.03); } }
.pill { background: #fff; border: 1px solid #e4e7ec; border-radius: 10vh; padding: 0.8vh 1.8vh; font-size: var(--fs-xs); font-weight: 600; box-shadow: 0 0.5vh 1.5vh rgba(0,0,0,0.05); }
@media (max-width: 767px) { .stack { flex-wrap: wrap; } .stack-img { height: 18vh; margin: 0; } }
</style>
