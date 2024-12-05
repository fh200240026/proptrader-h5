// 定义需要使用 Service Worker 离线缓存的 API 列表
const offlineCacheApiList = [
  '/countryList'
  // 添加其他需要离线缓存的 API 路径
]

/**
 * 判断是否使用 Service Worker 离线缓存
 * @param {string} url - API 路径
 * @returns {boolean} 是否使用离线缓存
 */
export function shouldUseOfflineCache(url) {
  return offlineCacheApiList.includes(url)
}
