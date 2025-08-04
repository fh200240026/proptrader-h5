import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'
// 获取账户列表数据
export const getAccountListApi = () => {
  return apiAdapter(
    `/${API_PREFIX}/accountList`,
    {
      method: 'GET'
    },
    {
      path: 'account-list.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    const { billingCount = 0, list = [] } = data
    console.log('billingCount: ', billingCount)
    console.log('list: ', list)

    return {
      billingCount,
      list: list.map(item => {
        return {
          login: item.login || '',
          balance: item.balance || 0,
          expiredDateStr: item.expiredDateStr || '',
          taskState: item.taskState,
          taskStateStr: item.taskStateStr || '',
          type: item.type,
          typeStr: item.typeStr || '',
          showState: item.showState || '',
          shareState: item.shareState || '',
          step: item.step,
          isNeedPopup: item.isNeedPopup || 0,
          challengeType: item.challengeType
        }
      })
    }
  } catch (error) {
    console.error('Error transforming account list data:', error)
    return {
      billingCount: 0,
      list: []
    }
  }
}
