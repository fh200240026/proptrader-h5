import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

export function createFreeTrialAccountApi(data) {
  return apiAdapter(
    `/${API_PREFIX}/createFreeTrialAccount`,
    {
      method: 'POST',
      data
    },
    {
      path: 'create-free-trial-account.js',
      params: data
    }
  )
}
