import { apiAdapter } from '@/server/request/api-adapter'

export function joinPromotionsApi(data) {
  return apiAdapter(
    '/ftmo/joinPromotions',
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
