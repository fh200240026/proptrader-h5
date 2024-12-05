import { ref } from 'vue'

// 全局单例状态
const keepAliveViews = ref([])
// 记录原始需要keep-alive的组件
const originalKeepAliveComponents = new Set()
let initialized = false

// 初始化keep-alive视图列表
function initializeKeepAlive(routes) {
  if (initialized) return

  // 遍历路由配置，找出所有需要缓存的组件
  const findKeepAliveComponents = routes => {
    routes.forEach(route => {
      if (route.meta?.keepAlive && route.name) {
        addToKeepAlive(route.name)
        // 记录到原始列表中
        originalKeepAliveComponents.add(route.name)
      }
      if (route.children) {
        findKeepAliveComponents(route.children)
      }
    })
  }

  findKeepAliveComponents(routes)
  initialized = true
  console.log('初始化keep-alive列表:', keepAliveViews.value)
  console.log('原始keep-alive组件:', Array.from(originalKeepAliveComponents))
}

// 添加组件到缓存列表
function addToKeepAlive(componentName) {
  if (!keepAliveViews.value.includes(componentName)) {
    keepAliveViews.value.push(componentName)
    console.log(`添加组件 ${componentName} 到缓存列表`)
  }
}

// 从缓存列表中移除组件
function removeFromKeepAlive(componentName) {
  console.log('移除前的缓存列表:', [...keepAliveViews.value])
  const index = keepAliveViews.value.indexOf(componentName)
  if (index > -1) {
    keepAliveViews.value.splice(index, 1)
    console.log(`已移除组件 ${componentName}`)
  }
  console.log('移除后的缓存列表:', [...keepAliveViews.value])
}

// 检查组件是否应该被缓存
function shouldKeepAlive(componentName) {
  return originalKeepAliveComponents.has(componentName)
}

// 恢复组件的keep-alive状态
function restoreKeepAlive(componentName) {
  if (shouldKeepAlive(componentName) && !keepAliveViews.value.includes(componentName)) {
    console.log(`恢复组件 ${componentName} 的keep-alive状态`)
    addToKeepAlive(componentName)
  }
}

// 导出全局单例
export const keepAliveViewsManager = {
  views: keepAliveViews,
  initialize: initializeKeepAlive,
  add: addToKeepAlive,
  remove: removeFromKeepAlive,
  restore: restoreKeepAlive,
  shouldKeepAlive
}

// 为了向后兼容，保留原有的组合式函数
export function useKeepAliveViews() {
  return {
    keepAliveViews,
    removeFromKeepAlive,
    addToKeepAlive,
    initializeKeepAlive,
    restoreKeepAlive,
    shouldKeepAlive
  }
}
