/**
 * 异步安全地打开新窗口,避免被浏览器拦截
 * 如系统浏览器已设置阻止弹窗式窗口，则仍需用户手动关闭阻止弹出式窗口设置项
 * @param {string} url 要打开的目标 URL
 * @param {boolean} [isNewWindow=true] 是否在新窗口打开，默认为 true
 * @returns {Promise<Window|null>} 返回打开的窗口对象
 * @example
 * // 在新窗口打开
 * asyncWindowOpen('https://example.com');
 * // 在当前窗口打开
 * asyncWindowOpen('https://example.com', false);
 */

const handleOpenLiu = url => {
  // uni打开外部
  uni?.webView?.postMessage({
    data: {
      action: 'openLiu',
      data: url
    }
  })
  uni?.navigateBack()
  // fluter打开外部
  window.flutter_inappwebview?.callHandler('openUrl', url)
}

export function openUrl(url, target = '_blank') {
  if (/Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent)) {
    window.location.href = url
  } else {
    window.open(url, target)
  }
}

export const asyncWindowOpen = async (url, isNewWindow = true) => {
  if (!url || typeof url !== 'string') {
    throw new Error('url 必须是一个有效的跳转链接地址')
  }

  // 如果在uni-app里面则打开外部浏览器app
  const isUni = localStorage.getItem('is-uni')
  console.log(url, isUni)
  if (isUni) {
    handleOpenLiu(url || '')
    return
  }

  // 兼容性处理：如果浏览器不支持 requestAnimationFrame，则使用 setTimeout
  const requestAnimFrame = window.requestAnimationFrame || (callback => setTimeout(callback, 16))
  const cancelAnimFrame = window.cancelAnimationFrame || clearTimeout

  // 根据 isNewWindow 参数决定打开方式
  const target = isNewWindow ? '_blank' : '_self'
  const newWindow = openUrl(url, target)

  return new Promise(resolve => {
    const step = () => {
      if (newWindow && !newWindow.closed) {
        resolve(newWindow)
      } else {
        // 检查是否被拦截
        // alert('Popup blocked! Please allow popups for this website.')
        resolve(null)
      }
      cancelAnimFrame(frame)
    }

    let frame = requestAnimFrame(step)
  })
}
