import { apiAdapter } from '@/server/request/api-adapter'

export function createFreeTrialAccountApi(data) {
  return apiAdapter(
    '/${import.meta.env.VITE_API_PREFIX}/createFreeTrialAccount',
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
