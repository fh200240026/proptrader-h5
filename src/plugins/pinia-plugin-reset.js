// 存储所有store的引用
const stores = new Set()
// 存储每个store的原始空状态
const initialStates = new Map()

/**
 * 创建 Pinia 重置插件
 * @returns {Function} Pinia 插件函数
 */
export function createResetPlugin() {
  return ({ store }) => {
    // 记录真正的初始空状态（而不是可能已经从localStorage加载的状态）
    const storeId = store.$id

    // 使用空对象作为初始状态
    // 针对 setup 语法的 store（如 userInfo 是 ref 类型）
    if (store.$state && typeof store.$state === 'object') {
      const emptyState = {}

      // 为每个状态属性创建空值
      for (const key in store.$state) {
        if (typeof store.$state[key] === 'object' && store.$state[key] !== null) {
          emptyState[key] = Array.isArray(store.$state[key]) ? [] : {}
        } else {
          // 原始类型保持不变
          emptyState[key] = store.$state[key]
        }
      }

      initialStates.set(storeId, emptyState)
    }

    // 将store添加到集合中
    stores.add(store)

    // 定义 reset 方法
    store.$reset = () => {
      console.log('Reset store:', store.$id)

      const emptyState = initialStates.get(store.$id) || {}

      // 对于 setup 语法的 store，需要直接设置各个 ref 的 value
      for (const key in store.$state) {
        if (store[key] && typeof store[key] === 'object' && 'value' in store[key]) {
          // 处理 ref 对象
          store[key].value = emptyState[key] || {}
        } else {
          // 处理普通属性
          store[key] = emptyState[key]
        }
      }

      // 清除该store的持久化存储
      try {
        // 清除可能的本地存储格式
        localStorage.removeItem(store.$id)
      } catch (e) {
        console.error(`Failed to clear persistent storage for ${store.$id}:`, e)
      }
    }
  }
}

/**
 * 清除所有pinia相关的存储
 * @private
 */
function clearAllPiniaStorage() {
  try {
    console.log('Clearing all Pinia storage...')

    // 获取所有localStorage的键
    const keys = Object.keys(localStorage)

    // 清除所有可能的pinia相关项
    keys.forEach(key => {
      // 清除所有pinia-开头的键
      if (key.startsWith('pinia-')) {
        localStorage.removeItem(key)
        console.log(`Deleted storage item: ${key}`)
      }

      // 清除与store ID匹配的键
      stores.forEach(store => {
        if (key === store.$id) {
          localStorage.removeItem(key)
          console.log(`Deleted storage item: ${key}`)
        }
      })

      // 尝试解析键，查看是否包含pinia相关内容
      try {
        if (key.includes('pinia') || key.includes('store')) {
          localStorage.removeItem(key)
          console.log(`Deleted possible pinia related item: ${key}`)
        }
      } catch (e) {
        // 忽略解析错误
      }
    })
  } catch (e) {
    console.error('Failed to clear all Pinia storage:', e)
  }
}

/**
 * 重置所有store的状态
 */
export function resetAllStores() {
  console.log('Resetting all stores, total:', stores.size)

  // 首先清除所有持久化存储
  clearAllPiniaStorage()

  // 然后重置每个store的状态
  stores.forEach(store => {
    store.$reset()
  })
}
