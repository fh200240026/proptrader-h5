import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './plugins/app'
import './plugins/faq'
import { setupPinia } from './plugins/pinia'
import { setupVant } from './plugins/vant'
import { setupDirectives } from './plugins/directives'
import { setupPWA } from './plugins/pwa'

// 引入 normalize.css
import 'normalize.css'

import './styles/index.scss'

// 设置路由守卫（在使用路由之前）

const app = createApp(App)

// 注册路由
app.use(router)

// 注册 Pinia
setupPinia(app)

// 注册 Vant
setupVant(app)

// 注册全局指令
setupDirectives(app)

// 注册 PWA
setupPWA()

// 挂载应用
app.mount('#app')
