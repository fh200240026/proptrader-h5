import { apiAdapter } from '@/server/request/api-adapter'

// 修改投资密码
export const updateInvestPasswordApi = (login, newPassword) => {
  return apiAdapter(
    `/ftmo/updateInvestPassword`,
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
