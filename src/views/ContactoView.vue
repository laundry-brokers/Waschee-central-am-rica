<script setup>
import { reactive, ref, computed } from 'vue'
import { CONTACT } from '../assets'
import { t } from '../i18n'
import FaqSection from '../components/FaqSection.vue'

const form = reactive({ name: '', last: '', phone: '+52', email: '', message: '' })
const touched = ref(false)
const sent = ref(false)

// Código de país + 10 dígitos, p. ej. +52 3323105242
const phoneOk = (v) => /^\+\d{1,3}\d{10}$/.test(v.replace(/[\s-]/g, ''))
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

const errors = computed(() => ({
  name: !form.name.trim() ? t('contact.required') : '',
  last: !form.last.trim() ? t('contact.required') : '',
  phone: !form.phone.trim() ? t('contact.required') : !phoneOk(form.phone) ? t('contact.badPhone') : '',
  email: !form.email.trim() ? t('contact.required') : !emailOk(form.email) ? t('contact.badEmail') : '',
  message: !form.message.trim() ? t('contact.required') : ''
}))
const valid = computed(() => Object.values(errors.value).every((e) => !e))

// Sin servidor: abre el correo del usuario con la solicitud ya redactada.
// Para enviarlo a un backend, reemplaza el cuerpo de submit() por un fetch().
function submit() {
  touched.value = true
  sent.value = false
  if (!valid.value) return
  const body = [
    `${t('contact.name')}: ${form.name} ${form.last}`,
    `${t('contact.phone')}: ${form.phone}`,
    `${t('contact.email')}: ${form.email}`,
    '',
    form.message
  ].join('\n')
  window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(t('contact.subject'))}&body=${encodeURIComponent(body)}`
  sent.value = true
}

const cards = computed(() => [
  { icon: 'bi-envelope', label: t('contact.emailCard'), value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: 'bi-phone', label: t('contact.phoneCard'), value: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: 'bi-geo-alt', label: t('contact.visit'), value: t('contact.address'), href: CONTACT.map, external: true }
])
</script>

<template>
  <div class="page">
    <header class="container text-center head">
      <span v-reveal class="badge-pill"><i class="bi bi-telephone"></i> {{ t('contact.badge') }}</span>
      <h1 v-reveal="{ delay: 80 }" class="section-title mt-3">{{ t('contact.title') }}</h1>
      <p v-reveal="{ delay: 160 }" class="section-sub mx-auto mt-3 head-sub">{{ t('contact.sub') }}</p>
    </header>

    <!-- Formulario -->
    <section class="container">
      <form v-reveal="'zoom'" class="form-card" novalidate @submit.prevent="submit">
        <div class="field" :class="{ bad: touched && errors.name }">
          <label for="f-name">{{ t('contact.name') }} <i>*</i></label>
          <input id="f-name" v-model="form.name" type="text" autocomplete="given-name" />
          <small v-if="touched && errors.name">{{ errors.name }}</small>
        </div>

        <div class="field" :class="{ bad: touched && errors.last }">
          <label for="f-last">{{ t('contact.last') }} <i>*</i></label>
          <input id="f-last" v-model="form.last" type="text" autocomplete="family-name" />
          <small v-if="touched && errors.last">{{ errors.last }}</small>
        </div>

        <div class="field" :class="{ bad: touched && errors.phone }">
          <label for="f-phone">{{ t('contact.phone') }} <i>*</i></label>
          <input id="f-phone" v-model="form.phone" type="tel" inputmode="tel" autocomplete="tel" />
          <small v-if="touched && errors.phone">{{ errors.phone }}</small>
        </div>
        <p class="hint">{{ t('contact.phoneHint') }}</p>

        <div class="field" :class="{ bad: touched && errors.email }">
          <label for="f-email">{{ t('contact.email') }} <i>*</i></label>
          <input id="f-email" v-model="form.email" type="email" autocomplete="email" />
          <small v-if="touched && errors.email">{{ errors.email }}</small>
        </div>

        <div class="field" :class="{ bad: touched && errors.message }">
          <label for="f-msg">{{ t('contact.message') }} <i>*</i></label>
          <textarea id="f-msg" v-model="form.message" rows="4"></textarea>
          <small v-if="touched && errors.message">{{ errors.message }}</small>
        </div>

        <button type="submit" class="send">{{ t('contact.send') }}</button>
        <p v-if="sent" class="ok"><i class="bi bi-check-circle-fill"></i> {{ t('contact.ok') }}</p>
      </form>
    </section>

    <!-- Tarjetas de contacto -->
    <section class="container info">
      <a
        v-for="(c, i) in cards"
        :key="c.label"
        v-reveal="{ dir: 'up', delay: i * 100 }"
        :href="c.href"
        :target="c.external ? '_blank' : undefined"
        rel="noopener"
        class="info-card"
      >
        <i class="bi top" :class="c.icon"></i>
        <i class="bi bi-arrow-up-right go"></i>
        <small>{{ c.label }}</small>
        <strong>{{ c.value }}</strong>
      </a>
    </section>

    <FaqSection />
  </div>
</template>

<style scoped lang="scss">
.head { padding: 2vh 0 4vh; }
.head-sub { max-width: 46ch; }

.form-card {
  width: min(62vh, 100%);
  margin: 0 auto;
  padding: 5vh 4vh 4vh;
  border-radius: 5vh;
  background: linear-gradient(180deg, #fff, #fcfcfd);
  box-shadow: 0 0 0 0.15vh #eceff3, 0 2vh 6vh rgba(10, 42, 92, 0.08);
}

.field {
  background: #f4f4f5;
  border: 0.15vh solid #e6e7ea;
  border-radius: 0.8vh;
  padding: 1.1vh 1.6vh 0.9vh;
  margin-bottom: 1.4vh;
  transition: border-color 0.2s, background 0.2s;
  &:focus-within { border-color: var(--w-blue); background: #fff; }
  label { display: block; font-size: var(--fs-xs); text-transform: uppercase; color: #6c727b; letter-spacing: 0.02em; i { color: #e5484d; font-style: normal; } }
  input, textarea {
    width: 100%; border: 0; outline: 0; background: transparent; resize: vertical;
    font-size: var(--fs-md); padding: 0.4vh 0 0; color: var(--w-text);
  }
  small { display: block; color: #d03a3a; font-size: var(--fs-xs); margin-top: 0.4vh; }
  &.bad { border-color: #e5484d; }
}
.hint { margin: -0.6vh 0 1.6vh; font-size: var(--fs-xs); color: #1b1f24; }

.send {
  width: 100%;
  border: 0;
  border-radius: 0.6vh;
  background: #00335c;
  color: #fff;
  text-transform: uppercase;
  font-weight: 700;
  font-size: var(--fs-sm);
  padding: 1.8vh;
  margin-top: 1vh;
  transition: transform 0.2s, background 0.2s;
  &:hover { background: var(--w-blue); transform: translateY(-0.3vh); }
}
.ok { color: #1e7a1e; font-size: var(--fs-sm); text-align: center; margin: 1.6vh 0 0; }

/* ---------- Tarjetas ---------- */
.info { width: min(80vh, 100%); margin: 6vh auto 4vh; display: grid; gap: 1.4vh; }
.info-card {
  position: relative;
  display: flex; flex-direction: column; gap: 0.2vh;
  background: #f9f9f9;
  border-radius: 3vh;
  padding: 2.6vh 2.6vh 2.4vh;
  text-decoration: none; color: var(--w-text);
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s;
  .top { font-size: 2.6vh; color: #4a4f57; margin-bottom: 1.6vh; }
  .go { position: absolute; top: 2.6vh; right: 2.6vh; color: #5a606a; transition: transform 0.3s; }
  small { color: #6c727b; font-size: var(--fs-xs); }
  strong { font-weight: 500; font-size: var(--fs-sm); }
  &:hover { background: #fff; transform: translateY(-0.5vh); box-shadow: 0 1.6vh 4vh rgba(0, 0, 0, 0.08); .go { transform: translate(0.4vh, -0.4vh); } }
}
</style>
