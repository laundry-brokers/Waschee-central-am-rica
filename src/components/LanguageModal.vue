<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import {
  t,
  countries,
  languageNames,
  region,
  modalOpen,
  closeRegionModal,
  setRegion
} from '../i18n'

const query = ref('')
const searchEl = ref(null)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return countries
  return countries.filter(
    (c) => c.name.toLowerCase().includes(q) || languageNames[c.lang].toLowerCase().includes(q)
  )
})

function choose(code) {
  setRegion(code)
  closeRegionModal()
}

const onKey = (e) => {
  if (e.key === 'Escape' && modalOpen.value) closeRegionModal()
}

watch(modalOpen, async (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) {
    query.value = ''
    await nextTick()
    searchEl.value?.focus()
  }
})

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="pop">
      <div v-if="modalOpen" class="region-backdrop" @click.self="closeRegionModal">
        <div class="region-modal" role="dialog" aria-modal="true" :aria-label="t('region.title')">
          <button class="region-close" :aria-label="t('region.close')" @click="closeRegionModal">
            <i class="bi bi-x-lg"></i>
          </button>

          <!-- Mundito animado -->
          <div class="globe-wrap">
            <div class="globe">
              <div class="globe-map"></div>
              <i class="bi bi-globe-americas globe-icon"></i>
            </div>
            <div class="orbit"><span></span></div>
          </div>

          <h3 class="region-title">{{ t('region.title') }}</h3>
          <p class="region-sub">{{ t('region.sub') }}</p>

          <div class="region-search">
            <i class="bi bi-search"></i>
            <input ref="searchEl" v-model="query" type="text" :placeholder="t('region.search')" />
          </div>

          <ul class="country-list">
            <li v-for="c in filtered" :key="c.code">
              <button class="country" :class="{ active: c.code === region.code }" @click="choose(c.code)">
                <img :src="`https://flagcdn.com/w80/${c.flag}.png`" :alt="c.name" class="flag" loading="lazy" />
                <span class="country-name">{{ c.name }}</span>
                <span class="country-lang">{{ languageNames[c.lang] }}</span>
                <i v-if="c.code === region.code" class="bi bi-check-circle-fill check"></i>
              </button>
            </li>
            <li v-if="!filtered.length" class="empty">{{ t('region.empty') }}</li>
          </ul>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
.region-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(5, 20, 45, 0.55);
  backdrop-filter: blur(0.8vh);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2vh;
}
.region-modal {
  position: relative;
  width: min(max(60vh, 30rem), 100%);
  max-height: 90vh;
  overflow-y: auto;
  background: #fff;
  border-radius: 4vh;
  padding: 4vh 3.4vh 3vh;
  text-align: center;
  box-shadow: 0 4vh 12vh rgba(0, 0, 0, 0.35);
}
.region-close {
  position: absolute;
  top: 2vh;
  right: 2vh;
  width: 4.4vh;
  height: 4.4vh;
  min-width: 2.4rem;
  min-height: 2.4rem;
  border: 0;
  border-radius: 50%;
  background: var(--w-bg-soft);
  color: var(--w-text);
  font-size: var(--fs-sm);
  transition: background 0.2s, transform 0.2s;
  &:hover { background: var(--w-blue-soft); transform: rotate(90deg); }
}

/* ---------- Globo ---------- */
.globe-wrap { position: relative; width: 16vh; height: 16vh; margin: 0 auto 2vh; }
.globe {
  position: absolute;
  inset: 1.6vh;
  border-radius: 50%;
  overflow: hidden;
  background: radial-gradient(circle at 30% 28%, #6fb1ff, #0b4a9e 55%, #082f66);
  box-shadow: inset -1.2vh -1.2vh 2.4vh rgba(0, 0, 0, 0.35), 0 1.4vh 3vh rgba(11, 74, 158, 0.4);
}
.globe-map {
  position: absolute;
  inset: 0;
  width: 200%;
  background:
    radial-gradient(ellipse 18% 22% at 12% 38%, rgba(255, 255, 255, 0.35), transparent 70%),
    radial-gradient(ellipse 14% 30% at 30% 64%, rgba(255, 255, 255, 0.3), transparent 70%),
    radial-gradient(ellipse 20% 18% at 56% 34%, rgba(255, 255, 255, 0.35), transparent 70%),
    radial-gradient(ellipse 12% 24% at 70% 62%, rgba(255, 255, 255, 0.28), transparent 70%),
    radial-gradient(ellipse 14% 14% at 88% 40%, rgba(255, 255, 255, 0.3), transparent 70%);
  animation: spin-globe 14s linear infinite;
}
.globe-icon {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 9vh;
  color: rgba(255, 255, 255, 0.92);
  mix-blend-mode: soft-light;
}
.orbit {
  position: absolute;
  inset: 0;
  border: 0.2vh dashed rgba(11, 74, 158, 0.35);
  border-radius: 50%;
  animation: spin-orbit 9s linear infinite;
  span {
    position: absolute;
    top: -0.7vh;
    left: 50%;
    width: 1.4vh;
    height: 1.4vh;
    margin-left: -0.7vh;
    border-radius: 50%;
    background: var(--w-green);
    box-shadow: 0 0 1.4vh var(--w-green);
  }
}
@keyframes spin-globe { to { transform: translateX(-50%); } }
@keyframes spin-orbit { to { transform: rotate(360deg); } }

.region-title { font-size: 2.8vh; font-weight: 800; letter-spacing: -0.02em; margin: 0; }
.region-sub { font-size: var(--fs-sm); color: var(--w-muted); margin: 0.8vh 0 2vh; }

.region-search {
  display: flex;
  align-items: center;
  gap: 1vh;
  background: var(--w-bg-soft);
  border-radius: 10vh;
  padding: 1.1vh 2vh;
  margin-bottom: 1.6vh;
  i { color: var(--w-muted); font-size: var(--fs-sm); }
  input {
    flex: 1;
    border: 0;
    background: transparent;
    outline: none;
    font-size: var(--fs-sm);
  }
}

.country-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.8vh; max-height: 36vh; overflow-y: auto; text-align: left; }
.country {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 1.4vh;
  border: 0.15vh solid #e4e7ec;
  background: #fff;
  border-radius: 1.8vh;
  padding: 1.1vh 1.6vh;
  font-size: var(--fs-sm);
  transition: border-color 0.2s, background 0.2s, transform 0.2s;
  &:hover { border-color: var(--w-blue); background: #f4f8ff; transform: translateX(0.4vh); }
  &.active { border-color: var(--w-blue); background: var(--w-blue-soft); }
}
.flag { height: 2.6vh; width: auto; border-radius: 0.4vh; box-shadow: 0 0 0 0.1vh rgba(0, 0, 0, 0.12); }
.country-name { font-weight: 600; flex: 1; }
.country-lang { color: var(--w-muted); font-size: var(--fs-xs); }
.check { color: var(--w-blue); font-size: var(--fs-md); }
.empty { text-align: center; color: var(--w-muted); font-size: var(--fs-sm); padding: 2vh; }

/* ---------- Transición de la ventanita ---------- */
.pop-enter-active, .pop-leave-active { transition: opacity 0.3s ease; .region-modal { transition: transform 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.2), opacity 0.3s; } }
.pop-enter-from, .pop-leave-to { opacity: 0; .region-modal { transform: scale(0.85) translateY(3vh); opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .globe-map, .orbit { animation: none; }
}
</style>
