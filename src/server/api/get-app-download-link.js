import { apiAdapter } from '@server/request/api-adapter'

/**
 * 获取app下载链接
 * @param {Object} params - 请求参数
 * @param {string} [params.proChannelCode] - 渠道编码
 * @returns {Promise<Object>} app下载链接
 */
export async function getAppDownloadLinkApi(params = {}) {
  return apiAdapter(
    '/pro/appDownloadLink',
    {
      method: 'GET',
      params
    },
    {
      path: 'get-app-download-link.js',
      delay: 1000,
      params
    }
  )
}
