/**
 * 扁平化路由函数
 * @param {Array} routes - 原始路由配置
 * @param {string} parentPath - 父路由路径
 * @param {Array} result - 结果数组
 * @returns {Array} 扁平化后的路由配置
 */
export function flattenRoutes(routes, parentPath = '', result = []) {
  routes.forEach(route => {
    // 构建完整路径
    const fullPath = parentPath ? `${parentPath}/${route.path}`.replace(/\/+/g, '/') : route.path

    // 创建当前路由的扁平化版本
    const flatRoute = {
      ...route,
      path: fullPath
    }

    // 删除 children 属性
    if (flatRoute.children && !route.noFlatten) {
      delete flatRoute.children
    }

    // 添加到结果数组
    result.push(flatRoute)

    // 递归处理子路由
    if (route.children && !route.noFlatten) {
      flattenRoutes(route.children, fullPath, result)
    }
  })

  return result
}
