import { apiAdapter } from '@/server/request/api-adapter'

/**
 * 获取提现记录
 * @param {Object} params - 请求参数
 * @param {number} params.page - 页码
 * @param {number} params.limit - 每页条数
 * @returns {Promise<Object>} 提现记录列表
 */
export const withdrawLogApi = params => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/withdrawLog`,
    {
      method: 'GET',
      params
    },
    {
      path: 'withdraw-log.js',
      params,
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response)
  }))
}

// 数据转换方法
const transformApiData = (response = {}) => {
  try {
    const { code, msg, pageCount = 0, dataCount = 0, data = [] } = response

    return {
      code,
      msg,
      pageCount,
      dataCount,
      data: data.map(item => ({
        id: item.id || '',
        login: item.login || '',
        type: item.type ?? '',
        typeStr: item.typeStr || '',
        amount: item.amount || 0,
        state: item.state,
        stateStr: item.stateStr || '',
        createTime: item.createTime || '',
        updateTime: item.updateTime || ''
      }))
    }
  } catch (error) {
    console.error('Error transforming withdraw log data:', error)
    return {
      code: '9999',
      msg: 'Error transforming data',
      pageCount: 0,
      dataCount: 0,
      data: []
    }
  }
}

export const getPayoutCertificate = params => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/getPayoutCertificate`,
    {
      method: 'GET',
      params
    },
    {
      path: 'withdraw-log.js',
      params,
      delay: 300
    }
  ).then(response => ({
    data: response
  }))
}
