import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 修改投资密码
export const updateInvestPasswordApi = (login, newPassword) => {
  return apiAdapter(
    `/${API_PREFIX}/updateInvestPassword`,
    {
      method: 'POST',
      data: {
        login,
        newPassword
      }
    },
    {
      path: 'update-invest-password.js',
      delay: 300
    }
  )
}
