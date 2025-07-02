/**
 * 选项组事件委托指令
 * 使用方式：v-option-group="{ value: modelValue, onChange: handleChange, showSelectedIcon: true }"
 * 子元素需要有 data-option 属性来标识选项值
 * 当 showSelectedIcon 为 true 时，会在选中的选项右上角显示打钩图标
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
const createEventHandlers = (onChange, touchManager) => {
  let lastTriggerTime = 0
  const DEBOUNCE_DELAY = 100 // 防抖延迟时间(ms)

  const safeOnChange = value => {
    const now = Date.now()
    if (now - lastTriggerTime < DEBOUNCE_DELAY) {
      return // 防止重复调用
    }
    lastTriggerTime = now
    onChange(value)
  }

  return {
    mousedown: event => {
      if (event.button === 2) return // 忽略右键点击

      const target = event.target.closest('[data-option]')
      if (target?.dataset.option) {
        // 只有在非触摸设备上才响应 mousedown
        if (!('ontouchstart' in window)) {
          safeOnChange(target.dataset.option)
        }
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
        safeOnChange(target.dataset.option)
      }
      touchManager.reset()
    }
  }
}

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

/**
 * 更新选中图标
 */
function updateSelectedIcons(el, binding) {
  // 如果没有showSelectedIcon选项或为false，则不处理
  if (!binding.value?.showSelectedIcon) return

  const currentValue = binding.value.value

  // 清除旧的选中图标
  el.querySelectorAll('.v-option-selected-icon').forEach(icon => {
    icon.parentElement.removeChild(icon)
  })

  // 为当前选中项添加图标
  if (currentValue !== undefined && currentValue !== null) {
    const options = el.querySelectorAll('[data-option]')
    options.forEach(option => {
      const isSelected = option.dataset.option === String(currentValue)
      option.dataset.selected = isSelected ? 'true' : 'false'

      if (isSelected) {
        // 创建并添加选中图标
        const iconWrapper = document.createElement('div')
        iconWrapper.className = 'v-option-selected-icon'

        const iconElement = document.createElement('div')
        iconElement.className = 'selected-icon-inner'

        iconWrapper.appendChild(iconElement)
        option.appendChild(iconWrapper)

        // 确保选项使用相对定位
        if (getComputedStyle(option).position === 'static') {
          option.style.position = 'relative'
        }
      }
    })
  }
}

export const vOptionGroup = {
  mounted(el, binding) {
    if (el.classList.contains('challenge-types')) {
      el.dataset.vOptionGroup2 = ''
    } else {
      el.dataset.vOptionGroup = ''
    }
    initializeHandlers(el, binding)
    updateSelectedIcons(el, binding)
  },

  updated(el, binding) {
    // 如果onChange回调发生变化，重新初始化事件处理器
    if (binding.value?.onChange !== binding.oldValue?.onChange) {
      initializeHandlers(el, binding)
    }

    // 当选中值变化或showSelectedIcon选项变化时，更新选中图标
    if (
      binding.value?.value !== binding.oldValue?.value ||
      binding.value?.showSelectedIcon !== binding.oldValue?.showSelectedIcon
    ) {
      updateSelectedIcons(el, binding)
    }
  },

  beforeUnmount(el) {
    removeHandlers(el)
    delete el.dataset.vOptionGroup
  }
}
