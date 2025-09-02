import { createApp } from 'vue'
import AppWrapper from './AppWrapper.vue'
import App from './App.vue'
import './plugins/app'
import './plugins/faq'
import './plugins/pixel-tiktok'
import './plugins/pixel-kwai'
import { setupPinia } from './plugins/pinia'
import { setupVant } from './plugins/vant'
import { setupElementPlus } from './plugins/element-plus'
import { setupStyles } from './plugins/styles'
import { setupDirectives } from './plugins/directives'
import { setupPWA } from './plugins/pwa'
import { setupI18n } from './plugins/i18n'
import { setupRouter } from './router'
import './plugins/startPage'
import './plugins/fontIcon'
// 引入@vant/touch-emulator, 用于移动端模拟触摸事件, 解决vant4 clearable不生效的问题
import('@vant/touch-emulator')

// 异步初始化应用
async function initApp() {
  // const app = createApp(AppWrapper)
  const app = createApp(App)

  // 注册i18n
  setupI18n(app)

  // 注册路由
  setupRouter(app)

  // 注册 Pinia
  setupPinia(app)

  // 注册 Vant (先加载Vant样式)
  setupVant(app)

  // 注册 Element Plus
  setupElementPlus(app)

  // 设置应用样式 (根据设备类型自动选择)
  await setupStyles()

  // 注册全局指令
  setupDirectives(app)

  // 注册 PWA
  setupPWA()

  // 挂载应用
  app.mount('#app')
}

// 启动应用
initApp()
