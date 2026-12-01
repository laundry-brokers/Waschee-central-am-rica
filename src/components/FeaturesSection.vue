<script setup>
import { luxury, models } from '../assets'
import { t } from '../i18n'
</script>

<template>
  <section class="section-pad bg-soft">
    <div class="container">
      <div class="text-center mb-5">
        <h2 v-reveal class="section-title">{{ t('features.title') }}</h2>
        <p v-reveal="{ delay: 100 }" class="section-sub mt-3">{{ t('features.sub') }}</p>
      </div>

      <div class="row g-4">
        <div class="col-md-6" v-reveal="{ dir: 'up', delay: 0 }">
          <div class="feature-card">
            <div class="stat-box">
              <small class="text-muted">{{ t('features.hours') }}</small>
              <div class="stat">24/7 <span>{{ t('features.continuous') }}</span></div>
            </div>
            <h3>{{ t('features.durTitle') }}</h3>
            <p>{{ t('features.durText') }}</p>
          </div>
        </div>

        <div class="col-md-6" v-reveal="{ dir: 'up', delay: 120 }">
          <div class="feature-card">
            <div class="stat-box">
              <div class="d-flex justify-content-between small">
                <strong>{{ t('features.control') }}</strong><span class="badge-soft">{{ t('features.intuitive') }}</span>
              </div>
              <small class="text-muted">{{ t('features.advanced') }}</small>
              <div class="dots mt-2">
                <span v-for="n in 5" :key="n"></span>
              </div>
            </div>
            <h3>{{ t('features.ctrlTitle') }}</h3>
            <p>{{ t('features.ctrlText') }}</p>
          </div>
        </div>

        <div class="col-md-6" v-reveal="{ dir: 'up', delay: 0 }">
          <div class="feature-card">
            <div class="stat-box">
              <strong class="small">Wäschee</strong>
              <div class="select-fake">{{ t('features.highExtraction') }} <i class="bi bi-chevron-down"></i></div>
              <small class="text-muted d-block mt-2">{{ t('features.results') }}</small>
              <ul class="list-unstyled m-0 mt-1">
                <li v-for="m in models" :key="m.name" class="model-row">
                  <img :src="m.img" class="img-vh vh-8" alt="" />
                  <span>{{ m.name }}</span>
                  <i class="bi bi-chevron-right ms-auto text-muted"></i>
                </li>
              </ul>
            </div>
            <h3>{{ t('features.backTitle') }}</h3>
            <p>{{ t('features.backText') }}</p>
          </div>
        </div>

        <div class="col-md-6" v-reveal="{ dir: 'up', delay: 120 }">
          <div class="feature-card">
            <div class="stat-box text-center p-0 overflow-hidden">
              <img :src="luxury" class="img-vh vh-25 mx-auto" alt="Acero inoxidable" />
            </div>
            <h3>{{ t('features.designTitle') }}</h3>
            <p>{{ t('features.designText') }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.bg-soft { background: var(--w-bg-soft); }
.feature-card {
  background: #fff;
  border-radius: 3vh;
  padding: 3vh;
  height: 100%;
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  &:hover { transform: translateY(-0.8vh); box-shadow: 0 2vh 5vh rgba(0, 0, 0, 0.1); }
  h3 { font-size: var(--fs-lg); font-weight: 700; margin: 3vh 0 1vh; }
  p { font-size: var(--fs-sm); color: var(--w-muted); margin: 0; }
}
.stat-box {
  background: #f6f7f9;
  border-radius: 2vh;
  padding: 2.4vh;
  min-height: 25vh;
  display: flex; flex-direction: column; justify-content: center;
}
.stat { font-size: 4vh; font-weight: 800; letter-spacing: -0.03em; span { font-size: 0.5em; font-weight: 600; color: var(--w-muted); } }
.badge-soft { background: #d6f5d6; color: #1e7a1e; font-size: var(--fs-xs); padding: 0.4vh 1vh; border-radius: 5vh; }
.dots { display: flex; gap: 1vh; span { width: 4vh; height: 4vh; border-radius: 50%; background: var(--w-blue-soft); &:nth-child(odd) { background: #e4e7ec; } } }
.select-fake { background: #fff; border: 1px solid #e4e7ec; border-radius: 1vh; padding: 1vh 1.4vh; font-size: var(--fs-xs); margin-top: 1vh; display: flex; justify-content: space-between; }
.model-row { display: flex; align-items: center; gap: 1.2vh; background: #fff; border-radius: 1vh; padding: 0.8vh 1.4vh; margin-top: 0.8vh; font-size: var(--fs-xs); font-weight: 600; }
</style>
