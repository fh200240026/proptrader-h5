import FingerprintJS from '@fingerprintjs/fingerprintjs'
// import { useAppsFlyerStore } from '@/stores/appsFlyer'

const DEVICE_ID_KEY = 'vebson_device_id'

/**
 * 获取设备ID
 * 优先从localStorage获取，如果没有则使用FingerprintJS生成设备指纹
 * @returns {Promise<string>} 设备ID
 */
export async function getDeviceId() {
  // const { deviceId: uniDeviceId } = useAppsFlyerStore()
  // let deviceId = uniDeviceId || localStorage.getItem(DEVICE_ID_KEY)
  // 为和以前数据保持一致，不取uniDeviceId，保持原样直接取浏览器指纹id
  let deviceId = localStorage.getItem(DEVICE_ID_KEY)
  if (!deviceId) {
    // 初始化 FingerprintJS
    const fp = await FingerprintJS.load()
    // 获取访客标识
    const result = await fp.get()
    deviceId = result.visitorId
    localStorage.setItem(DEVICE_ID_KEY, deviceId)
  }
  return deviceId
}
