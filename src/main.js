import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { setupVant } from './plugins/vant'
import { registerSW } from 'virtual:pwa-register'

import './styles/index.scss'

// 注册 Service Worker
const updateSW = registerSW({
  onNeedRefresh() {
    // 当有新内容时，显示通知
    console.log('New content available, please refresh.')
  },
  onOfflineReady() {
    // 当离线功能准备就绪时
    console.log('App ready to work offline')
  }
})

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)

// 设置路由
app.use(router)

// 设置 Vant
setupVant(app)

app.mount('#app')
