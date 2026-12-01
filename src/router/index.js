import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import IngenieriaView from '../views/IngenieriaView.vue'
import ConfianzaView from '../views/ConfianzaView.vue'
import CatalogoView from '../views/CatalogoView.vue'
import ContactoView from '../views/ContactoView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/ingenieria', name: 'ingenieria', component: IngenieriaView },
  { path: '/confianza', name: 'confianza', component: ConfianzaView },
  { path: '/catalogo', name: 'catalogo', component: CatalogoView },
  { path: '/contacto', name: 'contacto', component: ContactoView },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})
