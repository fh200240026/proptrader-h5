import { apiAdapter } from '@/server/request/api-adapter'

// 获取IB推广员基本信息（包含邀请码）
export const getIBBaseInfoApi = () => {
  return apiAdapter(
    `/ib/home/baseInfo`,
    {
      method: 'GET'
    },
    {
      path: 'ib-base-info.js',
      delay: 300
    }
  )
}

// 数据转换方法
export const transformIBBaseInfoData = (data = {}) => {
  try {
    if (!data) {
      return null
    }

    return {
      rebateAccount: data.rebateAccount,
      balance: data.balance,
      totalCommission: data.totalCommission,
      invitationCode: data.invitationCode,
      invitationLink: data.invitationLink,
      ibType: data.ibType,
      ibTypeStr: data.ibTypeStr,
      ibLevel: data.ibLevel,
      popUpsUrl: data.popUpsUrl,
      popUpsList: data.popUpsList
    }
  } catch (error) {
    console.error('Error transforming IB base info data:', error)
    return null
  }
}
