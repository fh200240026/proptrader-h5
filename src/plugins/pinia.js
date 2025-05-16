import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { createResetPlugin } from './pinia-plugin-reset'

export function setupPinia(app) {
  const pinia = createPinia()
  // 先使用自定义的重置插件，再使用持久化插件
  pinia.use(createResetPlugin())
  pinia.use(piniaPluginPersistedstate)
  app.use(pinia)
}
