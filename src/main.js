import { createApp } from 'vue'
import AppWrapper from './AppWrapper.vue'
import App from './App.vue'
import './plugins/app'
import './plugins/faq'
import { setupPinia } from './plugins/pinia'
import { setupVant } from './plugins/vant'
import { setupDirectives } from './plugins/directives'
import { setupPWA } from './plugins/pwa'
import { setupI18n } from './plugins/i18n'
import { setupRouter } from './router'
import './plugins/startPage'

// 引入 normalize.css
import 'normalize.css'

import './styles/index.scss'

// 设置路由守卫（在使用路由之前）

// const app = createApp(AppWrapper)
const app = createApp(App)

// 注册i18n
setupI18n(app)

// 注册路由
setupRouter(app)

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
