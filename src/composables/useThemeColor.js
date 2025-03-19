import { ref } from 'vue'

// 默认主题色
const DEFAULT_THEME_COLOR = '#transparent'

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
  const currentColor = ref(DEFAULT_THEME_COLOR)

  /**
   * 设置主题颜色
   * @param {string} color - 要设置的颜色值
   */
  const setThemeColor = color => {
    if (color) {
      currentColor.value = color
      updateThemeColor(color)
    }
  }

  return {
    currentColor,
    setThemeColor
  }
}
