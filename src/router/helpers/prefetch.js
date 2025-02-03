import { ROUTES } from '@/constants/routes'

// 预加载配置
export const prefetchMap = {
  // 从首页可能跳转到的路由
  [ROUTES.HOME]: [
    ROUTES.ADD_CHALLENGE,
    ROUTES.CHALLENGE_RULES,
    ROUTES.LEADERBOARD,
    ROUTES.PROMOTIONS,
    ROUTES.HOME_STEP,
    ROUTES.HOME_TRADING_CONDITION
  ],
  // 从添加挑战可能跳转到的路由
  [ROUTES.ADD_CHALLENGE]: [ROUTES.PAY_ORDER]
  // 其他路由预加载配置...
}

/**
 * 预加载处理函数
 * @param {Array<string>} routeNames - 需要预加载的路由名称列表
 * @param {Array} routes - 扁平化后的路由配置
 */
export function prefetchComponents(routeNames, routes) {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => {
      routeNames.forEach(routeName => {
        const route = routes.find(r => r.name === routeName)
        if (route?.component) {
          // 触发组件预加载
          route.component()
        }
      })
    })
  } else {
    // 降级处理
    setTimeout(() => {
      routeNames.forEach(routeName => {
        const route = routes.find(r => r.name === routeName)
        if (route?.component) {
          route.component()
        }
      })
    }, 1000)
  }
}

/**
 * 设置路由预加载守卫
 * @param {import('vue-router').Router} router - Vue Router 实例
 * @param {Array} routes - 扁平化后的路由配置
 */
export function setupPrefetchGuard(router, routes) {
  router.beforeEach((to, from, next) => {
    // 获取当前路由需要预加载的组件
    const routesToPrefetch = prefetchMap[to.name]
    if (routesToPrefetch) {
      prefetchComponents(routesToPrefetch, routes)
    }

    next()
  })
}
