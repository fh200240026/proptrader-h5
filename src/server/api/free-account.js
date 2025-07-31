import { apiAdapter } from '@/server/request/api-adapter'

// 获取免费账户领取详情
export const getFreeAccountGiveDetailApi = () => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/getFreeAccountGiveDetail`,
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
    `/${import.meta.env.VITE_API_PREFIX}/getFreeAccountGiveLogList`,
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
export const giveFreeAccountApi = (params = {}) => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/giveFreeAccount`,
    {
      method: 'POST',
      data: params
    },
    {
      path: 'free-account-give.js',
      delay: 300
    }
  ).then(response => ({
    data: response.data
  }))
}

// 获取Prop邀请链接
export const getPropInviteLinkApi = () => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/getPropInviteLink`,
    {
      method: 'GET'
    },
    {
      path: 'prop-invite-link.js',
      delay: 300
    }
  ).then(response => ({
    data: response.data
  }))
}

// 获取Prop邀请用户列表
export const getPropInviteUserListApi = () => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/getPropInviteUserList`,
    {
      method: 'GET'
    },
    {
      path: 'prop-invite-user-list.js',
      delay: 300
    }
  ).then(response => ({
    data: response.data
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    const { giveTimeList = [], userGiveState = 0, countDownSeconds = 0, remainNum = 0 } = data

    const mappedTimeList = giveTimeList.map(item => ({
      timeCode: item.timeCode,
      timePoint: item.timePoint,
      accountBalance: item.accountBalance,
      giveState: item.giveState
    }))

    // 从第一个时间段获取accountBalance
    const accountBalance = mappedTimeList.length > 0 ? mappedTimeList[0].accountBalance : 500

    return {
      giveTimeList: mappedTimeList,
      userGiveState,
      accountBalance,
      countDownSeconds: Number(countDownSeconds),
      remainNum
    }
  } catch (error) {
    console.error('Error transforming free account give detail data:', error)
    return {
      giveTimeList: [],
      userGiveState: 0,
      accountBalance: 0,
      countDownSeconds: 0,
      remainNum: 0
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
