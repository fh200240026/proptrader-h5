import { nestedRoutes } from '../index'
import { useThemeColor } from '@/composables/useThemeColor'

// 默认主题色
const DEFAULT_THEME_COLOR = '#transparent'
const { setThemeColor, isWelcomePageActive, pendingRouteThemeColor } = useThemeColor()

/**
 * 更新页面的theme-color
 * @param {string} color - 要设置的颜色值
 * @param {boolean} force - 是否强制更新，忽略欢迎页状态
 */
export function updateRouteThemeColor(color, force = false) {
  // 如果欢迎页正在显示，且不是强制更新，则只存储颜色不更新
  if (isWelcomePageActive && !force) {
    pendingRouteThemeColor.value = color

    // 监听欢迎页元素是否被移除
    if (typeof window !== 'undefined') {
      const checkWelcomePage = () => {
        const welcomeEl = document.getElementById('welcome')
        // 如果欢迎页不存在，设置主题色并停止检查
        if (!welcomeEl) {
          if (pendingRouteThemeColor.value) {
            console.log(
              'Welcome page closed, setting theme color to:',
              pendingRouteThemeColor.value
            )
            setThemeColor(pendingRouteThemeColor.value)
            pendingRouteThemeColor.value = null
          }
          return true // 检测到欢迎页已关闭
        }
        return false // 欢迎页仍在显示
      }

      // 立即检查一次
      if (!checkWelcomePage()) {
        // 如果欢迎页仍在显示，设置一个MutationObserver监听DOM变化
        const observer = new MutationObserver(() => {
          if (checkWelcomePage()) {
            observer.disconnect() // 如果欢迎页关闭，断开观察器
          }
        })

        // 开始观察body元素的子节点变化
        observer.observe(document.body, { childList: true, subtree: true })
      }
    }

    return
  }

  setThemeColor(color)
}

/**
 * 从嵌套路由配置中查找父级路由的themeColor
 * @param {string} path - 当前路由路径
 * @returns {string|undefined} theme-color值
 */
function findParentThemeColor(path) {
  const pathSegments = path.split('/').filter(Boolean)
  let currentPath = ''
  let parentThemeColor

  // 逐级构建路径并在nestedRoutes中查找
  for (const segment of pathSegments) {
    currentPath += '/' + segment

    // 在nestedRoutes中查找匹配的路由配置
    const findRoute = routes => {
      for (const route of routes) {
        if (route.path === currentPath) {
          if (route.meta?.themeColor) {
            parentThemeColor = route.meta.themeColor
          }
          return true
        }
        if (route.children) {
          if (findRoute(route.children)) {
            return true
          }
        }
      }
      return false
    }

    findRoute(nestedRoutes)
  }

  return parentThemeColor
}

/**
 * 获取路由的theme-color
 * @param {import('vue-router').RouteLocationNormalized} route - 路由对象
 * @returns {string} theme-color值，如果没有找到则返回默认值
 */
function getThemeColor(route) {
  // 先从当前路由的matched中查找
  let matched = [...route.matched]
  matched.reverse() // 从父到子的顺序

  for (const record of matched) {
    if (record?.meta?.themeColor) {
      return record.meta.themeColor
    }
  }

  // 如果在matched中没找到，尝试从nestedRoutes中查找父级的themeColor
  const parentThemeColor = findParentThemeColor(route.path)

  // 如果都没找到，返回默认颜色
  return parentThemeColor || DEFAULT_THEME_COLOR
}

/**
 * 设置theme-color的路由守卫
 * @param {import('vue-router').Router} router - Vue Router实例
 */
export function setupThemeColorGuard(router) {
  // 路由进入前
  router.beforeEach((to, from, next) => {
    const newThemeColor = getThemeColor(to)
    console.log('newThemeColor: ', newThemeColor)
    updateRouteThemeColor(newThemeColor) // 会根据欢迎页状态决定是否立即更新
    next()
  })

  // 路由解析完成后
  router.afterEach(to => {
    const finalThemeColor = getThemeColor(to)
    updateRouteThemeColor(finalThemeColor) // 会根据欢迎页状态决定是否立即更新
  })
}
