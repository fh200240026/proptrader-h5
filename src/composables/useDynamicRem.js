import { onMounted, onUnmounted } from 'vue'

/**
 * 动态REM缩放 - 只自动处理大于1920px的屏幕,1920px以下使用css媒体查询
 * 基于1920px设计稿，font-size基准100px
 */
export function useDynamicRem() {
  // 配置参数
  const BASE_WIDTH = 1920 // 设计稿基准宽度
  const MAX_SCALE_WIDTH = 4096 // 最大缩放宽度,超过4096px后不进行等比缩放
  const BASE_FONT_SIZE = 100 // 基准字体大小

  /**
   * 更新字体大小
   */
  const updateFontSize = () => {
    const screenWidth = window.innerWidth

    // 只处理大于1920px的情况
    if (screenWidth > BASE_WIDTH && screenWidth < MAX_SCALE_WIDTH) {
      // 计算等比例字体大小
      const fontSize = (screenWidth / BASE_WIDTH) * BASE_FONT_SIZE
      document.documentElement.style.fontSize = `${fontSize}px`
    } else {
      // 小于等于1920px时，移除动态设置，让CSS媒体查询接管
      document.documentElement.style.fontSize = ''
    }
  }

  // 防抖处理
  let resizeTimer = null
  const handleResize = () => {
    if (resizeTimer) {
      clearTimeout(resizeTimer)
    }
    resizeTimer = setTimeout(updateFontSize, 100)
  }

  onMounted(() => {
    // 初始化设置
    updateFontSize()

    // 监听窗口大小变化
    window.addEventListener('resize', handleResize)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    if (resizeTimer) {
      clearTimeout(resizeTimer)
    }
  })

  return {
    updateFontSize
  }
}

/**
 * 简化版本，直接初始化
 */
export function initDynamicRem() {
  const BASE_WIDTH = 1920
  const BASE_FONT_SIZE = 100

  const updateFontSize = () => {
    const screenWidth = window.innerWidth

    if (screenWidth > BASE_WIDTH) {
      const fontSize = (screenWidth / BASE_WIDTH) * BASE_FONT_SIZE
      document.documentElement.style.fontSize = `${fontSize}px`
    } else {
      document.documentElement.style.fontSize = ''
    }
  }

  updateFontSize()

  // 监听窗口大小变化
  let resizeTimer = null
  const handleResize = () => {
    if (resizeTimer) {
      clearTimeout(resizeTimer)
    }
    resizeTimer = setTimeout(updateFontSize, 100)
  }

  window.addEventListener('resize', handleResize)

  return updateFontSize
}
