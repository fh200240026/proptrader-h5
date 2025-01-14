import { apiAdapter } from '@server/request/api-adapter'
import Cookies from 'js-cookie'

/**
 * 用户退出登录
 * @returns {Promise}
 */
export async function logoutApi() {
  const response = await apiAdapter(
    '/user/logout',
    {
      method: 'POST',
      headers: {
        'Accept-Language': 'zh-CN'
      }
    },
    {
      path: 'logout.js',
      delay: 1000
    }
  )

  if (response?.code === '0000') {
    // 退出登录成功，清除 token
    Cookies.remove('VEBSON_PROP_TRADER_TOKEN')
  }

  return response
}
