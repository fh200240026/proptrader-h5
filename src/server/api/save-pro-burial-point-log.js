import { apiAdapter } from '@server/request/api-adapter'

/**
 * 保存推广埋点日志
 * @param {Object} params - 请求参数
 * @param {string} [params.deviceId] - 设备ID
 * @param {string} [params.proChannelCode] - 推广渠道CODE
 * @param {number} [params.pointType] - 埋点类型:0.pv|访问,1.install|安装
 * @param {string} [params.remark] - 备注
 * @returns {Promise}
 */
export async function saveProBurialPointLogApi(params) {
  return apiAdapter(
    '/pro/saveProBurialPointLog',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'save-pro-burial-point-log.js',
      params
    }
  )
}
