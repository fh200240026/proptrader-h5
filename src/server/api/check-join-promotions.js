import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

export function checkJoinPromotionsApi(data) {
  return apiAdapter(
    `/${API_PREFIX}/checkJoinPromotions`,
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
