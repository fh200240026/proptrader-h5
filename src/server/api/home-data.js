import { apiAdapter } from '@server/request/api-adapter'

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
 *     }>
 *   }
 * }>}
 */
export async function getHomeDataApi() {
  return apiAdapter(
    '/ftmo/homeData',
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
      pcVideoData = []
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
      pcVideoData: []
    }
  }
}
