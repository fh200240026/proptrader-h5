import { apiAdapter } from '@/server/request/api-adapter'

/**
 * 更新账户弹窗状态
 * @param {Object} params - 请求参数
 * @param {string} params.login - 账户登录名
 * @returns {Promise}
 */
export function updatePopupApi(params) {
  return apiAdapter(
    '/ftmo/updatePopUp',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'update-popup.js',
      params
    }
  )
}
