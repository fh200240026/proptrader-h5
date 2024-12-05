/**
 * 选项组事件委托指令
 * 使用方式：v-option-group="{ value: modelValue, onChange: handleChange }"
 * 子元素需要有 data-option 属性来标识选项值
 */
export const vOptionGroup = {
  mounted(el, binding) {
    el.dataset.vOptionGroup = ''
    initializeHandlers(el, binding)
  },

  updated(el, binding) {
    // 如果值发生变化，重新初始化处理器
    if (binding.value?.value !== binding.oldValue?.value) {
      initializeHandlers(el, binding)
    }
  },

  beforeUnmount(el) {
    removeHandlers(el)
    delete el.dataset.vOptionGroup
  }
}

/**
 * 初始化事件处理器
 * @param {HTMLElement} el - 指令绑定的元素
 * @param {Object} binding - 指令绑定的值
 */
function initializeHandlers(el, binding) {
  if (!binding.value?.onChange) {
    console.warn('vOptionGroup 指令需要提供 onChange 回调函数')
    return
  }

  // 如果已经初始化过，先移除旧的处理器
  if (el._optionGroupHandlers) {
    removeHandlers(el)
  }

  // 触摸开始时的元素
  let touchStartTarget = null

  // 处理触摸开始事件
  const handleTouchStart = event => {
    event.preventDefault()
    touchStartTarget = event.target.closest('[data-option]')
  }

  // 处理触摸结束事件
  const handleTouchEnd = event => {
    event.preventDefault()
    if (!touchStartTarget) return

    const target = event.target.closest('[data-option]')
    // 确保触摸结束时的元素与开始时相同
    if (target && target === touchStartTarget) {
      const value = target.dataset.option
      binding.value.onChange(value)
    }
    touchStartTarget = null
  }

  // 处理鼠标点击事件
  const handleMouseDown = event => {
    // 如果是右键点击，不处理
    if (event.button === 2) return

    const target = event.target.closest('[data-option]')
    if (!target) return

    const value = target.dataset.option
    binding.value.onChange(value)
  }

  // 使用事件委托优化事件监听
  el.addEventListener('mousedown', handleMouseDown)
  el.addEventListener('touchstart', handleTouchStart)
  el.addEventListener('touchend', handleTouchEnd)

  // 存储事件处理函数，以便后续清理
  el._optionGroupHandlers = {
    mouseDown: handleMouseDown,
    touchStart: handleTouchStart,
    touchEnd: handleTouchEnd
  }
}

/**
 * 移除事件处理器
 * @param {HTMLElement} el - 指令绑定的元素
 */
function removeHandlers(el) {
  if (el._optionGroupHandlers) {
    el.removeEventListener('mousedown', el._optionGroupHandlers.mouseDown)
    el.removeEventListener('touchstart', el._optionGroupHandlers.touchStart)
    el.removeEventListener('touchend', el._optionGroupHandlers.touchEnd)
    delete el._optionGroupHandlers
  }
}
