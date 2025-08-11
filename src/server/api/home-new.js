import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取首页数据(新版)
 * @returns {Promise<{
 *   code: string,
 *   msg: string,
 *   data: {
 *     banners: Array<{
 *       picUrl: string,
 *       jumpType: number,
 *       url: string,
 *       id: number
 *     }>,
 *     popUps: Array<string>
 *   }
 * }>}
 */
export async function getHomeNewApi() {
  return apiAdapter(
    `/${API_PREFIX}/home`,
    {
      method: 'GET'
    },
    {
      path: 'home-new.js',
      delay: 300
    }
  ).then(response => {
    console.log('getHomeNewApi response:', response)
    return {
      data: transformApiData(response.data)
    }
  })
}

// 数据转换方法
const transformApiData = (data = {}) => {
  console.log('transformApiData input:', data)
  try {
    const {
      banners = [],
      popUps = [],
      couponCount = 0,
      unParticipateCount = 0,
      combineCoupons = [],
      promotionsLogId,
      firstPrice = 0,
      ftmoChallengeOrderId = '',
      secondaryBanners = [],
      payLaterAccountList = []
    } = data

    const result = {
      banners: banners?.map(banner => ({
        picUrl: banner.picUrl,
        jumpType: banner.jumpType,
        url: banner.url,
        id: banner.id
      })),
      // popUps: popUps || [],
      popUps: ['first1000'],
      unParticipateCount: unParticipateCount || 0,
      couponCount: couponCount || 0,
      totalCount: (unParticipateCount || 0) + (couponCount || 0),
      combineCoupons: combineCoupons || [],
      promotionsLogId: promotionsLogId,
      ftmoChallengeOrderId: ftmoChallengeOrderId,
      firstPrice,
      secondaryBanners: secondaryBanners?.map(banner => ({
        picUrl: banner.picUrl,
        jumpType: banner.jumpType,
        url: banner.url,
        id: banner.id
      })),
      payLaterAccountList: payLaterAccountList || []
    }
    console.log('transformApiData output:', result)
    return result
  } catch (error) {
    console.error('Error transforming home new data:', error)
    return {
      banners: [],
      popUps: [],
      couponCount: 0,
      unParticipateCount: 0,
      totalCount: 0,
      combineCoupons: [],
      firstPrice: 0,
      secondaryBanners: [],
      payLaterAccountList: []
    }
  }
}
