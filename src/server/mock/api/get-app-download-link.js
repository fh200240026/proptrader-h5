/**
 * 获取app下载链接的mock数据
 * @param {Object} params - 请求参数
 * @param {string} [params.proChannelCode] - 渠道编码
 * @returns {Object} 模拟的响应数据
 */
export default function getAppDownloadLinkMock(params = {}) {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: 'https://play.google.com/store/apps/details?id=com.vebson.proptrader'
  }
}

// 生成响应数据
export const getMockResponse = (params = {}) => {
  return getAppDownloadLinkMock(params)
}
