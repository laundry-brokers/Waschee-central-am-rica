<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { media, onImgError } from '../media'
import { t } from '../i18n'

/* ---------- Video de presentación ---------- */
const videoEl = ref(null)
const playing = ref(false)

function playVideo() {
  const v = videoEl.value
  if (!v) return
  v.play()
  playing.value = true
}

/* ---------- Galería con lightbox ---------- */
const active = ref(-1) // -1 = cerrado
const open = (i) => { active.value = i; document.body.style.overflow = 'hidden' }
const close = () => { active.value = -1; document.body.style.overflow = '' }
const move = (d) => {
  const n = media.gallery.length
  active.value = (active.value + d + n) % n
}
const onKey = (e) => {
  if (active.value < 0) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') move(1)
  if (e.key === 'ArrowLeft') move(-1)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <section id="galeria" class="section-pad">
    <div class="container text-center">
      <h2 v-reveal class="section-title">{{ t('media.title') }}</h2>
      <p v-reveal="{ delay: 100 }" class="section-sub mx-auto mt-3 sub">{{ t('media.sub') }}</p>

      <!-- VIDEO -->
      <div v-reveal="'zoom'" class="video-frame mt-5">
        <video
          ref="videoEl"
          class="video"
          :poster="media.showcasePoster"
          :controls="playing"
          playsinline
          preload="metadata"
          @ended="playing = false"
        >
          <source :src="media.showcaseVideo" type="video/mp4" />
        </video>
        <button v-if="!playing" class="play-btn" :aria-label="t('media.play')" @click="playVideo">
          <i class="bi bi-play-fill"></i>
        </button>
      </div>

      <!-- GALERÍA -->
      <h3 v-reveal class="gallery-title">{{ t('media.galleryTitle') }}</h3>
      <div class="row g-3">
        <div
          v-for="(g, i) in media.gallery"
          :key="g.src"
          v-reveal="{ dir: 'up', delay: (i % 3) * 120 }"
          class="col-6 col-lg-4"
        >
          <button class="thumb" @click="open(i)">
            <img :src="g.src" :alt="g.alt" @error="onImgError($event, g.fallback)" />
            <span class="zoom"><i class="bi bi-arrows-fullscreen"></i></span>
          </button>
        </div>
      </div>
    </div>

    <!-- LIGHTBOX -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="active >= 0" class="lightbox" @click.self="close">
          <button class="lb-btn lb-close" :aria-label="t('media.close')" @click="close"><i class="bi bi-x-lg"></i></button>
          <button class="lb-btn lb-prev" @click="move(-1)"><i class="bi bi-chevron-left"></i></button>
          <img
            :src="media.gallery[active].src"
            :alt="media.gallery[active].alt"
            class="lb-img"
            @error="onImgError($event, media.gallery[active].fallback)"
          />
          <button class="lb-btn lb-next" @click="move(1)"><i class="bi bi-chevron-right"></i></button>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped lang="scss">
.sub { max-width: 55ch; }

.video-frame {
  position: relative;
  max-width: 130vh;
  margin-inline: auto;
  border-radius: 4vh;
  overflow: hidden;
  background: var(--w-blue-dark);
  box-shadow: 0 3vh 8vh rgba(8, 47, 102, 0.25);
}
.video { display: block; width: 100%; height: 70vh; object-fit: cover; }
.play-btn {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 11vh;
  height: 11vh;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: var(--w-blue);
  font-size: 6vh;
  display: grid;
  place-items: center;
  box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.6);
  animation: pulse 2.2s infinite;
  transition: transform 0.25s;
  &:hover { transform: scale(1.1); }
}
@keyframes pulse {
  70% { box-shadow: 0 0 0 3vh rgba(255, 255, 255, 0); }
  100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
}

.gallery-title { font-size: 3vh; font-weight: 800; margin: 9vh 0 3vh; letter-spacing: -0.02em; }
.thumb {
  position: relative;
  display: block;
  width: 100%;
  height: 38vh;
  border: 0;
  padding: 0;
  border-radius: 3vh;
  overflow: hidden;
  background: var(--w-bg-soft);
  img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s ease; }
  .zoom {
    position: absolute; right: 1.6vh; bottom: 1.6vh;
    width: 4.4vh; height: 4.4vh; border-radius: 50%;
    background: rgba(255, 255, 255, 0.9); color: var(--w-blue);
    display: grid; place-items: center; font-size: var(--fs-sm);
    opacity: 0; transform: translateY(1vh); transition: all 0.35s;
  }
  &:hover img { transform: scale(1.08); }
  &:hover .zoom { opacity: 1; transform: none; }
}

.lightbox {
  position: fixed; inset: 0; z-index: 2100;
  background: rgba(5, 12, 28, 0.92);
  display: flex; align-items: center; justify-content: center;
}
.lb-img { max-height: 85vh; max-width: 90vw; object-fit: contain; border-radius: 2vh; }
.lb-btn {
  position: absolute; border: 0; width: 5.4vh; height: 5.4vh; min-width: 2.6rem; min-height: 2.6rem; border-radius: 50%;
  background: rgba(255, 255, 255, 0.14); color: #fff; font-size: var(--fs-lg);
  transition: background 0.2s;
  &:hover { background: rgba(255, 255, 255, 0.3); }
}
.lb-close { top: 3vh; right: 3vh; }
.lb-prev { left: 3vh; top: 50%; margin-top: -2.7vh; }
.lb-next { right: 3vh; top: 50%; margin-top: -2.7vh; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 767px) {
  .video { height: auto; aspect-ratio: 16 / 9; }
  .thumb { height: 24vh; }
  .play-btn { width: 9vh; height: 9vh; font-size: 5vh; }
}
</style>
