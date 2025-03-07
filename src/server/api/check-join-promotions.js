import { apiAdapter } from '@/server/request/api-adapter'

export function checkJoinPromotionsApi(data) {
  return apiAdapter(
    '/ftmo/checkJoinPromotions',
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
