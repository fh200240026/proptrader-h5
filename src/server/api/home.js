import { apiAdapter } from '@/server/request/api-adapter'

// 获取首页数据
export const getHomeApi = () => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/home`,
    {
      method: 'GET'
    },
    {
      path: 'home.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    const { banners = [], msgs = [], coupons = {} } = data

    return {
      banners: banners.map(banner => ({
        picUrl: banner.picUrl,
        jumpType: banner.jumpType,
        url: banner.url
      })),
      msgs: msgs || [],
      coupons: {
        type: coupons.type,
        typeStr: coupons.typeStr,
        discountRate: coupons.discountRate,
        expirationTime: coupons.expirationTime,
        accountSize: coupons.accountSize,
        invitationLink: coupons.invitationLink,
        referralNum: coupons.referralNum,
        loyaltyNum: coupons.loyaltyNum,
        vipNum: coupons.vipNum
      }
    }
  } catch (error) {
    console.error('Error transforming home data:', error)
    return {
      banners: [],
      msgs: [],
      coupons: {
        type: '',
        typeStr: '',
        discountRate: 0,
        expirationTime: '',
        accountSize: 0,
        invitationLink: '',
        referralNum: 0,
        loyaltyNum: 0,
        vipNum: 0
      }
    }
  }
}

// 获取首页数据
export const getSystemMsgApi = () => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/getSystemMsg`,
    {
      method: 'GET'
    },
    {
      path: 'home.js',
      delay: 300
    }
  ).then(response => response)
}
