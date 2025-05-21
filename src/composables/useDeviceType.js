import { ref, onMounted } from 'vue'
import { _isPCDevice } from '@/utils'

// 缓存设备类型检测结果，避免重复检测
let isPC = null

/**
 * 初始检测设备类型
 * @returns {boolean} 是否为PC设备
 */
export function detectDeviceType() {
  if (isPC === null) {
    isPC = _isPCDevice()
  }
  return isPC
}

/**
 * 设备类型检测钩子
 * @returns {Object} 包含设备类型信息的对象
 */
export function useDeviceType() {
  const isPCDevice = ref(detectDeviceType())
  const isMobileDevice = ref(!isPCDevice.value)

  return {
    isPCDevice,
    isMobileDevice
  }
}
