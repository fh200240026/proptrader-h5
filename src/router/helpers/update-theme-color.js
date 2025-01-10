import { nestedRoutes } from '../index'

// 默认主题色
const DEFAULT_THEME_COLOR = '#transparent'

/**
 * 更新页面的theme-color
 * @param {string} color - 要设置的颜色值
 */
export function updateThemeColor(color) {
  // 获取已有的meta标签
  let meta = document.querySelector('meta[name="theme-color"]')

  // 如果没有找到meta标签，就创建一个
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'theme-color'
    document.head.appendChild(meta)
  }

  // 更新颜色值
  meta.setAttribute('content', color)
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
    updateThemeColor(newThemeColor) // 始终更新，因为现在总是有颜色值
    next()
  })

  // 路由解析完成后
  router.afterEach(to => {
    const finalThemeColor = getThemeColor(to)
    updateThemeColor(finalThemeColor) // 始终更新，因为现在总是有颜色值
  })
}
