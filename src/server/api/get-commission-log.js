import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 获取佣金记录
export const getCommissionLogApi = params => {
  return apiAdapter(
    `/ib/${API_PREFIX}/getCommissionLogV2`,
    {
      method: 'GET',
      params
    },
    {
      path: 'get-commission-log.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response)
  }))
}

// 数据转换方法
const transformApiData = (response = {}) => {
  try {
    const {
      data = {
        salesNum: 0,
        salesAmount: 0,
        inviteNum: 0,
        data: {
          pageCount: 0,
          dataCount: 0,
          data: []
        }
      }
    } = response

    return {
      salesNum: data.salesNum || 0,
      salesAmount: data.salesAmount || 0,
      inviteNum: data.inviteNum || 0,
      pageCount: data.data?.pageCount || 0,
      dataCount: data.data?.dataCount || 0,
      records: (data.data?.data || []).map(item => ({
        email: item.email || '',
        productBalance: item.productBalance || 0,
        billAmount: item.billAmount || 0,
        commission: item.commission || 0,
        commissionRate: item.commissionRate || 0,
        createTime: item.createTime || '',
        type: item.type || 0
      }))
    }
  } catch (error) {
    console.error('Error transforming commission log data:', error)
    return {
      salesNum: 0,
      salesAmount: 0,
      inviteNum: 0,
      pageCount: 0,
      dataCount: 0,
      records: []
    }
  }
}
