import { createVersionPolling } from 'version-polling'
import { showConfirmDialog, showToast } from 'vant'
import { onMounted, ref, onUnmounted } from 'vue'
import { t } from '@/plugins/i18n'

let versionPolling = null

export function useVersionPolling() {
  // 创建全屏遮罩层和loading效果
  const createLoadingMask = () => {
    const mask = document.createElement('div')
    mask.className = 'version-update-mask'
    const loadingContainer = document.createElement('div')
    loadingContainer.className = 'loading-container'
    const spinner = document.createElement('div')
    spinner.className = 'loading-spinner'
    const text = document.createElement('div')
    text.className = 'loading-text'
    text.textContent = t('MESSAGES.LOADING.UPDATING')
    loadingContainer.appendChild(spinner)
    loadingContainer.appendChild(text)
    mask.appendChild(loadingContainer)
    // 添加样式
    const style = document.createElement('style')
    style.textContent = `
      .version-update-mask {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
      }
      
      .loading-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
      }
      
      .loading-spinner {
        width: 40px;
        height: 40px;
        border: 3px solid #fff;
        border-top-color: transparent;
        border-radius: 50%;
        animation: version-update-spin 0.8s linear infinite;
      }
      
      .loading-text {
        color: #fff;
        font-size: 16px;
      }
      
      @keyframes version-update-spin {
        to {
          transform: rotate(360deg);
        }
      }
    `
    document.head.appendChild(style)
    document.body.appendChild(mask)
    return mask
  }

  // 检查并显示更新成功提示
  const checkAndShowUpdateMessage = () => {
    const updateFlag = localStorage.getItem('version_update_success')
    if (updateFlag === 'true') {
      // 移除可能存在的 loading 遮罩
      const existingMask = document.querySelector('.version-update-mask')
      if (existingMask) {
        existingMask.remove()
      }
      showToast(t('MESSAGES.SUCCESS.UPDATE_SUCCESSFUL'))
      localStorage.removeItem('version_update_success')
    }
  }

  // 初始化版本检测
  function initializeVersionPolling() {
    const createPolling = () => {
      if (versionPolling) {
        versionPolling = null
      }

      console.log('Creating new polling instance')
      versionPolling = createVersionPolling({
        vcType: 'chunkHash',
        chunkName: 'main',
        pollingInterval: 1 * 60 * 1000,
        silent: import.meta.env.MODE === 'development',
        immediate: true,
        requestConfig: {
          timeout: 10000,
          cache: false
        },
        onUpdate: self => {
          console.log('self:onUpdate@@@@ ', self)
          console.log('Update detected')
          showConfirmDialog({
            title: t('MESSAGES.UPDATE.TITLE'),
            message: t('MESSAGES.UPDATE.MESSAGE'),
            confirmButtonText: t('MESSAGES.UPDATE.UPDATE_NOW'),
            cancelButtonText: t('MESSAGES.UPDATE.LATER'),
            closeOnPopstate: false,
            closeOnClickOverlay: false
          })
            .then(() => {
              console.log('User clicked Update Now')
              createLoadingMask() // 使用原始方法创建遮罩
              localStorage.setItem('version_update_success', 'true')
              if ('caches' in window) {
                caches.keys().then(keys => {
                  keys.forEach(key => caches.delete(key))
                })
              }
              self.onRefresh()
            })
            .catch(() => {
              console.log('versionPolling:catch ', versionPolling)
              console.log('User clicked Later')
              showToast({
                message: t('MESSAGES.UPDATE.LATER_HINT'),
                duration: 3000
              })
              console.log('Calling onCancel')
              self.onCancel()
              console.log('self:catch ', self)

              // 设置延迟后重新开始检测
              setTimeout(
                () => {
                  console.log('versionPolling:setTimeout ', versionPolling)
                  versionPolling.options.onUpdate(self)
                  console.log('self:setTimeout ', self)
                },
                10 * 60 * 1000
              )
            })
          console.log('versionPolling ', versionPolling)
        },
        onError: error => {
          console.error('Version check failed:', error)
        }
      })
    }

    onMounted(() => {
      console.log('Component mounted, initializing polling')
      checkAndShowUpdateMessage()
      createPolling()
    })

    // 组件卸载时清理
    onUnmounted(() => {
      console.log('Component unmounting, cleaning up')
      versionPolling = null
    })
  }

  return {
    initializeVersionPolling
  }
}
