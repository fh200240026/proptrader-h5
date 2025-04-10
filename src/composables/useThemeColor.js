import { ref } from 'vue'

// 默认主题色
const DEFAULT_THEME_COLOR = '#transparent'

// 存储上一个颜色值
const previousColor = ref(DEFAULT_THEME_COLOR)

// 是否在欢迎页显示过程中
export const isWelcomePageActive = ref(false)

// 存储路由期望的主题色，用于欢迎页结束后恢复
export const pendingRouteThemeColor = ref(null)

/**
 * 获取当前页面的theme-color
 * @returns {string} 当前的主题色
 */
export function getCurrentThemeColor() {
  const meta = document.querySelector('meta[name="theme-color"]')
  return meta ? meta.getAttribute('content') : DEFAULT_THEME_COLOR
}

/**
 * 更新页面的theme-color
 * @param {string} color - 要设置的颜色值
 */
export function updateThemeColor(color) {
  let meta = document.querySelector('meta[name="theme-color"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'theme-color'
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', color)
}

/**
 * 使用主题颜色的Hook
 * @returns {Object} 包含currentColor和setColor方法的对象
 */
export function useThemeColor() {
  // 初始化时读取当前主题色
  const currentColor = ref(getCurrentThemeColor())

  /**
   * 设置主题颜色
   * @param {string} color - 要设置的颜色值
   * @param {boolean} savePrevious - 是否保存之前的颜色值
   */
  const setThemeColor = (color, savePrevious = false) => {
    if (color) {
      if (savePrevious) {
        // 保存前读取最新的主题色
        previousColor.value = getCurrentThemeColor()
      }
      currentColor.value = color
      updateThemeColor(color)
    }
  }

  /**
   * 恢复到上一个主题颜色
   */
  const restorePreviousThemeColor = () => {
    // 如果有待处理的路由主题色，优先使用它
    if (pendingRouteThemeColor.value) {
      currentColor.value = pendingRouteThemeColor.value
      console.log('currentColor.value: ', currentColor.value)
      updateThemeColor(pendingRouteThemeColor.value)
      pendingRouteThemeColor.value = null
    } else {
      currentColor.value = previousColor.value
      updateThemeColor(previousColor.value)
    }
  }

  /**
   * 设置欢迎页状态
   * @param {boolean} active - 是否激活
   */
  const setWelcomePageActive = active => {
    isWelcomePageActive.value = active
  }

  return {
    currentColor,
    setThemeColor,
    restorePreviousThemeColor,
    setWelcomePageActive,
    isWelcomePageActive,
    pendingRouteThemeColor
  }
}
