import { apiAdapter } from '@/server/request/api-adapter'

// 获取后付费账户详情
export const getPayLaterDetailApi = () => {
  return apiAdapter(
    `/ftmo/getPayLaterAccountGiveDetail`,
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
    `/ftmo/givePayLaterAccount`,
    {
      method: 'POST',
      data: params
    },
    {
      path: 'pay-later-claim.js',
      delay: 300
    }
  ).then(response => ({
    data: {
      userClaimResult: response.data?.userGiveResult || 0
    }
  }))
}

// 获取后付费账户领取记录列表
export const getPayLaterAccountGiveLogListApi = () => {
  return apiAdapter(
    `/ftmo/getPayLaterAccountGiveLogList`,
    {
      method: 'GET'
    },
    {
      path: 'pay-later-give-log-list.js',
      delay: 300
    }
  ).then(response => ({
    data: response.data || []
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    const { giveTime = {}, userGiveState = 0, countDownSeconds = 0 } = data

    // 将单个时间段转换为数组格式以兼容现有代码
    const mappedTimeList = [
      {
        timeCode: giveTime.timeCode || '',
        timePoint: giveTime.timePoint || '',
        accountBalance: giveTime.accountBalance || 2000,
        claimState: giveTime.giveState || 0
      }
    ]

    // 从时间段获取accountBalance
    const accountBalance = giveTime.accountBalance || 2000

    // 直接从giveTime中获取giveState作为claimState
    const claimState = giveTime.giveState !== undefined ? giveTime.giveState : 0

    return {
      claimTimeList: mappedTimeList,
      userClaimState: userGiveState,
      accountBalance,
      countDownSeconds: Number(countDownSeconds),
      remainNum: 0, // 由于新接口没有这个字段，设置默认值
      claimState // 直接从giveTime中获取状态
    }
  } catch (error) {
    console.error('Error transforming pay later detail data:', error)
    return {
      claimTimeList: [],
      userClaimState: 0,
      accountBalance: 2000,
      countDownSeconds: 0,
      remainNum: 0,
      claimState: 0
    }
  }
}
