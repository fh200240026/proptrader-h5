import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 保存埋点日志
 * @param {Object} params - 请求参数
 * @param {number} [params.pointType] - 埋点类型:
 * 10.FIRST1000_SHOW - 1000弹窗展示次数
 * 11.FIRST1000_CLICK - 1000弹窗点击次数
 * 20.FIRST2000_SHOW - 2000弹窗展示次数
 * 21.FIRST2000_CLICK - 2000弹窗点击次数
 * 30.FREE_TRAIL_SHOW - 免费试用弹窗展示次数
 * 31.FREE_TRAIL_CLICK - 免费试用弹窗点击次数
 * 40.BUY_ONE_GET_ONE_SHOW - 买一赠一弹窗展示次数
 * 41.BUY_ONE_GET_ONE_CLICK - 买一赠一弹窗点击次数
 * @param {string} [params.remark] - 备注
 * @returns {Promise}
 */
export async function saveBurialPointLogApi(params) {
  return apiAdapter(
    `/${API_PREFIX}/saveBurialPointLog`,
    {
      method: 'POST',
      data: params
    },
    {
      path: 'save-burial-point-log.js',
      params
    }
  )
}
