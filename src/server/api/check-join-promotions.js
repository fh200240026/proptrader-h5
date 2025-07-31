import { apiAdapter } from '@/server/request/api-adapter'

export function checkJoinPromotionsApi(data) {
  return apiAdapter(
    '/${import.meta.env.VITE_API_PREFIX}/checkJoinPromotions',
    {
      method: 'POST',
      data
    },
    {
      path: 'check-join-promotions.js',
      params: data
    }
  )
}
