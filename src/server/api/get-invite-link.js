import { apiAdapter } from '@server/request/api-adapter'

/**
 * 获取邀请链接
 * @returns {Promise<Object>} 邀请链接
 */
export async function getInviteLinkApi() {
  return apiAdapter(
    '/${import.meta.env.VITE_API_PREFIX}/getInviteLink',
    {
      method: 'GET'
    },
    {
      path: 'get-invite-link.js',
      delay: 1000
    }
  )
}
