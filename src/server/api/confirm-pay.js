import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

export function confirmPayApi(data) {
  return apiAdapter(
    `/${API_PREFIX}/confirmPay`,
    {
      method: 'POST',
      data
    },
    {
      path: 'confirm-pay.js',
      params: data
    }
  )
}
