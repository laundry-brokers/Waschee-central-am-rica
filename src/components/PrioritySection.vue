<script setup>
import { floating } from '../assets'
import { t } from '../i18n'

const pos = [
  { left: '8%', top: '8%', h: 'vh-15', r: '-8deg' },
  { left: '2%', top: '48%', h: 'vh-10', r: '6deg' },
  { left: '14%', top: '78%', h: 'vh-15', r: '-4deg' },
  { right: '10%', top: '6%', h: 'vh-15', r: '8deg' },
  { right: '2%', top: '46%', h: 'vh-20', r: '-6deg' },
  { right: '14%', top: '80%', h: 'vh-10', r: '5deg' }
]
</script>

<template>
  <section class="section-pad priority">
    <div class="container text-center position-relative py-5">
      <img
        v-for="(p, i) in pos"
        :key="i"
        :src="floating[i]"
        class="img-vh floaty pimg"
        :class="p.h"
        :style="{ left: p.left, right: p.right, top: p.top, '--r': p.r, animationDelay: `${-i}s` }"
        alt=""
      />
      <h2 v-reveal class="section-title mx-auto priority-title">
        {{ t('priority.p1') }}
        <span class="text-highlight">{{ t('priority.hl') }}</span>
        {{ t('priority.p2') }}
      </h2>
    </div>
  </section>
</template>

<style scoped lang="scss">
.priority { min-height: 90vh; display: flex; align-items: center; }
.priority-title { max-width: 16ch; font-size: clamp(1.7rem, 3vh + 2vw, 3.2rem); position: relative; z-index: 2; }
.pimg { position: absolute; filter: blur(0.35vh); opacity: 0.8; z-index: 1; }
@media (max-width: 767px) { .pimg { display: none; } }
</style>
