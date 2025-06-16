import { apiAdapter } from '@server/request/api-adapter'

/**
 * 获取关于我们
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function getAboutUs() {
  return apiAdapter(
    '/aboutUs',
    {
      method: 'GET'
    },
    {
      path: 'support.js',
      delay: 2000
    }
  )
}

/**
 * 获取我的工单
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function getTickets(params) {
  return apiAdapter(
    '/tickets/getLog',
    {
      method: 'GET',
      params
    },
    {
      path: 'support.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 添加我的工单
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function addTickets(params) {
  return apiAdapter(
    '/tickets/create',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'support.js',
      params,
      delay: 2000
    }
  )
}
