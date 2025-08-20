import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'

/**
 * 动态检测内容高度的组合式函数
 * 用于将容器高度设置为内容区域的实际高度
 *
 * @param {Object} options 配置选项
 * @param {boolean} options.autoDetect 是否自动检测高度变化，默认为true
 * @param {string} options.sidebarSelector 侧边栏选择器，用于比较高度
 * @returns {Object} 返回相关的响应式数据和方法
 */
export function useStickyContentHeight(options = {}) {
  const {
    autoDetect = true,
    sidebarSelector = '.side-nav',
    bufferPx = 100 // 额外缓冲高度，默认100px
  } = options

  const contentRef = ref(null)
  const contentHeight = ref(0) // 原始内容高度（不含缓冲）
  const appliedHeight = ref(0) // 实际应用到容器的高度（包含缓冲）
  const resizeObserver = ref(null)

  // 计算容器高度样式：使用已应用的高度，避免累加
  const containerHeight = computed(() => {
    if (appliedHeight.value > 0) {
      return `${appliedHeight.value}px`
    }
    return 'auto'
  })

  // 检测内容高度
  const detectContentHeight = () => {
    if (contentRef.value) {
      const contentScrollHeight = contentRef.value.scrollHeight
      let maxHeight = contentScrollHeight

      // 检查侧边栏高度
      const sidebarElement = document.querySelector(sidebarSelector)
      if (sidebarElement) {
        const sidebarHeight = sidebarElement.offsetHeight
        maxHeight = Math.max(contentScrollHeight, sidebarHeight)
        console.log(
          'Content height:',
          contentScrollHeight,
          'Sidebar height:',
          sidebarHeight,
          'Max height:',
          maxHeight
        )
      } else {
        console.log('Content height:', contentScrollHeight, 'Sidebar not found')
      }

      // 如果当前测得高度等于或大于已应用高度，说明测量值可能受容器高度影响（例如使用了min-height或absolute布局）
      // 这种情况下，通过减去缓冲值恢复到原始内容高度，避免正反馈累加
      if (appliedHeight.value > 0 && maxHeight >= appliedHeight.value) {
        maxHeight = Math.max(0, appliedHeight.value - bufferPx)
      }

      // 更新原始高度（仅用于调试/参考，不参与样式计算）
      if (contentHeight.value !== maxHeight) {
        contentHeight.value = maxHeight
      }

      // 计算应当应用到容器上的高度（原始高度 + 缓冲），仅在变化时更新，避免抖动
      const nextApplied = maxHeight + bufferPx
      if (appliedHeight.value !== nextApplied) {
        appliedHeight.value = nextApplied
      }
    }
  }

  // 手动触发高度检测
  const updateHeight = () => {
    nextTick(() => {
      detectContentHeight()
    })
  }

  // 初始化ResizeObserver
  const initResizeObserver = () => {
    if (!autoDetect || !contentRef.value) return

    resizeObserver.value = new ResizeObserver(() => {
      detectContentHeight()
    })

    resizeObserver.value.observe(contentRef.value)
  }

  // 清理ResizeObserver
  const cleanupResizeObserver = () => {
    if (resizeObserver.value) {
      resizeObserver.value.disconnect()
      resizeObserver.value = null
    }
  }

  onMounted(() => {
    // 初始检测内容高度，增加延迟确保DOM完全渲染
    setTimeout(() => {
      detectContentHeight()
      initResizeObserver()
    }, 100)
  })

  onUnmounted(() => {
    cleanupResizeObserver()
  })

  return {
    contentRef,
    contentHeight,
    appliedHeight,
    containerHeight,
    detectContentHeight,
    updateHeight,
    initResizeObserver,
    cleanupResizeObserver
  }
}
