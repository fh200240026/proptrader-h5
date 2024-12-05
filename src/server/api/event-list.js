import { apiAdapter } from '@/server/request/api-adapter'

/**
 * 获取促销活动列表
 * @param {Object} params
 * @param {number} params.page - 页码
 * @param {number} params.limit - 每页条数
 * @returns {Promise}
 */
export const getEventListApi = params => {
  return apiAdapter(
    '/ftmo/eventList',
    {
      method: 'GET',
      params
    },
    {
      path: 'event-list.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data),
    pageCount: response.pageCount,
    dataCount: response.dataCount
  }))
}

// 数据转换方法
const transformApiData = (data = []) => {
  try {
    return data.map(item => ({
      promotionName: item.promotionName || '',
      startTime: item.startTime || '',
      startTimeStr: item.startTimeStr || '',
      endTime: item.endTime || '',
      endTimeStr: item.endTimeStr || '',
      balance: item.balance || 0,
      picUrl: item.picUrl || '',
      content: item.content || ''
    }))
  } catch (error) {
    console.error('Error transforming event list data:', error)
    return []
  }
}
