<script setup>
import { t } from '../i18n'
</script>

<template>
  <section class="section-pad">
    <div class="container faq-wrap">
      <div class="text-center mb-5">
        <h2 v-reveal class="section-title">{{ t('faq.title') }}</h2>
        <p v-reveal="{ delay: 100 }" class="section-sub mt-2">{{ t('faq.sub') }}</p>
      </div>

      <div id="faq" class="accordion accordion-flush">
        <div v-for="(f, i) in t('faq.items')" :key="i" v-reveal="{ delay: i * 80 }" class="accordion-item faq-item">
          <h3 class="accordion-header">
            <button
              class="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              :data-bs-target="`#faq-${i}`"
            >
              {{ f.q }}
            </button>
          </h3>
          <div :id="`faq-${i}`" class="accordion-collapse collapse" data-bs-parent="#faq">
            <div class="accordion-body">{{ f.a }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.faq-wrap { max-width: 85vh; }
.faq-item {
  background: var(--w-bg-soft);
  border-radius: 1.6vh !important;
  margin-bottom: 1.4vh;
  border: 0;
  overflow: hidden;
}
.accordion-button {
  background: transparent;
  font-size: var(--fs-md);
  font-weight: 500;
  padding: 2.2vh 2.4vh;
  box-shadow: none !important;
  color: var(--w-text);
  &:not(.collapsed) { color: var(--w-blue); background: transparent; }
}
.accordion-body { font-size: var(--fs-sm); color: var(--w-muted); padding-top: 0; }
</style>
