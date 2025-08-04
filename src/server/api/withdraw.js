import { apiAdapter } from '@server/request/api-adapter'
import { WITHDRAW_TYPE } from '@/constants/enums'
import { API_PREFIX } from '@/config'

/**
 * 发起提现
 * @param {Object} params - 请求参数
 * @param {WITHDRAW_TYPE} params.type - 类型：WITHDRAW_TYPE.REWARD(收益)|WITHDRAW_TYPE.COMMISSION(佣金)
 * @param {string} params.login - 当type=WITHDRAW_TYPE.REWARD时必传的账户登录ID
 * @returns {Promise<Object>} 提现结果
 */
export async function withdrawApi(params) {
  return apiAdapter(
    `/${API_PREFIX}/withdraw`,
    {
      method: 'POST',
      data: params
    },
    {
      path: 'withdraw.js',
      params,
      delay: 1000
    }
  )
}
