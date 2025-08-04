import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取邀请链接
 * @returns {Promise<Object>} 邀请链接
 */
export async function getInviteLinkApi() {
  return apiAdapter(
    `/${API_PREFIX}/getInviteLink`,
    {
      method: 'GET'
    },
    {
      path: 'get-invite-link.js',
      delay: 1000
    }
  )
}
