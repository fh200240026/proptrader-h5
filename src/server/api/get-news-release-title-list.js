import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取新闻发布标题列表
 * @param {Object} params
 * @param {string} params.variable - 路径变量参数
 * @returns {Promise}
 */
export const getNewsReleaseTitleListApi = params => {
  return apiAdapter(
    `/${API_PREFIX}/getNewsReleaseTitleList`,
    {
      method: 'GET',
      params
    },
    {
      path: 'get-news-release-title-list.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data),
    code: response.code,
    msg: response.msg
  }))
}

// 数据转换方法
const transformApiData = (data = []) => {
  console.log('data:transformApiData ', data)
  try {
    return data.map(item => ({
      newsReleaseId: String(item.newsReleaseId || '0'),
      title: item.title || '',
      coverUrl: item.coverUrl || '',
      dataTime: item.dataTime || ''
    }))
  } catch (error) {
    console.error('Error transforming news release title list data:', error)
    return []
  }
}
