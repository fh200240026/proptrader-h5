import { apiAdapter } from '@/server/request/api-adapter'

// 获取后付费账户详情
export const getPayLaterDetailApi = () => {
  return apiAdapter(
    `/ftmo/getPayLaterDetail`,
    {
      method: 'GET'
    },
    {
      path: 'pay-later.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 领取后付费账户
export const claimPayLaterAccountApi = (params = {}) => {
  return apiAdapter(
    `/ftmo/claimPayLaterAccount`,
    {
      method: 'POST',
      data: params
    },
    {
      path: 'pay-later-claim.js',
      delay: 300
    }
  ).then(response => ({
    data: response.data
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    const { claimTimeList = [], userClaimState = 0, countDownSeconds = 0, remainNum = 0 } = data

    const mappedTimeList = claimTimeList.map(item => ({
      timeCode: item.timeCode,
      timePoint: item.timePoint,
      accountBalance: item.accountBalance,
      claimState: item.claimState
    }))

    // 从第一个时间段获取accountBalance
    const accountBalance = mappedTimeList.length > 0 ? mappedTimeList[0].accountBalance : 2000

    return {
      claimTimeList: mappedTimeList,
      userClaimState,
      accountBalance,
      countDownSeconds: Number(countDownSeconds),
      remainNum
    }
  } catch (error) {
    console.error('Error transforming pay later detail data:', error)
    return {
      claimTimeList: [],
      userClaimState: 0,
      accountBalance: 2000,
      countDownSeconds: 0,
      remainNum: 0
    }
  }
}
