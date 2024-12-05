import { Dialog } from 'vant'
import { registerSW } from 'virtual:pwa-register'

export function setupPWA() {
  console.log('开始设置 PWA...')
  const updateSW = registerSW({
    // 立即检查更新
    immediate: true,
    // 强制更新，不使用缓存
    periodicSyncForUpdates: 20, // 检查更新的时间间隔（分钟）
    onNeedRefresh() {
      console.log('检测到新版本，显示更新提示...')
      Dialog.confirm({
        title: '发现新版本',
        message: '应用有新的内容更新，请立即更新获得最新功能体验',
        confirmButtonText: '立即更新',
        cancelButtonText: '暂不更新',
        closeOnPopstate: false,
        closeOnClickOverlay: false
      })
        .then(() => {
          console.log('用户确认更新，准备刷新页面...')
          // 用户确认更新，强制刷新页面以获取最新资源
          updateSW(true).then(() => {
            window.location.reload()
          })
        })
        .catch(() => {
          console.log('用户拒绝更新，在后台更新 Service Worker...')
          // 用户拒绝更新，但我们仍然在后台更新 Service Worker
          updateSW(true)
        })
    },
    onOfflineReady() {
      console.log('应用已支持离线使用')
    },
    onRegistered(registration) {
      console.log('Service Worker 注册成功')
      // 每10分钟检查一次更新
      setInterval(
        () => {
          console.log('检查应用更新...')
          registration.update().catch(error => {
            console.error('检查更新失败:', error)
          })
        },
        10 * 60 * 1000
      )
    },
    onRegisterError(error) {
      console.error('Service Worker 注册失败:', error)
    }
  })

  // 手动触发首次更新检查
  setTimeout(() => {
    console.log('手动触发更新检查...')
    updateSW(true)
  }, 1000)
}
