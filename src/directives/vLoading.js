import { createApp, h, defineComponent, ref } from 'vue'
import { Loading } from 'vant'
import 'vant/es/loading/style'
import { styleUtils } from '@/utils'

// 创建异步加载组件
const AsyncLoading = defineComponent({
  name: 'AsyncLoading',
  props: {
    show: Boolean,
    loadingText: String,
    type: {
      type: String,
      default: 'spinner'
    },
    color: {
      type: String,
      default: '#fff'
    },
    size: {
      type: [Number, String],
      default: '22px'
    },
    height: {
      type: [Number, String],
      default: '100px'
    }
  },
  setup(props) {
    return () =>
      h(
        'div',
        {
          'data-v-loading': '',
          'data-loading-state': props.show ? 'active' : 'inactive',
          style: {
            minHeight: styleUtils.convertToVw(props.height)
          }
        },
        [
          h(Loading, {
            class: 'v-loading',
            type: props.type,
            color: props.color,
            size: styleUtils.convertToVw(props.size) || props.size
          }),
          props.loadingText &&
            h(
              'span',
              {
                class: 'v-loading-text',
                color: props.color
              },
              props.loadingText
            )
        ]
      )
  }
})

export const vLoading = {
  mounted(el, binding) {
    // 获取 props 的默认值
    const defaultProps = AsyncLoading.props

    const state = {
      show: ref(false),
      loadingText: ref(''),
      type: ref(binding.value?.type || defaultProps.type.default),
      color: ref(binding.value?.color || defaultProps.color.default),
      size: ref(binding.value?.size || defaultProps.size.default),
      height: ref(binding.value?.height || defaultProps.height.default)
    }

    // 创建加载组件实例
    const app = createApp({
      setup() {
        return () =>
          h(AsyncLoading, {
            show: state.show.value,
            loadingText: state.loadingText.value,
            type: state.type.value,
            color: state.color.value,
            size: state.size.value,
            height: state.height.value
          })
      }
    })

    // 创建挂载点
    const mountPoint = document.createElement('div')
    const instance = app.mount(mountPoint)

    // 保存实例和状态
    el._loading_app = app
    el._loading_state = state
    el._loading_container = mountPoint

    // 初始化样式
    el.style.position = 'relative'
    el.appendChild(mountPoint)

    // 更新加载状态的函数
    const updateLoadingState = value => {
      const children = Array.from(el.children).filter(child => child !== mountPoint)

      if (value?.promise instanceof Promise) {
        state.show.value = true
        state.loadingText.value = value?.text || ''
        state.type.value = value?.type || defaultProps.type.default
        state.color.value = value?.color || defaultProps.color.default
        state.size.value = value?.size || defaultProps.size.default
        state.height.value = value?.height || defaultProps.height.default
        children.forEach(child => (child.style.display = 'none'))
        mountPoint.style.display = ''

        value.promise.finally(() => {
          state.show.value = false
          children.forEach(child => (child.style.display = ''))
          mountPoint.style.display = 'none'
        })
      } else if (typeof value === 'object') {
        state.show.value = value?.show || false
        state.loadingText.value = value?.text || ''
        state.type.value = value?.type || defaultProps.type.default
        state.color.value = value?.color || defaultProps.color.default
        state.size.value = value?.size || defaultProps.size.default
        state.height.value = value?.height || defaultProps.height.default
        children.forEach(child => (child.style.display = state.show.value ? 'none' : ''))
        mountPoint.style.display = state.show.value ? '' : 'none'
      } else {
        state.show.value = !!value
        children.forEach(child => (child.style.display = state.show.value ? 'none' : ''))
        mountPoint.style.display = state.show.value ? '' : 'none'
      }
    }

    // 初始更新
    updateLoadingState(binding.value)

    // 保存更新函数以供后续使用
    el._update_loading = updateLoadingState
  },

  updated(el, binding) {
    if (el._update_loading) {
      el._update_loading(binding.value)
    }
  },

  unmounted(el) {
    if (el._loading_app) {
      el._loading_app.unmount()
    }
    if (el._loading_container && el._loading_container.parentNode) {
      el._loading_container.parentNode.removeChild(el._loading_container)
    }
  }
}
