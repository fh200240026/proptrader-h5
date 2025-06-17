import { createApp, h, defineComponent, ref } from 'vue'
import { ElLoading } from 'element-plus'
import { styleUtils } from '@/utils'

// 创建异步加载组件
const AsyncLoading = defineComponent({
  name: 'AsyncElLoading',
  props: {
    show: Boolean,
    loadingText: {
      type: String,
      default: 'Loading...'
    },
    background: {
      type: String,
      default: 'rgba(255, 255, 255, 0.7)'
    },
    spinner: {
      type: String,
      default: ''
    },
    lock: {
      type: Boolean,
      default: false
    },
    fullscreen: {
      type: Boolean,
      default: false
    },
    height: {
      type: [Number, String],
      default: '100px'
    }
  },
  setup(props) {
    const loadingInstance = ref(null)

    return () => {
      if (props.show && !loadingInstance.value) {
        // 使用Element Plus的loading服务
        loadingInstance.value = ElLoading.service({
          target: document.body,
          text: props.loadingText,
          background: props.background,
          spinner: props.spinner,
          lock: props.lock,
          fullscreen: props.fullscreen
        })
      } else if (!props.show && loadingInstance.value) {
        loadingInstance.value.close()
        loadingInstance.value = null
      }

      return h('div', {
        'data-el-loading': '',
        'data-loading-state': props.show ? 'active' : 'inactive',
        style: props.show
          ? {
              minHeight: styleUtils.convertToVw(props.height, 1920) || props.height
            }
          : {}
      })
    }
  }
})

