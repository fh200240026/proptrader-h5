/**
 * 上滑加载更多指令
 * 使用方法：v-load-more="{ loading, hasMore, onLoad, root }"
 * @param {Object} binding.value - 指令的值
 * @param {boolean} binding.value.loading - 是否正在加载
 * @param {boolean} binding.value.hasMore - 是否还有更多数据
 * @param {Function} binding.value.onLoad - 加载更多的回调函数
 * @param {string|HTMLElement} [binding.value.root] - 滚动容器的选择器或DOM元素，默认为null（视口）
 * @param {string} [binding.value.rootMargin='0px'] - 触发距离
 * @param {number} [binding.value.threshold=0.1] - 触发阈值
 */
export const vLoadMore = {
  mounted(el, binding) {
    console.log('el: ', el)
    const { loading, hasMore, onLoad, root, rootMargin = '0px', threshold = 0.1 } = binding.value
    let observer = null

    const setupObserver = () => {
      // 如果已经存在观察器，先清理掉
      if (observer) {
        observer.disconnect()
        observer = null
      }

      // 获取root元素
      let rootElement = null
      if (root) {
        rootElement = typeof root === 'string' ? document.querySelector(root) : root
      }

      // 创建观察器
      observer = new IntersectionObserver(
        entries => {
          console.log('entries: ', entries)
          const target = entries[0]
          console.log('target', target)
          if (target.isIntersecting && hasMore && !loading) {
            onLoad?.()
          }
        },
        {
          root: rootElement,
          rootMargin,
          threshold
        }
      )

      // 开始观察
      observer.observe(el)
    }

    // 保存清理函数
    el._cleanup = () => {
      if (observer) {
        observer.disconnect()
        observer = null
      }
    }

    // 保存更新函数
    el._update = newValue => {
      // 只有在 hasMore 为 true 且不在加载中时才设置观察器
      if (newValue.hasMore && !newValue.loading) {
        setupObserver()
      } else {
        el._cleanup()
      }
    }

    // 初始设置
    setupObserver()
  },

  updated(el, binding) {
    // 值发生变化时更新
    el._update?.(binding.value)
  },

  unmounted(el) {
    // 组件卸载时清理
    el._cleanup?.()
  }
}
