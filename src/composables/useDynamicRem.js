import { onMounted, onUnmounted } from 'vue'
import { _isPCDevice } from '@/utils'

/**
 * 动态REM缩放 - PC端大于1920px等比缩放，移动端统一使用100px
 * 基于1920px设计稿，font-size基准100px，确保PC和移动端rem单位一致
 */
export function useDynamicRem() {
  // 配置参数
  const BASE_WIDTH = 1920 // 设计稿基准宽度
  const BASE_WIDTH_MOBILE = 375 // 设计稿基准宽度
  const MAX_SCALE_WIDTH = 4096 // 最大缩放宽度,超过4096px后不进行等比缩放
  const BASE_FONT_SIZE = 100 // 基准字体大小

  /**
   * 更新字体大小
   */
  const updateFontSize = () => {
    const screenWidth = window.innerWidth
    const isPC = _isPCDevice()

    if (isPC) {
      // PC端：大于1920px时等比缩放，小于等于1920px时使用CSS媒体查询
      if (screenWidth > BASE_WIDTH && screenWidth < MAX_SCALE_WIDTH) {
        const fontSize = (screenWidth / BASE_WIDTH) * BASE_FONT_SIZE
        document.documentElement.style.fontSize = `${fontSize}px`
      } else {
        // 小于等于1920px时，移除动态设置，让reset.scss媒体查询接管
        document.documentElement.style.fontSize = ''
      }
    } else {
      // 移动端：375px及以上使用100px，375px以下等比缩放
      if (screenWidth >= BASE_WIDTH_MOBILE) {
        document.documentElement.style.fontSize = '100px'
      } else {
        // 375px以下等比缩放：基准375px对应100px
        const fontSize = (screenWidth / BASE_WIDTH_MOBILE) * BASE_FONT_SIZE
        document.documentElement.style.fontSize = `${fontSize}px`
      }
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
    const isPC = _isPCDevice()

    if (isPC) {
      // PC端：大于1920px时等比缩放，小于等于1920px时使用CSS媒体查询
      if (screenWidth > BASE_WIDTH) {
        const fontSize = (screenWidth / BASE_WIDTH) * BASE_FONT_SIZE
        document.documentElement.style.fontSize = `${fontSize}px`
      } else {
        document.documentElement.style.fontSize = ''
      }
    } else {
      // 移动端：375px及以上使用100px，375px以下等比缩放
      if (screenWidth >= 375) {
        document.documentElement.style.fontSize = '100px'
      } else {
        // 375px以下等比缩放：基准375px对应100px
        const fontSize = (screenWidth / 375) * BASE_FONT_SIZE
        document.documentElement.style.fontSize = `${fontSize}px`
      }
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
