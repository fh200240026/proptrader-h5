import { onMounted, onUnmounted } from 'vue'

export function usePreventZoom() {
  let lastTouchEnd = 0

  const handleGestureStart = event => {
    event.preventDefault()
  }

  const handleTouchStart = event => {
    if (event.touches.length > 1) {
      event.preventDefault()
    }
  }

  const handleTouchEnd = event => {
    const now = Date.now()
    if (now - lastTouchEnd <= 300) {
      event.preventDefault()
    }
    lastTouchEnd = now
  }

  onMounted(() => {
    // 添加事件监听
    document.addEventListener('gesturestart', handleGestureStart)
    document.addEventListener('touchstart', handleTouchStart, { passive: false })
    document.addEventListener('touchend', handleTouchEnd, { passive: false })

    // 添加全局样式
    const style = document.createElement('style')
    style.textContent = `
      * {
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        -khtml-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        touch-action: manipulation;
      }
      input,
      textarea {
        -webkit-user-select: auto !important;
        -khtml-user-select: auto !important;
        -moz-user-select: auto !important;
        -ms-user-select: auto !important;
        user-select: auto !important;
      }
      body {
        touch-action: none;
      }
    `
    document.head.appendChild(style)
  })

  onUnmounted(() => {
    // 移除事件监听
    document.removeEventListener('gesturestart', handleGestureStart)
    document.removeEventListener('touchstart', handleTouchStart)
    document.removeEventListener('touchend', handleTouchEnd)
  })
}
