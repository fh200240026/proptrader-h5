import { nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'

/**
 * 锚点滚动组合式函数
 * 提供滚动到指定锚点的功能，支持路由跳转时的自动滚动
 */
export function useAnchorScroll() {
  const route = useRoute()
  const router = useRouter()

  /**
   * 滚动到指定元素
   * @param {string} elementId - 目标元素的 ID
   * @param {Object} options - 滚动选项
   * @param {string} options.behavior - 滚动行为，'smooth' | 'instant' | 'auto'
   * @param {string} options.block - 垂直对齐方式，'start' | 'center' | 'end' | 'nearest'
   * @param {string} options.inline - 水平对齐方式，'start' | 'center' | 'end' | 'nearest'
   * @param {number} options.delay - 延迟时间（毫秒）
   */
  const scrollToElement = (elementId, options = {}) => {
    const { behavior = 'smooth', block = 'start', inline = 'nearest', delay = 0 } = options

    const performScroll = () => {
      nextTick(() => {
        const element = document.getElementById(elementId)
        if (element) {
          element.scrollIntoView({
            behavior,
            block,
            inline
          })
        } else {
          console.warn(`Element with id "${elementId}" not found`)
        }
      })
    }

    if (delay > 0) {
      setTimeout(performScroll, delay)
    } else {
      performScroll()
    }
  }

  /**
   * 导航到指定路由并滚动到锚点
   * @param {Object} routeConfig - 路由配置
   * @param {string} routeConfig.name - 路由名称
   * @param {Object} routeConfig.params - 路由参数
   * @param {Object} routeConfig.query - 查询参数
   * @param {string} anchorId - 锚点元素 ID
   * @param {Object} scrollOptions - 滚动选项
   */
  const navigateAndScroll = async (routeConfig, anchorId, scrollOptions = {}) => {
    const { name, params = {}, query = {} } = routeConfig

    // 添加滚动标识到查询参数
    const newQuery = {
      ...query,
      scrollTo: anchorId
    }

    await router.push({
      name,
      params,
      query: newQuery
    })
  }

  /**
   * 检查当前路由是否包含滚动参数，如果有则自动滚动
   * @param {Object} options - 滚动选项
   */
  const handleRouteScroll = (options = {}) => {
    const { delay = 500, ...scrollOptions } = options

    if (route.query.scrollTo) {
      scrollToElement(route.query.scrollTo, {
        ...scrollOptions,
        delay
      })
    }
  }

  /**
   * 滚动到页面顶部
   * @param {Object} options - 滚动选项
   */
  const scrollToTop = (options = {}) => {
    const { behavior = 'smooth', delay = 0 } = options

    const performScroll = () => {
      window.scrollTo({
        top: 0,
        behavior
      })
    }

    if (delay > 0) {
      setTimeout(performScroll, delay)
    } else {
      performScroll()
    }
  }

  /**
   * 滚动到页面底部
   * @param {Object} options - 滚动选项
   */
  const scrollToBottom = (options = {}) => {
    const { behavior = 'smooth', delay = 0 } = options

    const performScroll = () => {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior
      })
    }

    if (delay > 0) {
      setTimeout(performScroll, delay)
    } else {
      performScroll()
    }
  }

  return {
    // 核心功能
    scrollToElement,
    navigateAndScroll,
    handleRouteScroll,

    // 便捷方法
    scrollToTop,
    scrollToBottom,

    // 当前路由信息
    route,
    router
  }
}
