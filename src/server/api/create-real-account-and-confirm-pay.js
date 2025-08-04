import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

export function createRealAccountAndConfirmPayApi(data) {
  return apiAdapter(
    `/${API_PREFIX}/createRealAccountAndConfirmPay`,
    {
      method: 'POST',
      data
    },
    {
      path: 'create-real-account-and-confirm-pay.js',
      params: data
    }
  )
}
