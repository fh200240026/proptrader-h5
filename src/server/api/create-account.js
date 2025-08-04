import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

export function createRealAccountApi(data) {
  return apiAdapter(
    `/${API_PREFIX}/createRealAccount`,
    {
      method: 'POST',
      data
    },
    {
      path: 'create-account.js',
      params: data
    }
  )
}
