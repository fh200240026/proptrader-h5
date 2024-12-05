import request from '.'
import { shouldUseOfflineCache } from '@config/offline-cache-api'

/**
 * API 适配器
 * @param {string} url - API 路径
 * @param {Object} options - 请求配置
 * @param {Object} mockConfig - mock 配置
 * @param {string} mockConfig.path - mock 数据模块路径
 * @param {string} mockConfig.method - mock 数据导出函数 (默认为 getMockResponse)
 * @param {Object} mockConfig.params - 请求参数
 * @param {number} [mockConfig.delay=500] - 模拟延迟时间(ms)
 * @returns {Promise}
 */
export const apiAdapter = async (url, options = {}, mockConfig) => {
  // 只有在满足所有 mock 条件时才使用 mock 数据
  const shouldUseMock = import.meta.env.VITE_API_MODE === 'mock' && mockConfig?.path
  console.log('shouldUseMock: ', shouldUseMock)
  if (shouldUseMock) {
    try {
      // 动态导入 mock 数据，使用相对路径
      const mockModule = await import(/* @vite-ignore */ `/src/server/mock/api/${mockConfig.path}`)
      console.log('mockModule: ', mockModule)

      // 检查 mockConfig.method 函数是否存在
      const mockMethod = mockConfig.method ?? mockModule.getMockResponse
      console.log('mockMethod: ', mockMethod)
      if (typeof mockMethod !== 'function') {
        throw new Error('mockMethod function not found in mock module')
      }

      // 模拟网络延迟
      const delayTime = mockConfig.delay ?? 500
      await _delay(delayTime)
      // 调用 mock 函数获取数据
      const mockResponse = await mockMethod(mockConfig.params)
      console.log('mockConfig.params: ', mockConfig.params)
      console.log('mockResponse: ', mockResponse)

      if (!mockResponse) {
        throw new Error('Mock data is empty')
      }

      return mockResponse
      // 确保返回的数据格式与接口一致
      //   return {
      //     code: 200,
      //     data: mockResponse.data || mockResponse
      //   }
    } catch (error) {
      console.error('Failed to load mock data:', error)
    }
  }

  // 检查是否应该使用 Service Worker 离线缓存
  if (shouldUseOfflineCache(url)) {
    if (navigator.onLine) {
      // 在线时不使用离线缓存
      return request({
        url,
        ...options
      })
    } else {
      // 离线时使用 Service Worker 缓存
      const offlineCachedResponse = await getOfflineCachedResponse(url)
      if (offlineCachedResponse) {
        return offlineCachedResponse
      }
    }
  }

  // 默认使用接口请求
  return request({
    url,
    ...options
  })
}

// Service Worker 离线缓存获取方法
async function getOfflineCachedResponse(url) {
  try {
    const cache = await caches.open('sw-offline-api-cache')
    const response = await cache.match(url)
    if (response) {
      return response.json()
    }
  } catch (error) {
    console.error('Failed to get offline cached response:', error)
  }
  return null
}

export default apiAdapter
