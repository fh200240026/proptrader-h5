import { uploadFileApi } from '@/server/api/upload-file'
import { showToast } from 'vant'

export const vUpload = {
  mounted(el, binding) {
    const handleUpload = async () => {
      // 如果binding.value是对象格式且disabled为true，则不触发上传
      if (typeof binding.value === 'object' && binding.value?.disabled) {
        return
      }

      try {
        // 创建文件选择器
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = 'image/*'

        input.onchange = async event => {
          const file = event.target.files[0]
          if (!file) return

          // 创建 FormData
          const formData = new FormData()
          formData.append('file', file)

          try {
            const response = await uploadFileApi(formData)
            // 如果binding.value是函数，直接调用
            // 如果是对象，则调用其callback方法
            if (typeof binding.value === 'function') {
              binding.value(response.data)
            } else {
              binding.value?.callback?.(response.data)
            }
          } catch (error) {
            console.error('Failed to upload image:', error)
            showToast('Upload failed')
          }
        }

        input.click()
      } catch (error) {
        console.error('Failed to handle image upload:', error)
        showToast('Upload failed')
      }
    }

    el.addEventListener('click', handleUpload)
    el._uploadHandler = handleUpload // 保存引用以便后续移除
  },

  unmounted(el) {
    // 清理事件监听
    if (el._uploadHandler) {
      el.removeEventListener('click', el._uploadHandler)
      delete el._uploadHandler
    }
  }
}
