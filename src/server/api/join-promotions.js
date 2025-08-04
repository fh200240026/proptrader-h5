import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

export function joinPromotionsApi(data) {
  return apiAdapter(
    `/${API_PREFIX}/joinPromotions`,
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
