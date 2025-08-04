import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 创建工单
 * @param {Object} params - 请求参数
 * @param {string} params.describe - 工单描述
 * @returns {Promise<Object>} 创建结果
 */
export async function ticketsCreateApi(params) {
  return apiAdapter(
    `/${API_PREFIX}/tickets/create`,
    {
      method: 'POST',
      data: params
    },
    {
      path: 'tickets-create.js',
      params,
      delay: 1000
    }
  )
}

/**
 * 已读工单
 * @param {Object} params - 请求参数
 * @param {string} params.describe - 工单描述
 * @returns {Promise<Object>} 创建结果
 */
export async function ticketsReadApi(params) {
  return apiAdapter(
    `/${API_PREFIX}/ticketReadStatus`,
    {
      method: 'POST',
      data: params
    },
    {
      path: 'tickets-create.js',
      params,
      delay: 1000
    }
  )
}
