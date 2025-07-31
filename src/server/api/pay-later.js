import { apiAdapter } from '@/server/request/api-adapter'

// 获取后付费账户详情
export const getPayLaterDetailApi = () => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/getPayLaterAccountGiveDetail`,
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
export const claimPayLaterAccountApi = accountSize => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/givePayLaterAccountV2`,
    {
      method: 'POST',
      data: { accountSize }
    },
    {
      path: 'pay-later-claim.js',
      delay: 300
    }
  ).then(response => ({
    data: {
      userClaimResult: response.data?.userGiveResult
    }
  }))
}

// 获取后付费账户领取记录列表
export const getPayLaterAccountGiveLogListApi = () => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/getPayLaterAccountGiveLogList`,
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
    const { giveTime = {}, userGiveState = 0, countDownSeconds = 0, accountSizeList = [] } = data

    // 将单个时间段转换为数组格式以兼容现有代码
    const mappedTimeList = [
      {
        timeCode: giveTime.timeCode || '',
        timePoint: giveTime.timePoint || '',
        accountBalance: giveTime.accountBalance,
        claimState: giveTime.giveState
      }
    ]

    // 从时间段获取accountBalance
    const accountBalance = giveTime.accountBalance

    // 直接从giveTime中获取giveState作为claimState
    const claimState = giveTime.giveState

    // 解析可选账户金额字符串
    const accountBalanceStr = giveTime.accountBalanceStr || ''
    const accountBalances = accountBalanceStr.split(',').map(Number)

    return {
      claimTimeList: mappedTimeList,
      userClaimState: userGiveState,
      accountBalance,
      countDownSeconds: Number(countDownSeconds),
      claimState, // 直接从giveTime中获取状态
      accountBalances, // 所有可选账户金额
      accountSizeList // 用户可领取的账户金额列表
    }
  } catch (error) {
    console.error('Error transforming pay later detail data:', error)
    return {
      claimTimeList: [],
      userClaimState: 0,
      accountBalance: '',
      accountBalances: [],
      accountSizeList: [],
      countDownSeconds: 0,
      remainNum: 0,
      claimState: 0
    }
  }
}
