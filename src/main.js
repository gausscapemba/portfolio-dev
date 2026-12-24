import { createApp, createSSRApp } from 'vue'
import App from './App.vue'

const app = import.meta.env.PROD ? createSSRApp(App) : createApp(App)
app.mount('#app')
