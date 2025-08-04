import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 获取账户列表V2数据
export const getAccountListV2Api = taskState => {
  const params = {}
  if (taskState !== undefined) {
    params.taskState = taskState
  }

  return apiAdapter(
    `/${API_PREFIX}/accountListV2`,
    {
      method: 'GET',
      params
    },
    {
      path: 'account-list-v2.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = []) => {
  try {
    if (!Array.isArray(data)) {
      console.error('Expected an array for account list v2 data, but got:', typeof data)
      return []
    }

    return data.map(item => ({
      ...item
    }))
  } catch (error) {
    console.error('Error transforming account list v2 data:', error)
    return []
  }
}
