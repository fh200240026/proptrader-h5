import Mock from 'mockjs'
import { API_PREFIX } from '@/server/request/api-adapter'
import { parseQuery } from '@/utils/url'
import { apiAdapter } from '@/server/request/api-adapter'

// 获取账户密码
Mock.mock(
  new RegExp(`${API_PREFIX}/vebson/${import.meta.env.VITE_API_PREFIX}/getPassword`),
  'get',
  options => {
    const { login } = parseQuery(options.url)

    return apiAdapter({
      code: '0000',
      msg: 'SUCCESS',
      data: {
        passMain: 'master123456',
        passInvestor: 'readonly123456'
      }
    })
  }
)

export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      passMain: 'master123456',
      passInvestor: 'readonly123456'
    }
  }
}
