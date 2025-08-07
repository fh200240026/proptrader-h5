import { ref, onActivated, onDeactivated, onBeforeUnmount, nextTick } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'

export function useKeepScroll() {
  const keepScrollWrapper = ref(null)
  let savedScrollPosition = null

  onActivated(() => {
    console.log('useKeepScroll onActivated')
    // 恢复滚动位置
    if (savedScrollPosition && keepScrollWrapper.value) {
      nextTick(() => {
        requestAnimationFrame(() => {
          keepScrollWrapper.value.scrollTop = savedScrollPosition.top
          keepScrollWrapper.value.scrollLeft = savedScrollPosition.left
          console.log('useKeepScroll onActivated - Scroll position restored:', savedScrollPosition)
        })
      })
    }
  })

  onDeactivated(() => {
    console.log('useKeepScroll onDeactivated')
  })

  onBeforeUnmount(() => {
    console.log('useKeepScroll onBeforeUnmount')
  })

  onBeforeRouteLeave((to, from) => {
    // 保存滚动位置
    if (keepScrollWrapper.value) {
      savedScrollPosition = {
        top: keepScrollWrapper.value.scrollTop,
        left: keepScrollWrapper.value.scrollLeft
      }
      console.log('useKeepScroll onBeforeRouteLeave - Scroll position saved:', savedScrollPosition)
    }
  })

  return {
    keepScrollWrapper
  }
}
