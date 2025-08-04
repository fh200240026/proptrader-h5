import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取价格对比列表
 * @param {Object} params
 * @param {number} params.challengeType - 挑战类型：0.2步挑战，1.1步挑战，3.0步挑战，4.Climber
 * @param {number} params.accountSize - 账户类型
 * @returns {Promise<{
 *   code: string,
 *   msg: string,
 *   data: Array<{
 *     companyName: string,
 *     price: number
 *   }>
 * }>}
 */
export const getPriceCompareListApi = params => {
  return apiAdapter(
    `/${API_PREFIX}/getPriceCompareList`,
    {
      method: 'GET',
      params
    },
    {
      path: 'price-compare.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data),
    code: response.code,
    msg: response.msg
  }))
}

// 数据转换方法
const transformApiData = (data = []) => {
  try {
    return data.map(item => ({
      companyName: item.companyName || '',
      price: item.price || 0
    }))
  } catch (error) {
    console.error('Error transforming price compare data:', error)
    return []
  }
}
