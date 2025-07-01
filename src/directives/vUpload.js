import { uploadFileApi } from '@/server/api/upload-file'
import { showToast } from 'vant'

// 默认最大文件大小为5MB
const DEFAULT_MAX_FILE_SIZE = 5 * 1024 * 1024

export const vUpload = {
  mounted(el, binding) {
    const handleUpload = async () => {
      // 获取配置参数
      const config = typeof binding.value === 'object' ? binding.value : {}
      const { disabled = false, maxSize = DEFAULT_MAX_FILE_SIZE, fileTypeLimit, callback } = config

      // 如果disabled为true，则不触发上传
      if (disabled) {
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

          // 检查文件大小
          if (file.size > maxSize) {
            const sizeMB = Math.floor(maxSize / (1024 * 1024))
            showToast(`File size cannot exceed ${sizeMB}MB`)
            return
          }
          // 检查文件格式
          if (fileTypeLimit && !fileTypeLimit.includes(file.name.split('.').pop())) {
            showToast(`File type must be ${fileTypeLimit.join(',')}`)
            return
          }

          // 添加loading效果
          el.setAttribute('data-v-upload-loading', '')

          // 创建 FormData
          const formData = new FormData()
          formData.append('file', file)

          try {
            const response = await uploadFileApi(formData)
            if (typeof binding.value === 'function') {
              binding.value(response.data)
            } else if (callback) {
              callback(response.data)
            }
          } catch (error) {
            console.error('Failed to upload image:', error)
            showToast(error.message || 'Failed to upload image')
          } finally {
            // 移除loading效果
            el.removeAttribute('data-v-upload-loading')
          }
        }

        input.click()
      } catch (error) {
        console.error('Failed to handle image upload:', error)
        showToast('Failed to handle image upload, please try again')
        // 确保loading效果被移除
        el.removeAttribute('data-v-upload-loading')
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
