/**
 * 选项组事件委托指令
 * 使用方式：v-option-group="{ value: modelValue, onChange: handleChange }"
 * 子元素需要有 data-option 属性来标识选项值
 */

// 常量配置
const TOUCH_CONFIG = {
  SCROLL_THRESHOLD: 5, // 滚动判定阈值(px)
  PASSIVE_OPTIONS: { passive: true } // 事件监听配置
}

/**
 * 创建触摸状态管理器
 */
const createTouchManager = () => {
  const state = {
    startTarget: null,
    startY: null,
    isScrolling: false
  }

  const reset = () => {
    state.startTarget = null
    state.startY = null
    state.isScrolling = false
  }

  const handleTouchStart = event => {
    const target = event.target.closest('[data-option]')
    if (target) {
      state.startTarget = target
      state.startY = event.touches[0].clientY
    }
  }

  const checkScroll = currentY => {
    if (!state.startY) return false

    const deltaY = currentY - state.startY
    state.isScrolling = Math.abs(deltaY) > TOUCH_CONFIG.SCROLL_THRESHOLD
    return state.isScrolling
  }

  const shouldTriggerChange = target => {
    return !state.isScrolling && target && target === state.startTarget
  }

  return {
    handleTouchStart,
    checkScroll,
    shouldTriggerChange,
    reset
  }
}

/**
 * 创建事件处理器
 */
const createEventHandlers = (onChange, touchManager) => ({
  mousedown: event => {
    if (event.button === 2) return // 忽略右键点击

    const target = event.target.closest('[data-option]')
    if (target?.dataset.option) {
      onChange(target.dataset.option)
    }
  },

  touchstart: event => {
    touchManager.handleTouchStart(event)
  },

  touchmove: event => {
    if (touchManager.checkScroll(event.touches[0].clientY)) {
      event.stopPropagation = () => {} // 允许滚动冒泡
    }
  },

  touchend: event => {
    const target = event.target.closest('[data-option]')
    if (touchManager.shouldTriggerChange(target)) {
      onChange(target.dataset.option)
    }
    touchManager.reset()
  }
})

/**
 * 初始化事件处理器
 */
function initializeHandlers(el, binding) {
  if (!binding.value?.onChange) {
    console.warn('vOptionGroup 指令需要提供 onChange 回调函数')
    return
  }

  if (el._optionGroupHandlers) {
    removeHandlers(el)
  }

  const touchManager = createTouchManager()
  const handlers = createEventHandlers(binding.value.onChange, touchManager)

  // 注册事件监听
  Object.entries(handlers).forEach(([event, handler]) => {
    const options = event.startsWith('touch') ? TOUCH_CONFIG.PASSIVE_OPTIONS : undefined
    el.addEventListener(event, handler, options)
  })

  // 存储处理函数引用
  el._optionGroupHandlers = handlers
}

/**
 * 移除事件处理器
 */
function removeHandlers(el) {
  if (!el._optionGroupHandlers) return

  Object.entries(el._optionGroupHandlers).forEach(([event, handler]) => {
    const options = event.startsWith('touch') ? TOUCH_CONFIG.PASSIVE_OPTIONS : undefined
    el.removeEventListener(event, handler, options)
  })

  delete el._optionGroupHandlers
}

export const vOptionGroup = {
  mounted(el, binding) {
    el.dataset.vOptionGroup = ''
    initializeHandlers(el, binding)
  },

  updated(el, binding) {
    if (binding.value?.value !== binding.oldValue?.value) {
      initializeHandlers(el, binding)
    }
  },

  beforeUnmount(el) {
    removeHandlers(el)
    delete el.dataset.vOptionGroup
  }
}
