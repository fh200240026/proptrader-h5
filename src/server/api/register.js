import { apiAdapter } from '@server/request/api-adapter'
import Cookies from 'js-cookie'
import { getDeviceId } from '@/utils/device'
import { useAppsFlyerStore } from '@/stores/appsFlyer'

/**
 * 用户注册
 * @param {Object} params - 请求参数
 * @param {number} params.countryId - 国家ID
 * @param {string} params.email - 邮箱
 * @param {string} params.otp - 验证码
 * @param {string} params.invitationCode - 邀请码(可选)
 * @param {string} params.password - 密码
 * @param {string} params.phone - 手机号(可选)
 * @param {string} params.sourceType - 来源类型:0.client,1.prop（写死为1）
 * @returns {Promise<{token: string}>} 返回包含token的对象
 */
export async function registerApi(params) {
  const { isApp } = useAppsFlyerStore()
  const deviceType = isApp ? 1 : 0
  // 添加通用参数
  const commonParams = {
    proDeviceId: await getDeviceId(),
    deviceType
  }
  console.log('commonParams:##### ', commonParams)

  const response = await apiAdapter(
    '/user/registerV2',
    {
      method: 'POST',
      data: { ...params, ...commonParams }
    },
    {
      path: 'register.js',
      params,
      delay: 2000
    }
  )

  if (response?.code === '0000' && response?.data) {
    // 注册成功，将token存入cookies
    Cookies.set('VEBSON_PROP_TRADER_TOKEN', response.data)
  }

  return response
}
