import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 获取我的优惠券列表数据
export const getMyCouponsApi = params => {
  return apiAdapter(
    `/${API_PREFIX}/getMyCoupons`,
    {
      method: 'GET',
      params
    },
    {
      path: 'get-my-coupons.js',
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
      pageCount,
      dataCount,
      data: data?.map(item => {
        // 计算优惠券显示文本
        let displayText = ''
        if (item.discountRate === 1) {
          displayText = 'Free'
        } else {
          // discountRate为0.85时表示15% OFF
          const offPercent = ((1 - (item.discountRate || 0)) * 100).toFixed(0)
          displayText = `${offPercent}% OFF`
        }

        return {
          id: item.id || 0,
          type: item.type || '',
          typeStr: item.typeStr || '',
          discountRate: item.discountRate || 0,
          challengeType: item.challengeType || 0,
          state: item.state,
          stateStr: item.stateStr || '',
          expirationTime: item.expirationTime || '',
          accountSize: item.accountSize || 0,
          overlayState: item.overlayState,
          overlayStateStr: item.overlayStateStr || '',
          applicableProduct: item.applicableProduct || '',
          displayText
        }
      })
    }
  } catch (error) {
    console.error('Error transforming my coupons data:', error)
    return {
      pageCount: 0,
      dataCount: 0,
      data: []
    }
  }
}
