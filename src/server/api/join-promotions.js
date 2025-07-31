import { apiAdapter } from '@/server/request/api-adapter'

export function joinPromotionsApi(data) {
  return apiAdapter(
    '/${import.meta.env.VITE_API_PREFIX}/joinPromotions',
    {
      method: 'POST',
      data
    },
    {
      path: 'join-promotions.js',
      params: data
    }
  )
}
