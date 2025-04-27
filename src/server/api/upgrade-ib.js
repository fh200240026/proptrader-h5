import { apiAdapter } from '@server/request/api-adapter'

/**
 * 升级为IB
 * @returns {Promise<Object>} 升级结果
 */
export async function upgradeIbApi() {
  return apiAdapter(
    '/user/info/upgradeIB',
    {
      method: 'POST'
    },
    {
      path: 'upgrade-ib.js',
      delay: 1000
    }
  )
}
