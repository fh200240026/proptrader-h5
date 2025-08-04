import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'
/**
 * 查询可提现的Prop trader账户
 * @returns {Promise<Object>} 可提现账户列表
 */
export async function withdrawablePropAccountApi() {
  return apiAdapter(
    `/${API_PREFIX}/withdrawablePropAccount`,
    {
      method: 'GET'
    },
    {
      path: 'withdrawable-prop-account.js',
      delay: 1000
    }
  )
}
