import { apiAdapter } from '@/server/request/api-adapter'

export function createRealAccountAndConfirmPayApi(data) {
  return apiAdapter(
    '/${import.meta.env.VITE_API_PREFIX}/createRealAccountAndConfirmPay',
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
