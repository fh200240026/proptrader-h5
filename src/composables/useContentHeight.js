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
export function useContentHeight(options = {}) {
  const { autoDetect = true, sidebarSelector = '.side-nav' } = options

  const contentRef = ref(null)
  const contentHeight = ref(0)
  const resizeObserver = ref(null)

  // 计算容器高度样式
  const containerHeight = computed(() => {
    return contentHeight.value > 0 ? `${contentHeight.value + 100}px` : 'auto'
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

      contentHeight.value = maxHeight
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
    containerHeight,
    detectContentHeight,
    updateHeight,
    initResizeObserver,
    cleanupResizeObserver
  }
}
