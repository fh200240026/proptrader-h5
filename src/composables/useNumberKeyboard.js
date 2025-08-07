import { ref } from 'vue'

// 默认配置
const DEFAULT_CONFIG = {
  keyboardHeight: 222, // 数字键盘高度
  extraPadding: 100, // 额外的上移距离
  forceUp: false // 是否强制上移（默认关闭）
}

/**
 * 数字键盘组合式函数
 * @param {Object} config - 配置项
 * @param {number} config.keyboardHeight - 键盘高度
 * @param {number} config.extraPadding - 额外的上移距离
 * @param {boolean} config.forceUp - 是否强制上移
 */
export function useNumberKeyboard(config = {}) {
  // 合并配置
  const finalConfig = {
    ...DEFAULT_CONFIG,
    ...config
  }

  const numKeyboardActive = ref(false)
  const activeTranslateY = ref(0)

  // 处理输入框点击
  const handleInputClick = event => {
    console.log('event: ', event)
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()
    const windowHeight = window.innerHeight
    const bottomDistance = windowHeight - rect.bottom

    // 如果强制上移或点击位置距离底部的距离小于键盘高度，需要上移
    if (finalConfig.forceUp || bottomDistance < finalConfig.keyboardHeight) {
      // 确保计算结果为正值
      const calculatedDistance =
        finalConfig.keyboardHeight - bottomDistance + finalConfig.extraPadding
      activeTranslateY.value = Math.max(0, calculatedDistance)
      console.log('Number keyboard - Calculated distance:', {
        keyboardHeight: finalConfig.keyboardHeight,
        bottomDistance,
        extraPadding: finalConfig.extraPadding,
        calculatedDistance,
        total: activeTranslateY.value
      })
    } else {
      activeTranslateY.value = 0
    }

    numKeyboardActive.value = true
    console.log('activeTranslateY: ', activeTranslateY)
  }

  // 重置状态
  const reset = () => {
    numKeyboardActive.value = false
    activeTranslateY.value = 0
  }

  return {
    numKeyboardActive,
    activeTranslateY,
    handleInputClick,
    reset
  }
}
