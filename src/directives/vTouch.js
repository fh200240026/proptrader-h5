/**
 * 为元素添加触摸反馈效果的自定义指令
 * 使用方式：v-touch 或 v-touch="'custom-touch-class'"
 */
export const vTouch = {
  mounted(el, binding) {
    const touchClass = binding.value || 'btn-touch'
    let touchStartTime = 0
    const TOUCH_DELAY = 50 // 触摸延迟阈值

    const initTouchEffect = () => {
      // 检查元素是否有背景图片
      const hasBgImage = () => {
        const style = window.getComputedStyle(el)
        return style.backgroundImage && style.backgroundImage !== 'none'
      }

      // 添加数据属性
      el.dataset.vTouch = ''

      // 如果有背景图片，添加背景触摸效果类
      if (hasBgImage()) {
        el.dataset.vTouchBg = ''
      }
    }

    const handleTouchStart = () => {
      if (el.classList.contains('disabled')) return
      touchStartTime = Date.now()

      if (el.dataset.vTouchBg !== undefined) {
        el.classList.add('active')
      } else {
        el.classList.add(touchClass)
      }
    }

    const handleTouchEnd = () => {
      // 添加最小触摸时间检查
      const touchDuration = Date.now() - touchStartTime
      if (touchDuration < TOUCH_DELAY) return

      if (el.dataset.vTouchBg !== undefined) {
        el.classList.remove('active')
      } else {
        el.classList.remove(touchClass)
      }
    }

    // 初始化触摸效果
    initTouchEffect()

    // 使用事件委托优化事件监听
    el.addEventListener('touchstart', handleTouchStart, { passive: true })
    el.addEventListener('touchend', handleTouchEnd, { passive: true })
    el.addEventListener('touchcancel', handleTouchEnd, { passive: true })

    // 存储事件处理函数和初始化函数，以便后续使用
    el._touchHandlers = {
      start: handleTouchStart,
      end: handleTouchEnd,
      init: initTouchEffect
    }
  },

  // 添加 updated 钩子
  updated(el) {
    // 在组件更新时重新初始化触摸效果
    el._touchHandlers?.init()
  },

  unmounted(el) {
    // 移除事件监听
    if (el._touchHandlers) {
      el.removeEventListener('touchstart', el._touchHandlers.start)
      el.removeEventListener('touchend', el._touchHandlers.end)
      el.removeEventListener('touchcancel', el._touchHandlers.end)
      delete el._touchHandlers
    }
  }
}
