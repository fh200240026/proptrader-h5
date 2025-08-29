import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 获取复活弹窗推荐产品列表
export const getResetRecommendListApi = login => {
  const params = {}
  if (login) {
    params.login = login
  }

  return apiAdapter(
    `/${API_PREFIX}/reset/getRecommendList`,
    {
      method: 'GET',
      params
    },
    {
      path: 'get-reset-recommend-list.js',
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
      console.error('Expected an array for reset recommend list data, but got:', typeof data)
      return []
    }

    return data.map(item => ({
      challengeType: item.challengeType, // 挑战类型:0.2step 1.1step 3.instant 4.climber
      accountSize: item.accountSize, // 账户大小
      price: item.price, // 价格
      profitRatio: item.profitRatio, // 分润比例
      promotion: item.promotion, // 促销活动
      sort: item.sort, // 排序
      ...item
    }))
  } catch (error) {
    console.error('Error transforming reset recommend list data:', error)
    return []
  }
}
