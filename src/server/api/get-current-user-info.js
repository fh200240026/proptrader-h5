import { apiAdapter } from '@/server/request/api-adapter'
import defaultAvatar from '@images/avatar.png'

// 获取当前登录用户信息
export const getCurrentUserInfoApi = () => {
  return apiAdapter(
    `/user/getCurrentUserInfo`,
    {
      method: 'GET',
      headers: {
        'Accept-Language': 'zh-CN'
      }
    },
    {
      path: 'get-current-user-info.js',
      delay: 300
    }
  ).then(response => ({
    data: transformUserData(response.data)
  }))
}

// 数据转换方法
const transformUserData = (data = {}) => {
  try {
    if (!data) {
      return null
    }

    return {
      username: data.userName,
      avatar: data.avatar || defaultAvatar,
      type: data.type,
      walletBalance: data.walletBalance,
      bonusBalance: data.bonusBalance,
      infoCompleteProgress: data.infoCompleteProgress,
      rebateAccount: data.rebateAccount,
      balance: data.balance,
      forexPips: data.forexPips,
      indicesPips: data.indicesPips,
      stockPips: data.stockPips,
      goldPips: data.goldPips,
      showCashback: data.showCashback,
      transferState: data.transferState,
      pamState: data.pamState,
      country: data.country,
      ftmoState: data.ftmoState,
      netDepositState: data.netDepositState,
      ibType: data.ibType,
      bonusRate: data.bonusRate,
      showIbIntroduce: data.showIbIntroduce,
      hasBoughtChallenge: data.hasBoughtChallenge
    }
  } catch (error) {
    console.error('Error transforming user data:', error)
    return null
  }
}
