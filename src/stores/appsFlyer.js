import { defineStore } from 'pinia'
import { ref } from 'vue'
import { _getUrlParamValue } from '@/utils'
import { useRouter } from 'vue-router'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'

export const useAppsFlyerStore = defineStore('adjust', () => {
  const router = useRouter()
  // 状态
  const appsflyerid = ref('')
  const deviceId = ref('')
  const versionId = ref('')
  const channelCode = ref('')
  const packageName = ref('')
  const isApp = ref(false)
  const referrer = ref('')

  // 获取设备信息
  const initApp = () => {
    // 如果是app里面则设置为localStorage
    const isUni = localStorage.getItem('is-uni')
    isApp.value = !!isUni
    if (!isUni) return

    const uniAppsflyerid = localStorage.getItem('uni-appsflyerid')
    const uniDeviceId = localStorage.getItem('uni-deviceId')
    const uniVersionId = localStorage.getItem('uni-versionId')
    const uniChannelCode = localStorage.getItem('uni-pro-channel-code')
    const uniPackageName = localStorage.getItem('uni-packageName')
    const uniReferrer = localStorage.getItem('uni-referrer')
    const realUrl = _getUrlParamValue('realUrl')

    if (uniChannelCode) {
      channelCode.value = uniChannelCode
    }
    if (uniDeviceId) {
      deviceId.value = uniDeviceId
    }
    if (uniVersionId) {
      versionId.value = uniVersionId
    }
    if (uniPackageName) {
      packageName.value = uniPackageName
    }
    if (uniAppsflyerid) {
      appsflyerid.value = uniAppsflyerid
    }

    if (uniReferrer) {
      referrer.value = uniReferrer
    }

    // 如果是app里面，有realUrl参数，则跳转url
    if (realUrl) {
      router.replace(realUrl)
      // 说明跳转到app进来，埋点
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.JUMP_APP,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.JUMP_APP],
        deviceId: uniDeviceId,
        deviceType: 1
      })
    }
  }

  return { appsflyerid, deviceId, versionId, isApp, channelCode, packageName, referrer, initApp }
})
