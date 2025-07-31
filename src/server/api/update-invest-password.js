import { apiAdapter } from '@/server/request/api-adapter'

// 修改投资密码
export const updateInvestPasswordApi = (login, newPassword) => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/updateInvestPassword`,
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
