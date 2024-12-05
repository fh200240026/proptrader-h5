import { apiAdapter } from '@/server/request/api-adapter'

/**
 * 获取下载链接
 * @returns {Promise<{ios: string, android: string, windows: string, mac: string}>}
 */
export const getDownloadLinkApi = () => {
  return apiAdapter(
    `/user/download/getLink`,
    {
      method: 'GET'
    },
    {
      path: 'get-download-link.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    const { ios = '', android = '', windows = '', mac = '' } = data
    return {
      ios,
      android,
      windows,
      mac
    }
  } catch (error) {
    console.error('Error transforming download link data:', error)
    return {
      ios: '',
      android: '',
      windows: '',
      mac: ''
    }
  }
}
