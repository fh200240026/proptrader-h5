import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'
// 获取账户列表数据
export const getTimezonesApi = () => {
  return apiAdapter(
    `/${API_PREFIX}/public-api/v1/common/timezones`,
    {
      method: 'GET',
      baseURL: ''
    },
    {
      path: 'calendar.js',
      delay: 300
    }
  ).then(response => ({
    data: response
  }))
}
