import { apiAdapter } from '@/server/request/api-adapter'

export function confirmPayApi(data) {
  return apiAdapter(
    '/${import.meta.env.VITE_API_PREFIX}/confirmPay',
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
