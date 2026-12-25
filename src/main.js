import { createApp, createSSRApp } from 'vue'
import App from './App.vue'

const initialLocale = window.location.pathname.includes('/en') ? 'en' : 'pt'
const app = import.meta.env.PROD
  ? createSSRApp(App, { initialLocale })
  : createApp(App, { initialLocale })
app.mount('#app')
