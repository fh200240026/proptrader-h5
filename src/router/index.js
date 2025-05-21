import { createRouter, createWebHashHistory } from 'vue-router'
import Cookies from 'js-cookie'
import { ROUTES } from '@/constants/routes'
import { flattenRoutes } from './helpers/flatten-routes'
import { setupNetworkListener } from './helpers/network-listener'
import { setupRouterGuards } from './setup-router-guards'
import { detectDeviceType } from '@/composables/useDeviceType'

// 导入PC端和移动端路由配置
import { pcNestedRoutes } from './pc-routes'
import { mobileNestedRoutes } from './mobile-routes'

// 根据设备类型选择路由配置
const isPC = detectDeviceType()
export const nestedRoutes = isPC ? pcNestedRoutes : mobileNestedRoutes

// 使用扁平化后的路由配置
const routes = flattenRoutes(nestedRoutes)

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// 设置路由守卫
setupRouterGuards(router)

// 添加全局前置守卫，记录路由来源
router.beforeEach((to, from, next) => {
  // 如果是从登录页跳转到其他页面，记录来源
  if (from.name === ROUTES.LOGIN) {
    to.meta.fromRoute = ROUTES.LOGIN
  }
  next()
})

// 设置网络状态监听
setupNetworkListener(router)

export function setupRouter(app) {
  app.use(router)
}

export default router
