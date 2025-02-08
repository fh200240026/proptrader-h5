import { apiAdapter } from '@server/request/api-adapter'
import { getDeviceId } from '@/utils/device'
import { useAppsFlyerStore } from '@/stores/appsFlyer'

// 获取渠道码
const getChannelCode = () => {
  const queryChannelCode = window.location.href
    .split('channelCode=')[1]
    ?.split?.('&')[0]
    ?.split?.('#/')[0]
  if (queryChannelCode) {
    return queryChannelCode
  }

  // 如果 URL 参数中没有，则检查路径中是否包含 channelCode
  const match = window.location.pathname.match(/\/ad\/channelCode=([^/]+)/)
  return match ? match[1] : 'prop'
}

/**
 * 保存推广埋点日志
 * @param {Object} params - 请求参数
 * @param {number} [params.pointType] - 埋点类型:
 * 0.落地页-访问,
 * 2.点击引导页第一页的【next】按钮,
 * 3.点击引导页第二页的【next】按钮,
 * 4.点击引导页第三页的【next】按钮,
 * 5.点击引导页第四页的【next】按钮,
 * 6.点击引导页第五页的【next】按钮,
 * 7.点击注册页面的【send code】按钮,
 * 8.点击注册页面的【Register Account】按钮,
 * 9.WhatsApp、邮箱、手机号填写完成,
 * 10.填写验证码完成,
 * 11.输入密码完成,
 * 12.邮箱、手机号输入完成,
 * 13.注册成功,
 * 14.点击登录页面【Login】按钮,
 * 15.填写账号完成,
 * 16.填写密码完成,
 * 17.登录成功,
 * 18.点击首页【Challenge】按钮,
 * 19.进入到【Challenge】页面,
 * 20.点击【Pay for the order】按钮,
 * 21.点击【Confirm & Proceed to payment】
 * 22.点击【Pay for the order】按钮
 * 23.购买成功
 * 24.2步产品介绍【start】按钮
 * 25.2步产品介绍【step】按钮
 * 26.2步产品介绍【trading condition】
 * 27.1步产品介绍【start】按钮
 * 28.2步产品介绍【step】按钮
 * 29.2步产品介绍【trading condition】按钮
 * 30.虚拟产品产品介绍【start】按钮
 * 31.落地页-点击install按钮
 * 32.落地页-点击share按钮
 * 33.点击首页下载按钮
 * @param {string} [params.remark] - 备注
 * @param {number} [params.type] - 类型:0.按钮,1.事件
 * @param {string} [params.token] - 登录token
 * @param {string} [params.email] - 邮箱
 * @param {string} [params.phone] - 手机号
 * @returns {Promise}
 */
export async function saveProBurialPointLogApi(params) {
  const { isApp } = useAppsFlyerStore()

  // 添加通用参数
  const commonParams = {
    deviceId: await getDeviceId(),
    proChannelCode: getChannelCode(),
    deviceType: isApp ? 1 : 0 // 根据 isApp 判断设备类型: 1-安卓 0-h5
  }

  return apiAdapter(
    '/pro/saveProBurialPointLog',
    {
      method: 'POST',
      data: { ...commonParams, ...params }
    },
    {
      path: 'save-pro-burial-point-log.js',
      params
    }
  )
}
