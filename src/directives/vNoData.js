import { t } from '@/plugins/i18n'

export const vNoData = {
  mounted(el, binding) {
    createNoDataElement(el, binding)
  },
  updated(el, binding) {
    const noDataDiv = el.querySelector('[data-v-no-data]')
    const noDataImage = el.querySelector('[data-v-no-data-image]')

    // 获取配置：如果binding.value是布尔值，则直接作为show使用
    const config =
      typeof binding.value === 'boolean' ? { show: binding.value } : binding.value || {}
    const { show = true, text = t('COMMON.NO_DATA'), image, plain = false } = config

    // 如果有图片
    if (image) {
      // 移除 no-data 容器（如果存在）
      if (noDataDiv) noDataDiv.remove()

      // 更新或添加图片
      if (!noDataImage) {
        const container = document.createElement('div')
        container.setAttribute('data-v-no-data-image-container', '')

        const img = document.createElement('img')
        img.setAttribute('data-v-no-data-image', '')
        img.src = new URL(image, import.meta.url).href
        container.appendChild(img)
        el.appendChild(container)
      } else {
        noDataImage.src = new URL(image, import.meta.url).href
      }
      const container = noDataImage?.parentElement
      if (container) {
        container.style.display = show ? 'flex' : 'none'
      }
    } else {
      // 如果没有图片
      // 移除图片容器（如果存在）
      const imageContainer = noDataImage?.parentElement
      if (imageContainer) imageContainer.remove()

      // 创建或更新 no-data 容器
      if (!noDataDiv) {
        createNoDataElement(el, binding)
        return
      }

      // 更新文本
      let span = noDataDiv.querySelector('span')
      if (!span) {
        span = document.createElement('span')
        noDataDiv.appendChild(span)
      }
      span.textContent = text
      noDataDiv.style.display = show ? 'flex' : 'none'

      // 如果是纯文本模式，添加plain类
      if (plain) {
        noDataDiv.setAttribute('data-v-no-data-plain', '')
      } else {
        noDataDiv.removeAttribute('data-v-no-data-plain')
      }
    }
  }
}

function createNoDataElement(el, binding) {
  // 获取配置：如果binding.value是布尔值，则直接作为show使用
  const config = typeof binding.value === 'boolean' ? { show: binding.value } : binding.value || {}
  const { show = true, text = t('COMMON.NO_DATA'), image, plain = false } = config

  // 如果有图片，创建图片元素和容器
  if (image) {
    const container = document.createElement('div')
    container.setAttribute('data-v-no-data-image-container', '')

    const img = document.createElement('img')
    img.src = new URL(image, import.meta.url).href
    img.setAttribute('data-v-no-data-image', '')
    container.appendChild(img)
    container.style.display = show ? 'flex' : 'none'
    el.appendChild(container)
    return
  }

  // 如果没有图片，创建 no-data 容器和文本
  const noDataDiv = document.createElement('div')
  noDataDiv.setAttribute('data-v-no-data', '')
  noDataDiv.style.display = show ? 'flex' : 'none'

  // 如果是纯文本模式，添加plain类
  if (plain) {
    noDataDiv.setAttribute('data-v-no-data-plain', '')
  }

  const span = document.createElement('span')
  span.textContent = text
  noDataDiv.appendChild(span)
  el.appendChild(noDataDiv)
}
