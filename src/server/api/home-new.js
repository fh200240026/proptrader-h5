import { apiAdapter } from '@server/request/api-adapter'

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
    '/ftmo/home',
    {
      method: 'GET'
    },
    {
      path: 'home-new.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    const { banners = [], popUps = [] } = data

    return {
      banners: banners.map(banner => ({
        picUrl: banner.picUrl,
        jumpType: banner.jumpType,
        url: banner.url,
        id: banner.id
      })),
      popUps: popUps || []
    }
  } catch (error) {
    console.error('Error transforming home new data:', error)
    return {
      banners: [],
      popUps: []
    }
  }
}
