import { apiAdapter } from '@/server/request/api-adapter'

export function confirmPayApi(data) {
  return apiAdapter(
    '/ftmo/confirmPay',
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
