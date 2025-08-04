import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 获取佣金等级 V2
export const getCommissionLevelV2Api = () => {
  return apiAdapter(
    `/ib/${API_PREFIX}/getCommissionLevelV2`,
    {
      method: 'GET',
      headers: {
        'Accept-Language': 'zh-CN'
      }
    },
    {
      path: 'get-commission-level-v2.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response)
  }))
}

// 数据转换方法
const transformApiData = (response = {}) => {
  try {
    const { data = { thisMonthLevel: '', nextMonthLevel: '' } } = response
    return data
  } catch (error) {
    console.error('Error transforming commission level v2 data:', error)
    return { thisMonthLevel: '', nextMonthLevel: '' }
  }
}
