import { apiAdapter } from '@/server/request/api-adapter'

// 获取工单列表数据
export const ticketsGetLogApi = ({ page, limit }) => {
  return apiAdapter(
    `/tickets/getLog`,
    {
      method: 'GET',
      params: {
        page,
        limit
      }
    },
    {
      path: 'tickets-get-log.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response)
  }))
}

// 数据转换方法
const transformApiData = (response = {}) => {
  try {
    const { data = [], pageCount = 0, dataCount = 0 } = response
    return {
      list: data.map(item => ({
        requestNo: item.requestNo || '',
        describe: item.describe || '',
        replyContent: item.replyContent || '',
        state: item.state,
        stateStr: item.stateStr || '',
        createTime: item.createTime || '',
        updateTime: item.updateTime || '',
        ticketId: item.ticketId || null
      })),
      pageCount,
      dataCount
    }
  } catch (error) {
    console.error('Error transforming tickets log data:', error)
    return {
      list: [],
      pageCount: 0,
      dataCount: 0
    }
  }
}
