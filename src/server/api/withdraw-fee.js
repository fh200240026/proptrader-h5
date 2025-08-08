import { apiAdapter } from '@server/request/api-adapter'

/**
 * 获取提现手续费金额
 * GET /user/funds/getWithdrawalFee
 */
export async function getWithdrawalFeeApi() {
  return apiAdapter(
    '/user/funds/getWithdrawalFee',
    {
      method: 'GET'
    },
    {
      path: 'withdraw-fee.js',
      delay: 500
    }
  )
}
// withdraw fee api
