import { apiAdapter } from '@/server/request/api-adapter'

export function createRealAccountApi(data) {
  return apiAdapter(
    '/ftmo/createRealAccount',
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
