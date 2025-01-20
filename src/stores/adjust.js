import { defineStore } from 'pinia'
import { ref } from 'vue'
import Adjust from '@adjustcom/adjust-web-sdk'

const token = 'k66xjuwauozk'
export const adjustEventKeys = {
  VIEW: 'rdukuu', // 访问广告业
  DOWNLOAD: 'i7ob75' // 下载
}

export const useAdjustStore = defineStore('adjust', () => {
  // 状态
  const webUuid = ref('')
  const isApp = ref(false)

  const init = () => {
    webUuid.value = ''
    const env = import.meta.env.VITE_API_ENV === 'prod' ? 'production' : 'sandbox'
    Adjust.initSdk({
      appToken: token,
      environment: env
    })
    getWebUuid()
  }

  // 获取设备信息
  const getWebUuid = () => {
    // 如果是app里面则设置为localStorage
    const isUni = localStorage.getItem('is-uni')
    const uniAdid = localStorage.getItem('uni-adid')
    if (isUni && uniAdid) {
      webUuid.value = uniAdid
      isApp.value = true
      return
    }

    isApp.value = false
    // H5
    Adjust.waitForWebUUID().then(uuid => {
      webUuid.value = uuid
    })
  }

  // 埋点事件
  const sendEvent = (eventToken = adjustEventKeys.VIEW) => {
    Adjust.trackEvent({
      eventToken
    })
  }

  return { init, webUuid, sendEvent }
})
