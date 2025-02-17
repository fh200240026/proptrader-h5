// 模拟首页数据成功响应
export const mockHomeNewResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: {
    banners: [
      {
        picUrl: 'https://example.com/banner1.jpg',
        jumpType: 0,
        url: '/account/add-challenge',
        id: 1
      },
      {
        picUrl: 'https://example.com/banner2.jpg',
        jumpType: 1,
        url: 'https://example.com/promotion',
        id: 2
      }
    ],
    popUps: ['free1000', 'first2000', 'freeTrail', 'buyOneGetOne']
  }
}

// 模拟首页数据失败响应
export const mockHomeNewErrorResponse = {
  code: '9999',
  msg: 'Failed to get home data',
  data: null
}

/**
 * 模拟获取首页数据
 * @returns {Promise}
 */
export async function getHomeNew() {
  return mockHomeNewResponse
}

// 生成响应数据
export const getMockResponse = () => {
  return getHomeNew()
}
