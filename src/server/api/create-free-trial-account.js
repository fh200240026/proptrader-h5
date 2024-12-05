import { apiAdapter } from '@/server/request/api-adapter'

export function createFreeTrialAccountApi(data) {
  return apiAdapter(
    '/ftmo/createFreeTrialAccount',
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
