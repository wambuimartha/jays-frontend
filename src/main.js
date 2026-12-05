import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createHead } from '@unhead/vue/client'

import App from './App.vue'
import router from './router'

import vuetify from './plugins/vuetify'
import { revealDirective } from './directives/reveal'
import './assets/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(createHead())
app.use(router)
app.use(vuetify)
app.directive('reveal', revealDirective)

app.mount('#app')
