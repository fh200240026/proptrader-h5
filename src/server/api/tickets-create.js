import { apiAdapter } from '@server/request/api-adapter'

/**
 * 创建工单
 * @param {Object} params - 请求参数
 * @param {string} params.describe - 工单描述
 * @returns {Promise<Object>} 创建结果
 */
export async function ticketsCreateApi(params) {
  return apiAdapter(
    '/tickets/create',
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
    '/${import.meta.env.VITE_API_PREFIX}/ticketReadStatus',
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
