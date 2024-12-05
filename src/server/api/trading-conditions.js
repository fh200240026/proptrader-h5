import { apiAdapter } from '@server/request/api-adapter'

/**
 * 获取交易条件配置
 * @returns {Promise}
 */
export async function getTradingConditionsApi() {
  return apiAdapter(
    '/tradingConditions',
    {
      method: 'GET'
    },
    {
      path: 'trading-conditions.js'
    }
  )
}

/**
 * 将 API 返回的数据转换为前端所需格式
 * @param {Object} data - API 返回的数据
 * @returns {Object} 转换后的数据
 */
export function transformTradingConditions(data = {}) {
  try {
    const { balanceOptions = [], conditionsMap = {}, dialogContents = {} } = data
    if (!balanceOptions.length || !Object.keys(conditionsMap).length) {
      return {
        options: [],
        conditionsMap: {},
        dialogContents: {}
      }
    }

    return {
      options: balanceOptions.map(item => ({
        value: `${item.amount} USD`,
        key: item.amount.toString(),
        tag: item.tag
      })),
      conditionsMap: Object.entries(conditionsMap).reduce((acc, [key, value]) => {
        acc[key] = {
          fees: value.fees || [],
          profitTarget: value.profitTarget || [],
          maxDailyLoss: value.maxDailyLoss || []
        }
        return acc
      }, {}),
      dialogContents
    }
  } catch (error) {
    console.error('transformTradingConditions error: ', error)
    return { options: [], conditionsMap: {}, dialogContents: {} }
  }
}

/**
 * 获取交易条件配置并转换格式
 * @returns {Promise<Object>}
 */
export async function getTradingConditionsDataApi() {
  const result = await getTradingConditionsApi()
  return transformTradingConditions(result?.data)
}
