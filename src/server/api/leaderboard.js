import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取排行榜数据
 * @param {Object} params - 请求参数
 * @param {string} [params.accountSize] - 账户规模
 * @returns {Promise}
 */
export async function getLeaderboardApi(params = {}) {
  return apiAdapter(
    `/${API_PREFIX}/getLeaderboard`,
    {
      method: 'GET',
      params
    },
    {
      path: 'leaderboard.js',
      params
    }
  )
}

/**
 * 将 API 返回的数据转换为前端所需格式
 * @param {Object} data - API 返回的数据
 * @returns {Array} 转换后的数据
 */
export function transformLeaderboard(data = []) {
  try {
    if (!Array.isArray(data)) {
      return []
    }

    return data.map(item => ({
      ranking: item.ranking || 0,
      name: item.name || '',
      avatar: item.avatar || '',
      profit: item.profit || 0,
      equity: item.equity || 0,
      accountSize: item.accountSize || 0,
      gain: item.gain || 0,
      country: {
        code: item.countryCode || '',
        nameEn: item.countryNameEn || '',
        nameZh: item.countryNameZh || ''
      }
    }))
  } catch (error) {
    console.error('transformLeaderboard error: ', error)
    return []
  }
}

/**
 * 获取排行榜数据并转换格式
 * @param {Object} params - 请求参数
 * @returns {Promise<Array>}
 */
export async function getLeaderboardDataApi(params) {
  console.log('Fetching leaderboard data with params:', params)
  const result = await getLeaderboardApi(params)
  console.log('API result:', result)
  const transformedData = transformLeaderboard(result?.data)
  console.log('Transformed data:', transformedData)
  return transformedData
}
