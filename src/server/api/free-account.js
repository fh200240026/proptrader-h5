import { apiAdapter } from '@/server/request/api-adapter'

// 获取免费账户领取详情
export const getFreeAccountGiveDetailApi = () => {
  return apiAdapter(
    `/ftmo/getFreeAccountGiveDetail`,
    {
      method: 'GET'
    },
    {
      path: 'free-account.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 获取免费账户领取记录列表
export const getFreeAccountGiveLogListApi = () => {
  return apiAdapter(
    `/ftmo/getFreeAccountGiveLogList`,
    {
      method: 'GET'
    },
    {
      path: 'free-account-give-log.js',
      delay: 300
    }
  ).then(response => ({
    data: transformGiveLogData(response.data)
  }))
}

// 领取免费账户
export const giveFreeAccountApi = timeCode => {
  return apiAdapter(
    `/ftmo/giveFreeAccount`,
    {
      method: 'POST',
      data: { timeCode }
    },
    {
      path: 'free-account-give.js',
      delay: 300
    }
  ).then(response => ({
    data: response.data
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    const {
      giveTimeList = [],
      userGiveState = 0,
      accountBalance = 500,
      countDownSeconds = 0
    } = data

    return {
      giveTimeList: giveTimeList.map(item => ({
        timeCode: item.timeCode || '',
        timePoint: item.timePoint || '',
        accountBalance: item.accountBalance || 0,
        remainNum: item.remainNum || 0,
        giveState: item.giveState || 0
      })),
      userGiveState,
      accountBalance,
      countDownSeconds
    }
  } catch (error) {
    console.error('Error transforming free account give detail data:', error)
    return {
      giveTimeList: [],
      userGiveState: 0,
      accountBalance: 500,
      countDownSeconds: 0
    }
  }
}

// 领取记录数据转换方法
const transformGiveLogData = (data = []) => {
  try {
    return data.map(item => ({
      accountBalance: item.accountBalance || 500,
      vebsonUserName: item.vebsonUserName || 'Unknown',
      createTime: item.createTime || ''
    }))
  } catch (error) {
    console.error('Error transforming free account give log data:', error)
    return []
  }
}
