<script setup>
import { media, onImgError } from '../media'
import { t } from '../i18n'
</script>

<template>
  <section class="section-pad">
    <div class="container">
      <div class="row align-items-center g-5">
        <div class="col-lg-4" v-reveal="'left'">
          <h2 class="section-title">{{ t('big.title1') }}<br />{{ t('big.title2') }}</h2>
          <p class="section-sub mt-3 d-lg-none">{{ t('big.short') }}</p>
        </div>

        <div class="col-lg-4 text-center" v-reveal="'zoom'">
          <div class="glass-card">
            <img
              :src="media.bigMachine.src"
              class="img-vh vh-60 mx-auto"
              alt="Wäschee"
              @error="onImgError($event, media.bigMachine.fallback)"
            />
            <div class="mini-card">
              <small class="text-muted">{{ t('big.complement') }}</small>
              <strong class="d-block">{{ t('big.extraction') }}</strong>
              <small class="text-blue fw-semibold">{{ t('big.g') }}</small>
              <hr class="my-2" />
              <strong class="d-block">{{ t('big.shorter') }}</strong>
              <small class="text-muted">{{ t('big.lessDry') }}</small>
            </div>
          </div>
        </div>

        <div class="col-lg-4" v-reveal="{ dir: 'right', delay: 150 }">
          <p class="fs-5 fw-semibold d-none d-lg-block">{{ t('big.lead') }}</p>
          <p class="section-sub">{{ t('big.p1') }}</p>
          <p class="section-sub">{{ t('big.p2') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.glass-card {
  position: relative;
  background: linear-gradient(180deg, #eaf2ff, #fff);
  border-radius: 4vh;
  padding: 4vh 3vh;
  box-shadow: 0 2vh 6vh rgba(11, 74, 158, 0.12);
}
.mini-card {
  position: absolute;
  left: 3vh; right: 3vh; bottom: 3vh;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(1vh);
  border-radius: 2vh;
  padding: 1.6vh 2vh;
  text-align: left;
  font-size: var(--fs-xs);
  box-shadow: 0 1vh 3vh rgba(0, 0, 0, 0.1);
}
</style>
