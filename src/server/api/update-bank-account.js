import { apiAdapter } from '@server/request/api-adapter'

/**
 * 更新银行账户状态
 * @param {Object} params - 更新参数
 * @param {number} params.id - 银行账户ID
 * @param {string} params.state - 状态：'禁用'|'启用'
 * @returns {Promise<Object>} 更新结果
 */
export async function updateBankAccountApi(params) {
  return apiAdapter(
    '/user/info/updateBankAccount',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'update-bank-account.js',
      params,
      delay: 1000
    }
  )
}
