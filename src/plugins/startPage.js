// import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
// import { getDeviceId } from '@/utils/device'

// async function init() {
//   // 添加通用参数
//   const commonParams = {
//     deviceId: await getDeviceId(),
//     proChannelCode: localStorage.getItem('uni-pro-channel-code') || 'prop',
//     deviceType: localStorage.getItem('is-uni') === 'true' ? 1 : 0, // 根据 isApp 判断设备类型: 1-安卓 0-h5
//     pointType: BURIAL_POINT_TYPE.PV_START_PAGE,
//     type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_START_PAGE]
//   }
//   fetch((import.meta.env.VITE_API_BASE_URL || '/api') + 'pro/saveProBurialPointLog', {
//     method: 'POST',
//     body: JSON.stringify(commonParams),
//     headers: {
//       'content-type': 'application/json'
//     }
//   })
// }

// // 如果需要显示启动页，则进行埋点
// if (window.checkIsShowWelcome?.()) {
//   init()
// }

import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { getDeviceId } from '@/utils/device'

// 启动页埋点记录
async function init() {
  try {
    // 只有当欢迎页显示时才记录埋点
    const welcomeEl = document.getElementById('welcome')
    if (!welcomeEl || welcomeEl.style.display === 'none') {
      return
    }

    // 添加通用参数
    const commonParams = {
      deviceId: await getDeviceId(),
      proChannelCode: localStorage.getItem('uni-pro-channel-code') || 'prop',
      deviceType: localStorage.getItem('is-uni') === 'true' ? 1 : 0, // 根据 isApp 判断设备类型: 1-安卓 0-h5
      pointType: BURIAL_POINT_TYPE.PV_START_PAGE,
      type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_START_PAGE]
    }

    fetch((import.meta.env.VITE_API_BASE_URL || '/api') + 'pro/saveProBurialPointLog', {
      method: 'POST',
      body: JSON.stringify(commonParams),
      headers: {
        'content-type': 'application/json'
      }
    })
  } catch (error) {
    console.error('Failed to record welcome page burial point:', error)
  }
}

// 初始化埋点
init()
