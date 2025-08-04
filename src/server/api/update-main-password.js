import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 修改主密码
export const updateMainPasswordApi = (login, newPassword) => {
  return apiAdapter(
    `/${API_PREFIX}/updateMainPassword`,
    {
      method: 'POST',
      data: {
        login,
        newPassword
      }
    },
    {
      path: 'update-main-password.js',
      delay: 300
    }
  )
}
