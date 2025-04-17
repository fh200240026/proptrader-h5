import { apiAdapter } from '@/server/request/api-adapter'

// 获取账户列表V2数据
export const getAccountListV2Api = taskState => {
  const params = {}
  if (taskState !== undefined) {
    params.taskState = taskState
  }

  return apiAdapter(
    `/ftmo/accountListV2`,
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
      userName: item.userName || '',
      challengeType: item.challengeType,
      type: item.type || '',
      typeStr: item.typeStr || '',
      balance: item.balance,
      taskState: item.taskState || '',
      taskStateStr: item.taskStateStr || '',
      step: item.step,
      isNeedPopup: item.isNeedPopup,
      step1Login: item.step1Login || '',
      step1Target: item.step1Target,
      step1MinTradeDays: item.step1MinTradeDays,
      step1MaxDailyLoss: item.step1MaxDailyLoss,
      step1MaxLoss: item.step1MaxLoss,
      step2Login: item.step2Login || '',
      step2Target: item.step2Target,
      step2MinTradeDays: item.step2MinTradeDays,
      step2MaxDailyLoss: item.step2MaxDailyLoss,
      step2MaxLoss: item.step2MaxLoss,
      step3Login: item.step3Login || '',
      step3MaxDailyLoss: item.step3MaxDailyLoss,
      step3MaxLoss: item.step3MaxLoss,
      isPassStep: item.isPassStep || false,
      currentTradeDays: item.currentTradeDays,
      currentMaxDailyLoss: item.currentMaxDailyLoss,
      currentMaxLoss: item.currentMaxLoss,
      currentProfit: item.currentProfit,
      step1passTime: item.step1passTime || '',
      step2passTime: item.step2passTime || ''
    }))
  } catch (error) {
    console.error('Error transforming account list v2 data:', error)
    return []
  }
}
