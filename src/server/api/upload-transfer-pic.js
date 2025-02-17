import { apiAdapter } from '@/server/request/api-adapter'

/**
 * 上传转账截图
 * @param {Object} params - 请求参数
 * @param {number} params.amount - 金额
 * @param {string} params.transferScreenshot - 转账截图，多张英文逗号分割，最多3张
 * @param {number} params.ftmoChallengeOrderId - 订单ID
 * @returns {Promise<Object>} 上传结果
 */
export async function uploadTransferPicApi(params) {
  return apiAdapter(
    '/user/funds/uploadTransferPic',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'upload-transfer-pic.js',
      params,
      delay: 1000
    }
  )
}
