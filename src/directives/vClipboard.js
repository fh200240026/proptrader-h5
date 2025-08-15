import Clipboard from 'clipboard'
import { showToast } from 'vant'
import { ElMessage } from 'element-plus'
import { t } from '@/plugins/i18n'
import { _isPCDevice } from '@/utils/index'

// 根据设备类型显示提示消息
const showMessage = (message, type = 'success') => {
  if (_isPCDevice()) {
    // PC端使用 Element Plus
    if (type === 'success') {
      ElMessage.success(message)
    } else {
      ElMessage.error(message)
    }
  } else {
    // 移动端使用 Vant Toast
    showToast({
      message,
      position: 'middle'
    })
  }
}

// 获取要复制的文本内容
const getCopyText = (trigger, className) => {
  let textElement = null

  if (className) {
    // 从父元素开始向上查找，直到找到包含目标class的元素的容器
    let container = trigger.parentElement
    while (container && !container.querySelector(`.${className}`)) {
      container = container.parentElement
    }
    textElement = container?.querySelector(`.${className}`)
  } else {
    // 从 DOM 结构中获取值
    const row = trigger.closest('.input-wrapper')
    if (!row) return ''
    textElement = row.querySelector('.field-value')
  }

  if (!textElement) return ''

  // 检查是否是密码字段
  if (trigger.dataset.copyType === 'password') {
    return textElement.dataset.password || ''
  }

  // 非密码字段直接返回显示的文本
  return textElement.textContent?.trim() || ''
}

export const vClipboard = {
  mounted(el, binding) {
    // 初始化 Clipboard
    const clipboard = new Clipboard(el, {
      text: trigger => getCopyText(trigger, binding.value)
    })

    // 复制成功回调
    clipboard.on('success', () => {
      showMessage(t('COMMON.COPY_SUCCESS'), 'success')
    })

    // 复制失败回调
    clipboard.on('error', () => {
      showMessage(t('COMMON.COPY_FAILED'), 'error')
    })

    // 存储 clipboard 实例以便后续清理
    el._clipboard = clipboard
  },

  // 组件更新时，如果值发生变化，更新复制内容
  updated(el, binding) {
    if (binding.value !== binding.oldValue) {
      el._clipboard?.destroy()

      el._clipboard = new Clipboard(el, {
        text: trigger => getCopyText(trigger, binding.value)
      })
    }
  },

  // 组件销毁时清理
  unmounted(el) {
    el._clipboard?.destroy()
  }
}
