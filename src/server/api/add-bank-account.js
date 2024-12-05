import { apiAdapter } from '@server/request/api-adapter'

/**
 * 添加银行账户
 * @param {Object} params - 请求参数
 * @param {string} params.type - 类型：'数字货币'|'银行卡'|'PerfectMoney账号'
 * @param {number} [params.currency] - 币种
 * @param {string} [params.bankName] - 银行名称
 * @param {string} [params.bankCode] - 银行编码
 * @param {string} [params.accountNo] - 银行账号
 * @param {string} [params.accountName] - 账户名称
 * @param {string} [params.usdtUrl] - 数字货币地址
 * @param {string} [params.ifsc] - IFSC，currency=2时必传
 * @returns {Promise<Object>} 添加结果
 */
export async function addBankAccountApi(params) {
  return apiAdapter(
    '/user/info/addBankAccount',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'add-bank-account.js',
      params,
      delay: 1000
    }
  )
}
