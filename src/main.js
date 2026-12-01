import { createApp } from 'vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap'
import './styles/main.scss'
import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'

createApp(App).use(router).directive('reveal', reveal).mount('#app')
