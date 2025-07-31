import { apiAdapter } from '@/server/request/api-adapter'

export function createRealAccountApi(data) {
  return apiAdapter(
    '/${import.meta.env.VITE_API_PREFIX}/createRealAccount',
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