export const vElLoading = {
  mounted(el, binding) {
    // 设置data-el-loading属性，确保CSS选择器能正确匹配
    el.setAttribute('data-el-loading', '')

    // 获取 props 的默认值
    const defaultProps = AsyncLoading.props

    const state = {
      show: ref(false),
      loadingText: ref(binding.value?.loadingText || defaultProps.loadingText.default),
      background: ref(binding.value?.background || defaultProps.background.default),
      spinner: ref(binding.value?.spinner || defaultProps.spinner.default),
      lock: ref(binding.value?.lock !== undefined ? binding.value.lock : defaultProps.lock.default),
      fullscreen: ref(
        binding.value?.fullscreen !== undefined
          ? binding.value.fullscreen
          : defaultProps.fullscreen.default
      ),
      height: ref(
        binding.value?.height ||
          el.getAttribute('element-loading-height') ||
          defaultProps.height.default
      ),
      originalPosition: null
    }

    // 保存原始position值并设置relative
    state.originalPosition = getComputedStyle(el).position
    el._originalPosition = state.originalPosition // 保存到元素上
    if (state.originalPosition === 'static') {
      el.style.position = 'relative'
    }

    // 设置最小高度
    const heightValue = styleUtils.convertToVw(state.height.value) || state.height.value
    // 不再默认设置最小高度，而是根据初始状态决定
    // el.style.minHeight = heightValue

    // 创建loading实例
    let loadingInstance = null

    // 清除所有loading相关样式的函数
    const clearLoadingStyles = () => {
      el.style.removeProperty('min-height')
      // 恢复原始position
      if (el._originalPosition === 'static') {
        el.style.removeProperty('position')
      }
    }

    // 更新加载状态的函数
    const updateLoadingState = value => {
      if (value?.promise instanceof Promise) {
        // Promise模式
        state.show.value = true
        // 处理loadingText参数
        state.loadingText.value = value?.loadingText || defaultProps.loadingText.default
        state.background.value = value?.background || defaultProps.background.default
        state.spinner.value = value?.spinner || defaultProps.spinner.default
        state.lock.value = value?.lock !== undefined ? value.lock : defaultProps.lock.default
        state.fullscreen.value =
          value?.fullscreen !== undefined ? value.fullscreen : defaultProps.fullscreen.default
        state.height.value =
          value?.height || el.getAttribute('element-loading-height') || defaultProps.height.default

        // 更新高度
        el.style.minHeight = styleUtils.convertToVw(state.height.value) || state.height.value

        // 设置激活状态
        el.setAttribute('data-loading-state', 'active')

        // 显示loading
        if (!loadingInstance) {
          loadingInstance = ElLoading.service({
            target: el,
            text: state.loadingText.value,
            background: state.background.value,
            spinner: state.spinner.value,
            lock: state.lock.value,
            fullscreen: state.fullscreen.value
          })
        }

        value.promise.finally(() => {
          state.show.value = false
          // 更新状态
          el.setAttribute('data-loading-state', 'inactive')
          // 清除内联样式
          clearLoadingStyles()
          if (loadingInstance) {
            loadingInstance.close()
            loadingInstance = null
          }
        })
      } else if (typeof value === 'object') {
        // 对象模式
        state.show.value = value?.show || false
        // 处理loadingText参数
        state.loadingText.value = value?.loadingText || defaultProps.loadingText.default
        state.background.value = value?.background || defaultProps.background.default
        state.spinner.value = value?.spinner || defaultProps.spinner.default
        state.lock.value = value?.lock !== undefined ? value.lock : defaultProps.lock.default
        state.fullscreen.value =
          value?.fullscreen !== undefined ? value.fullscreen : defaultProps.fullscreen.default
        state.height.value =
          value?.height || el.getAttribute('element-loading-height') || defaultProps.height.default

        // 只在显示loading时更新高度
        if (state.show.value) {
          el.style.minHeight = styleUtils.convertToVw(state.height.value) || state.height.value
        } else {
          // 清除内联样式
          clearLoadingStyles()
        }

        // 更新状态
        el.setAttribute('data-loading-state', state.show.value ? 'active' : 'inactive')

        if (state.show.value && !loadingInstance) {
          loadingInstance = ElLoading.service({
            target: el,
            text: state.loadingText.value,
            background: state.background.value,
            spinner: state.spinner.value,
            lock: state.lock.value,
            fullscreen: state.fullscreen.value
          })
        } else if (!state.show.value && loadingInstance) {
          loadingInstance.close()
          loadingInstance = null
        }
      } else {
        // 布尔值模式
        state.show.value = !!value

        // 获取参数
        state.loadingText.value =
          el.getAttribute('element-loading-text') || defaultProps.loadingText.default
        state.height.value =
          el.getAttribute('element-loading-height') || defaultProps.height.default

        // 只在显示loading时更新高度
        if (state.show.value) {
          el.style.minHeight = styleUtils.convertToVw(state.height.value) || state.height.value
        } else {
          // 清除内联样式
          clearLoadingStyles()
        }

        // 更新状态
        el.setAttribute('data-loading-state', state.show.value ? 'active' : 'inactive')

        if (state.show.value && !loadingInstance) {
          loadingInstance = ElLoading.service({
            target: el,
            text: state.loadingText.value,
            background:
              el.getAttribute('element-loading-background') || defaultProps.background.default,
            spinner: el.getAttribute('element-loading-spinner') || defaultProps.spinner.default,
            lock: el.hasAttribute('element-loading-lock'),
            fullscreen: el.hasAttribute('element-loading-fullscreen')
          })
        } else if (!state.show.value && loadingInstance) {
          loadingInstance.close()
          loadingInstance = null
        }
      }
    }

    // 初始更新
    updateLoadingState(binding.value)

    // 保存更新函数以供后续使用
    el._update_el_loading = updateLoadingState
    el._el_loading_instance = loadingInstance
  },

  updated(el, binding) {
    if (el._update_el_loading) {
      el._update_el_loading(binding.value)
    }
  },

  unmounted(el) {
    if (el._el_loading_instance) {
      el._el_loading_instance.close()
      el._el_loading_instance = null
    }
    // 清除内联样式
    el.style.removeProperty('min-height')
    // 恢复原始position
    if (el._originalPosition === 'static') {
      el.style.removeProperty('position')
    }
    // 移除属性
    el.removeAttribute('data-el-loading')
    el.removeAttribute('data-loading-state')
    // 清理保存的原始值
    delete el._originalPosition
  }
}
