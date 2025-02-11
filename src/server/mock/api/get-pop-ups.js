// 模拟弹窗数据成功响应
export const mockPopUpsResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: [
    {
      picUrl: 'https://picsum.photos/600/400?random=1',
      type: 0,
      link: '/account/add-challenge'
    },
    {
      picUrl: 'https://picsum.photos/600/400?random=2',
      type: 0,
      link: '/account/free-trial'
    },
    {
      picUrl: 'https://picsum.photos/600/400?random=3',
      type: 1,
      link: 'https://www.example.com/promotion'
    },
    {
      picUrl: 'https://picsum.photos/600/400?random=4',
      type: 0,
      link: '/me/my-coupons'
    }
  ]
}

// 模拟弹窗数据失败响应
export const mockPopUpsErrorResponse = {
  code: '9999',
  msg: 'Failed to get pop-ups data',
  data: null
}

/**
 * 模拟获取弹窗数据
 * @returns {Promise}
 */
export async function getPopUps() {
  return mockPopUpsResponse
}

// 生成响应数据
export const getMockResponse = () => {
  return getPopUps()
}
