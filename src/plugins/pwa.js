// import { showConfirmDialog } from 'vant'
import { registerSW } from 'virtual:pwa-register'
import { _getUrlParamValue } from '@/utils'

// 动态添加渠道manifest.json
const ID_PWA_CONFIG = {
  prop: '/pwa/manifest.webmanifest',
  hiya: '/pwa/manifest_hiya.webmanifest',
  hiya_pwa: '/pwa/manifest_hiya_pwa.webmanifest',
  hiya_app_ind: '/pwa/manifest_hiya_app_ind.webmanifest',
  hiya_pk: '/pwa/manifest_hiya_pk.webmanifest',
  hiya_ind: '/pwa/manifest_hiya_ind.webmanifest',
  hiya_tha: '/pwa/manifest_hiya_tha.webmanifest',
  cyberads_app: '/pwa/manifest_cyberads.webmanifest',
  cyberads_pwa: '/pwa/manifest_cyberads.webmanifest',
  firemobo: '/pwa/manifest_firemobo.webmanifest',
  Ahajoy: '/pwa/manifest_Ahajoy.webmanifest',
  iplayable: '/pwa/manifest_iplayable.webmanifest',
  iplayable_ind: '/pwa/manifest_iplayable_ind.webmanifest',
  mf: '/pwa/manifest_mf.webmanifest',
  mf_ind: '/pwa/manifest_mf_ind.webmanifest',
  iplayable_tha: '/pwa/manifest_iplayable_tha.webmanifest',
  myr_fb: '/pwa/manifest_myr_fb.webmanifest',
  dt001: '/pwa/manifest_dt001.webmanifest',
  dt005: '/pwa/manifest_dt005.webmanifest',
  xk_pwa: '/pwa/manifest_xk_pwa.webmanifest',
  yojoy: '/pwa/manifest_yojoy.webmanifest',
  dt015_pk: '/pwa/manifest_dt015_pk.webmanifest',
  dt015_ng: '/pwa/manifest_dt015_ng.webmanifest',
  dt012_pk: '/pwa/manifest_dt012_pk.webmanifest',
  dt01325005_pk: '/pwa/manifest_dt01325005_pk.webmanifest',
  dt01311830_pk: '/pwa/manifest_dt01311830_pk.webmanifest',
  dt01397473_ng: '/pwa/manifest_.dt01397473_ngwebmanifest',
  dt01351553_ng: '/pwa/manifest_dt01351553_ng.webmanifest',
  dt007_pk: '/pwa/manifest_dt007_pk.webmanifest',
  dt007_ng: '/pwa/manifest_dt007_ng.webmanifest',
  dt012_ng: '/pwa/manifest_dt012_ng.webmanifest'
}

export function setupPWA() {
  console.log('开始设置 PWA...')
  const updateSW = registerSW({
    // 立即检查更新
    immediate: true,
    // 强制更新，不使用缓存
    periodicSyncForUpdates: 20, // 检查更新的时间间隔（分钟）
    onNeedRefresh() {
      console.log('检测到新版本，显示更新提示...')
      // showConfirmDialog({
      //   title: '发现新版本',
      //   message: '应用有新的内容更新，请立即更新获得最新功能体验',
      //   confirmButtonText: '立即更新',
      //   cancelButtonText: '暂不更新',
      //   closeOnPopstate: false,
      //   closeOnClickOverlay: false
      // })
      //   .then(() => {
      //     console.log('用户确认更新，准备刷新页面...')
      //     // 用户确认更新，强制刷新页面以获取最新资源
      //     updateSW(true).then(() => {
      //       window.location.reload()
      //     })
      //   })
      //   .catch(() => {
      //     console.log('用户拒绝更新，在后台更新 Service Worker...')
      //     // 用户拒绝更新，但我们仍然在后台更新 Service Worker
      //     updateSW(true)
      //   })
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

  // 根据渠道修改manifest
  const tf =
    _getUrlParamValue('proChannelCode') ||
    _getUrlParamValue('channelCode') ||
    localStorage.getItem('uni-pro-channel-code') ||
    null
  const manifestUrl = ID_PWA_CONFIG[tf || 'prop'] || ID_PWA_CONFIG['prop']

  !(function (b, e, v, t, s) {
    const link = b.querySelector('link[rel="manifest"]')
    console.log('======判断是否有manifest', link, v)
    if (link) {
      link.setAttribute('href', v)
      return
    }
    t = b.createElement(e)
    t.setAttribute('rel', 'manifest')
    t.href = v
    s = b.getElementsByTagName(e)[0]
    s.parentNode.insertBefore(t, s)
  })(document, 'link', manifestUrl)

  // 手动触发首次更新检查
  setTimeout(() => {
    console.log('手动触发更新检查...')
    updateSW(true)
  }, 1000)
}
