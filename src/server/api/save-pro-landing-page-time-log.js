import { apiAdapter } from '@server/request/api-adapter'
import { getDeviceId } from '@/utils/device'

/**
 * 保存落地页停留时间日志
 * @param {Object} params - 请求参数
 * @param {number} [params.id] - 主键ID (首次进入为空)
 * @param {string} [params.deviceId] - 设备ID
 * @returns {Promise}
 */
export async function saveProLandingPageTimeLogApi(params) {
  // 添加通用参数
  const commonParams = {
    deviceId: await getDeviceId()
  }

  return apiAdapter(
    '/pro/saveProLandingPageTimeLog',
    {
      method: 'POST',
      data: { ...commonParams, ...params }
    },
    {
      path: 'save-pro-landing-page-time-log.js',
      params
    }
  )
}
