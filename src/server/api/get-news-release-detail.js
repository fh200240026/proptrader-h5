import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取新闻发布详情
 * @param {Object} params
 * @param {string} params.variable - 路径变量参数
 * @param {number} params.newsReleaseId - 新闻ID
 * @returns {Promise}
 */
export const getNewsReleaseDetailApi = params => {
  return apiAdapter(
    `/${API_PREFIX}/getNewsReleaseDetail`,
    {
      method: 'GET',
      params
    },
    {
      path: 'get-news-release-detail.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data),
    code: response.code,
    msg: response.msg
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    return {
      newsReleaseId: String(data.newsReleaseId || '0'),
      title: data.title || '',
      author: data.author || '',
      content: data.content || '',
      dataTime: data.dataTime || '',
      status: data.status
    }
  } catch (error) {
    console.error('Error transforming news release detail data:', error)
    return {}
  }
}
