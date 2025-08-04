import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 社交媒体类型映射 - 根据实际接口数据
const SOCIAL_MEDIA_TYPE_MAP = {
  0: 'x',
  1: 'discord',
  2: 'facebook',
  3: 'instagram',
  4: 'tiktok',
  5: 'linkedin',
  6: 'youtube'
}

/**
 * 获取首页详细数据
 * @returns {Promise<{
 *   code: string,
 *   msg: string,
 *   data: {
 *     headData: Array<{
 *       name: string,
 *       countryCode: string,
 *       payout: number,
 *       picUrl: string,
 *       videoUrl: string,
 *       score: number,
 *       dataContent: string
 *     }>,
 *     videoData: Array<{
 *       name: string,
 *       countryCode: string,
 *       payout: number,
 *       picUrl: string,
 *       videoUrl: string,
 *       score: number,
 *       dataContent: string
 *     }>,
 *     productData: Array<{
 *       name: string,
 *       countryCode: string,
 *       payout: number,
 *       picUrl: string,
 *       videoUrl: string,
 *       score: number,
 *       dataContent: string
 *     }>,
 *     evaluateData: Array<{
 *       name: string,
 *       countryCode: string,
 *       payout: number,
 *       picUrl: string,
 *       videoUrl: string,
 *       score: number,
 *       dataContent: string
 *     }>,
 *     payoutData: Array<{
 *       name: string,
 *       countryCode: string,
 *       payout: number,
 *       payoutTime: string,
 *       picUrl: string,
 *       trxHash: string
 *     }>,
 *     pcVideoData: Array<{
 *       name: string,
 *       countryCode: string,
 *       payout: number,
 *       picUrl: string,
 *       videoUrl: string,
 *       score: number,
 *       dataContent: string,
 *       socialMediaLogo: string
 *     }>,
 *     socialMediaData: Array<{
 *       type: number,
 *       link: string,
 *       name?: string,
 *       platform?: string
 *     }>
 *   }
 * }>}
 */
export async function getHomeDataApi() {
  return apiAdapter(
    `/${API_PREFIX}/homeData`,
    {
      method: 'POST'
    },
    {
      path: 'home-data.js',
      delay: 300
    }
  ).then(response => {
    console.log('getHomeDataApi response:', response)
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
      headData = [],
      videoData = [],
      productData = [],
      evaluateData = [],
      payoutData = [],
      pcVideoData = [],
      socialMediaData = []
    } = data

    const result = {
      headData: headData.map(item => ({
        name: item.name || '',
        countryCode: item.countryCode || '',
        payout: item.payout || 0,
        picUrl: item.picUrl || '',
        videoUrl: item.videoUrl || '',
        score: item.score || 0,
        dataContent: item.dataContent || ''
      })),
      videoData: videoData.map(item => ({
        name: item.name || '',
        countryCode: item.countryCode || '',
        payout: item.payout || 0,
        picUrl: item.picUrl || '',
        videoUrl: item.videoUrl || '',
        score: item.score || 0,
        dataContent: item.dataContent || ''
      })),
      productData: productData.map(item => ({
        name: item.name || '',
        countryCode: item.countryCode || '',
        payout: item.payout || 0,
        picUrl: item.picUrl || '',
        videoUrl: item.videoUrl || '',
        score: item.score || 0,
        dataContent: item.dataContent || ''
      })),
      evaluateData: evaluateData.map(item => ({
        name: item.name || '',
        countryCode: item.countryCode || '',
        payout: item.payout || 0,
        picUrl: item.picUrl || '',
        videoUrl: item.videoUrl || '',
        score: item.score || 0,
        dataContent: item.dataContent || '',
        socialMediaLogo: item.socialMediaLogo || ''
      })),
      payoutData: payoutData.map(item => ({
        name: item.name || '',
        countryCode: item.countryCode || '',
        payout: item.payout || 0,
        payoutTime: item.payoutTime || '',
        picUrl: item.picUrl || '',
        trxHash: item.trxHash || ''
      })),
      pcVideoData: pcVideoData.map(item => ({
        name: item.name || '',
        countryCode: item.countryCode || '',
        payout: item.payout || 0,
        picUrl: item.picUrl || '',
        videoUrl: item.videoUrl || '',
        score: item.score || 0,
        dataContent: item.dataContent || '',
        socialMediaLogo: item.socialMediaLogo || ''
      })),
      socialMediaData: socialMediaData.map(item => ({
        type: item.type || 0,
        link: item.link || '',
        name: getSocialMediaName(item.type),
        platform: getSocialMediaPlatform(item.type)
      }))
    }
    console.log('transformApiData output:', result)
    return result
  } catch (error) {
    console.error('Error transforming home data:', error)
    return {
      headData: [],
      videoData: [],
      productData: [],
      evaluateData: [],
      payoutData: [],
      pcVideoData: [],
      socialMediaData: []
    }
  }
}

// 获取社交媒体名称
const getSocialMediaName = type => {
  const nameMap = {
    0: 'X', // type 0 -> X
    1: 'Discord', // type 1 -> Discord
    2: 'Facebook', // type 2 -> Facebook
    3: 'Instagram', // type 3 -> Instagram
    4: 'TikTok', // type 4 -> TikTok
    5: 'LinkedIn', // type 5 -> LinkedIn
    6: 'YouTube' // type 6 -> YouTube
  }
  return nameMap[type] || 'Unknown'
}

// 获取社交媒体平台标识
const getSocialMediaPlatform = type => {
  return SOCIAL_MEDIA_TYPE_MAP[type] || 'unknown'
}
