// v-reveal: anima el elemento cuando entra al viewport.
// Uso: <div v-reveal> · <div v-reveal="'left'"> · <div v-reveal="{ dir: 'up', delay: 200 }">
export default {
  mounted(el, binding) {
    const val = binding.value
    const dir = typeof val === 'string' ? val : val?.dir || 'up'
    const delay = typeof val === 'object' ? val?.delay || 0 : 0

    el.classList.add('reveal', `reveal-${dir}`)
    el.style.transitionDelay = `${delay}ms`

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          io.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    el._revealIO = io
  },
  unmounted(el) {
    el._revealIO?.disconnect()
  }
}
