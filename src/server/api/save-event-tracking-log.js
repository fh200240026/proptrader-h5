import { apiAdapter } from '@server/request/api-adapter'
import { getDeviceId } from '@/utils/device'
import { _isPCDevice } from '@/utils'

/**
 * 埋点接口模块 - 异步非阻塞设计
 *
 * 特点：
 * - 所有埋点调用都是异步非阻塞的，不会影响正常业务流程
 * - 无需使用 await，直接调用即可
 * - 内置错误处理，埋点失败只会在控制台记录警告
 * - 自动获取设备ID和平台类型
 *
 * 使用方式：
 * ```javascript
 * // 直接调用，不阻塞业务流程
 * saveEventTrackingLogApi({ eventType: EVENT_TYPES.HOME_FREE_CHALLENGE })
 *
 * // 使用便捷埋点方法（推荐）- 数字编号 + 下划线前缀
 * trackType1._trackCurrency('USD')           // 购买挑战相关
 * trackType2._trackLogin()                   // 头部导航相关
 * trackType3._trackFreeChallenge()           // 主页相关
 * trackType4._trackList('活动ID')           // 活动页相关
 * trackType5._trackLearnMore()               // affiliate页相关
 * trackType6._trackCouponItem('优惠券ID')   // 用户中心相关
 * trackType7._trackRegister()                // 注册页相关
 * ```
 */

/**
 * 事件类型枚举 - 对应后端 eventType 字段
 */
export const EVENT_TYPES = {
  // 购买挑战页面相关 (1001-1007)
  CHALLENGE_CURRENCY: 1001, // 购买挑战页面 Trading Account Currency 点位
  CHALLENGE_TYPE: 1002, // 购买挑战页面 Challenge Type 点位
  CHALLENGE_ACCOUNT_TYPE: 1003, // 购买挑战页面 Account Type 点位
  CHALLENGE_BALANCE: 1004, // 购买挑战页面 Trading Account Balance 点位
  CHALLENGE_PAYMENT_METHOD: 1005, // 购买挑战页面 Payment Method 点位
  CHALLENGE_FREE: 1006, // 购买挑战页面 Free Challenge 点位
  CHALLENGE_CONFIRM_PAYMENT: 1007, // 购买挑战页面 Confirm & Proceed to payment 点位

  // 头部导航相关 (2001-2005)
  HEADER_HOME: 2001, // 头部Home点位
  HEADER_PROMOTIONS: 2002, // 头部Promotions点位
  HEADER_AFFILIATE: 2003, // 头部Affiliate点位
  HEADER_LOGIN: 2004, // 头部Login点位
  HEADER_SIGNUP: 2005, // 头部Sign up点位

  // 主页相关 (3001-3012)
  HOME_BANNER_CAROUSEL: 3001, // 主页顶部活动内容轮播点位
  HOME_PAID_CHALLENGE: 3002, // 主页付费挑战点位
  HOME_FREE_CHALLENGE: 3003, // 主页免费挑战点位
  HOME_CHALLENGE_STEPS: 3004, // 主页挑战价目表步数点位
  HOME_CHALLENGE_TYPE: 3005, // 主页挑战价目表类型点位
  HOME_CHALLENGE_PRICE: 3006, // 主页挑战价目表价位点位
  HOME_QUICK_OVERVIEW: 3007, // 主页挑战价目表quick overview点位
  HOME_BUY_CHALLENGE: 3008, // 主页挑战价目表buy challenge点位
  HOME_ACTIVITY_LIST: 3009, // 主页活动区域活动列表点位
  HOME_LEARN_MORE: 3010, // 主页活动区域learn more点位
  HOME_VIDEO_PLAY: 3011, // 主页视频播放点位
  HOME_START_CHALLENGE: 3012, // 主页社区区域start challenge点位

  // 活动页相关 (4001-4011)
  ACTIVITY_LEARN_MORE: 4001, // 活动页learn more点位
  ACTIVITY_LIST: 4002, // 活动页列表点位
  ACTIVITY_START_TRADING: 4003, // 活动页start trading点位
  ACTIVITY_DETAIL_NAV: 4004, // 活动详情页导航栏点位
  ACTIVITY_PARTICIPATE_NOW: 4005, // 活动详情页participate now点位
  IOS_DOWNLOAD: 4006, // ios app下载点位
  ANDROID_DOWNLOAD: 4007, // android app下载点位
  HOME_FREE_CHALLENGE_POPUP: 4008, // 首页弹出免费挑战窗口点位
  HOME_FREE_CHALLENGE_CLICK: 4009, // 首页窗口点击免费挑战点位
  PROMOTION_TAB: 4010, // Promotion的tab栏点位
  HOME_FREE_CHALLENGE_CLOSE: 4011, // 关闭首页免费挑战窗口点位

  // affiliate页相关 (5001)
  AFFILIATE_LEARN_MORE: 5001, // affiliate页learn more点位

  // 用户中心相关 (6001-6028)
  USER_CENTER_HOME: 6001, // 用户中心侧边栏Home点位
  USER_CENTER_HOME_START: 6002, // 用户中心>Home顶部>start challenge点位
  USER_CENTER_FREE_CHALLENGE: 6003, // 用户中心>Home>free challenge 点位
  USER_CENTER_HOME_BOTTOM_START: 6004, // 用户中心>Home底部>start challenge点位
  USER_CENTER_ACCOUNTS: 6005, // 用户中心侧边栏Accounts Overview点位
  USER_CENTER_ACCOUNTS_FREE: 6006, // 用户中心>Accounts Overview>free challenge点位
  USER_CENTER_ACCOUNTS_START: 6007, // 用户中心>Accounts Overview>start challenge点位
  USER_CENTER_COUPONS: 6008, // 用户中心>My Coupons点位
  USER_CENTER_COUPON_ITEM: 6009, // 用户中心>My Coupons>Coupon点位
  USER_CENTER_AFFILIATE: 6010, // 用户中心Affiliate点位
  USER_CENTER_BECOME_AFFILIATE: 6011, // 用户中心>Affiliate>Become Affiliate点位
  USER_CENTER_VERIFY: 6012, // 用户中心右上角>Verify点位
  USER_CENTER_HOME_CHALLENGE_INTRO: 6013, // 用户中心>home>挑战类型简介点位
  USER_CENTER_HOME_CHALLENGE_TYPE: 6014, // 用户中心>Home>Challenge Type点位
  USER_CENTER_HOME_ACCOUNT_TYPE: 6015, // 用户中心>Home>Account Type点位
  USER_CENTER_HOME_ACCOUNT_BALANCE: 6016, // 用户中心>Home>Account Balance点位
  USER_CENTER_ACCOUNTS_LOGIN_INFO: 6017, // 用户中心>Accounts Overview>Login Info点位
  USER_CENTER_ACCOUNTS_DETAIL: 6018, // 用户中心>Accounts Overview>Detail点位
  USER_CENTER_PAYOUT: 6019, // 用户中心>Payout点位
  USER_CENTER_PAYOUT_REQUEST: 6020, // 用户中心>Payout>Request Payout点位
  USER_CENTER_PAYOUT_START_CHALLENGE: 6021, // 用户中心>Payout>窗口>Start Challenge点位
  USER_CENTER_PAYOUT_CLOSE: 6022, // 用户中心>Payout>窗口>Close点位
  USER_CENTER_BILLING: 6023, // 用户中心>Billing点位
  USER_CENTER_BILLING_TYPE: 6024, // 用户中心>Billing>账单类型点位
  USER_CENTER_LEADERBOARD: 6025, // 用户中心>Leaderboard点位
  USER_CENTER_LEADERBOARD_TYPE: 6026, // 用户中心>Leaderboard>排行榜类类型点位
  USER_CENTER_FUND_DEPOSIT: 6027, // 用户中心>Fund>Deposit Funds点位
  USER_CENTER_FUND_DEPOSIT_TYPE: 6028, // 用户中心>Fund>Deposit Funds>资金类型点位

  // 注册页相关 (7001-7004)
  REGISTER_WHATSAPP: 7001, // 注册页>Whatsapp点位
  REGISTER_EMAIL: 7002, // 注册页>Email点位
  REGISTER_SEND_CODE: 7003, // 注册页>Send Code点位
  REGISTER_REGISTER: 7004 // 注册页>Register点位
}

/**
 * 平台类型枚举
 */
export const PLATFORM_TYPES = {
  WEB: 1, // web
  H5: 2, // h5
  IOS: 3, // ios
  ANDROID: 4 // android
}

/**
 * 获取当前平台类型
 */
const getPlatform = () => {
  // 这里可以根据实际需求调整平台判断逻辑
  return _isPCDevice() ? PLATFORM_TYPES.WEB : PLATFORM_TYPES.H5
}

/**
 * 保存事件跟踪埋点日志（异步非阻塞）
 * @param {Object} params - 请求参数
 * @param {string} [params.deviceId] - 设备id (可选，会自动获取)
 * @param {number} params.eventType - 埋点类型，参考后端提供的枚举类型
 * @param {string} [params.eventRemark] - 事件备注(前端传,部分点位可能用到)
 * @param {number} [params.platform] - 平台: 1-web;2-h5;3-ios;4-android (可选，会自动获取)
 * @returns {void} 无需等待，异步发送
 *
 * @example
 * // 基础用法 - 无需 await，不阻塞业务流程
 * saveEventTrackingLogApi({ eventType: EVENT_TYPES.HOME_FREE_CHALLENGE })
 *
 * @example
 * // 带备注的用法
 * saveEventTrackingLogApi({
 *   eventType: EVENT_TYPES.CHALLENGE_CURRENCY,
 *   eventRemark: 'USD'
 * })
 *
 * @example
 * // 完整参数
 * saveEventTrackingLogApi({
 *   deviceId: 'custom-device-id',
 *   eventType: EVENT_TYPES.ACTIVITY_LIST,
 *   eventRemark: '新年活动',
 *   platform: PLATFORM_TYPES.H5
 * })
 */
export function saveEventTrackingLogApi(params) {
  // 检查必填参数
  if (!params.eventType) {
    console.warn('[埋点] eventType is required')
    return
  }

  // 异步执行，不阻塞主流程
  Promise.resolve().then(async () => {
    try {
      const deviceId = await getDeviceId()
      // 添加通用参数
      const commonParams = {
        deviceId: deviceId || 'no_device_id',
        platform: getPlatform()
      }

      await apiAdapter(
        '/eventTracking/saveEventTrackingLog',
        {
          method: 'POST',
          data: { ...commonParams, ...params }
        },
        {
          path: 'save-event-tracking-log.js',
          params
        }
      )
    } catch (error) {
      // 埋点失败不影响业务流程，只记录日志
      console.warn('[埋点] 发送失败:', error, params)
    }
  })
}

/**
 * 便捷埋点方法 - 数字编号说明：
 * trackType1: 购买挑战页面相关 (1001-1007)
 * trackType2: 头部导航相关 (2001-2005)
 * trackType3: 主页相关 (3001-3012)
 * trackType4: 活动页相关 (4001-4011)
 * trackType5: affiliate页相关 (5001)
 * trackType6: 用户中心相关 (6001-6028)
 * trackType7: 注册页相关 (7001-7004)
 */

/**
 * 埋点追踪：购买挑战页面相关 (1001-1007)
 */
export const trackType1 = {
  // 货币选择埋点
  _trackCurrency: currency =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.CHALLENGE_CURRENCY,
      eventRemark: currency
    }),

  // 挑战类型选择埋点
  _trackType: type =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.CHALLENGE_TYPE,
      eventRemark: type
    }),

  // 账户类型选择埋点
  _trackAccountType: accountType =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.CHALLENGE_ACCOUNT_TYPE,
      eventRemark: accountType
    }),

  // 账户余额选择埋点
  _trackBalance: balance =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.CHALLENGE_BALANCE,
      eventRemark: balance
    }),

  // 支付方式选择埋点
  _trackPaymentMethod: method =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.CHALLENGE_PAYMENT_METHOD,
      eventRemark: method
    }),

  // 免费挑战埋点
  _trackFree: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.CHALLENGE_FREE
    }),

  // 确认支付埋点
  _trackConfirmPayment: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.CHALLENGE_CONFIRM_PAYMENT
    })
}

/**
 * 埋点追踪：头部导航相关 (2001-2005)
 */
export const trackType2 = {
  _trackHome: () => saveEventTrackingLogApi({ eventType: EVENT_TYPES.HEADER_HOME }),
  _trackPromotions: () => saveEventTrackingLogApi({ eventType: EVENT_TYPES.HEADER_PROMOTIONS }),
  _trackAffiliate: () => saveEventTrackingLogApi({ eventType: EVENT_TYPES.HEADER_AFFILIATE }),
  _trackLogin: () => saveEventTrackingLogApi({ eventType: EVENT_TYPES.HEADER_LOGIN }),
  _trackSignup: () => saveEventTrackingLogApi({ eventType: EVENT_TYPES.HEADER_SIGNUP })
}

/**
 * 埋点追踪：主页相关 (3001-3012)
 */
export const trackType3 = {
  // 轮播图点击埋点
  _trackBannerCarousel: activityId =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_BANNER_CAROUSEL,
      eventRemark: activityId
    }),

  // 付费挑战埋点
  _trackPaidChallenge: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_PAID_CHALLENGE
    }),

  // 免费挑战埋点
  _trackFreeChallenge: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_FREE_CHALLENGE
    }),

  // 挑战步数埋点
  _trackChallengeSteps: step =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_CHALLENGE_STEPS,
      eventRemark: step
    }),

  // 挑战类型埋点
  _trackChallengeType: type =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_CHALLENGE_TYPE,
      eventRemark: type
    }),

  // 挑战价位埋点
  _trackChallengePrice: price =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_CHALLENGE_PRICE,
      eventRemark: price
    }),

  // 快速概览埋点
  _trackQuickOverview: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_QUICK_OVERVIEW
    }),

  // 购买挑战埋点
  _trackBuyChallenge: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_BUY_CHALLENGE
    }),

  // 活动列表埋点
  _trackActivityList: activityId =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_ACTIVITY_LIST,
      eventRemark: activityId
    }),

  // 了解更多埋点
  _trackLearnMore: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_LEARN_MORE
    }),

  // 视频播放埋点
  _trackVideoPlay: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_VIDEO_PLAY
    }),

  // 开始挑战埋点
  _trackStartChallenge: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_START_CHALLENGE
    })
}

/**
 * 埋点追踪：活动页相关 (4001-4011)
 */
export const trackType4 = {
  // 活动页learn more埋点
  _trackLearnMore: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.ACTIVITY_LEARN_MORE
    }),

  // 活动页列表埋点
  _trackList: activityId =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.ACTIVITY_LIST,
      eventRemark: activityId
    }),

  // 活动页start trading埋点
  _trackStartTrading: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.ACTIVITY_START_TRADING
    }),

  // 活动详情页导航栏埋点
  _trackDetailNav: activityId =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.ACTIVITY_DETAIL_NAV,
      eventRemark: activityId
    }),

  // 活动详情页participate now埋点
  _trackParticipateNow: activityId =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.ACTIVITY_PARTICIPATE_NOW,
      eventRemark: activityId
    }),

  // 活动页ios app下载埋点
  _trackIOSDownload: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.IOS_DOWNLOAD
    }),

  // 活动页android app下载埋点
  _trackAndroidDownload: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.ANDROID_DOWNLOAD
    }),

  // 免费挑战弹窗显示埋点
  _trackFreeChallengePopup: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_FREE_CHALLENGE_POPUP
    }),

  // 免费挑战弹窗点击埋点
  _trackFreeChallengeClick: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_FREE_CHALLENGE_CLICK
    }),

  // Promotion的tab栏埋点
  _trackPromotionTab: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.PROMOTION_TAB
    }),

  // 关闭首页免费挑战窗口埋点
  _trackFreeChallengeClose: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.HOME_FREE_CHALLENGE_CLOSE
    })
}

/**
 * 埋点追踪：affiliate页相关 (5001)
 */
export const trackType5 = {
  // affiliate页learn more埋点
  _trackLearnMore: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.AFFILIATE_LEARN_MORE
    })
}

/**
 * 埋点追踪：用户中心相关 (6001-6028)
 */
export const trackType6 = {
  // 用户中心侧边栏Home埋点
  _trackHome: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_HOME
    }),

  // 用户中心>Home顶部>start challenge埋点
  _trackHomeStart: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_HOME_START
    }),

  // 用户中心>Home>free challenge埋点
  _trackFreeChallenge: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_FREE_CHALLENGE
    }),

  // 用户中心>Home底部>start challenge埋点
  _trackHomeBottomStart: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_HOME_BOTTOM_START
    }),

  // 用户中心侧边栏Accounts Overview埋点
  _trackAccounts: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_ACCOUNTS
    }),

  // 用户中心>Accounts Overview>free challenge埋点
  _trackAccountsFree: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_ACCOUNTS_FREE
    }),

  // 用户中心>Accounts Overview>start challenge埋点
  _trackAccountsStart: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_ACCOUNTS_START
    }),

  // 用户中心>My Coupons埋点
  _trackCoupons: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_COUPONS
    }),

  // 用户中心>My Coupons>Coupon埋点
  _trackCouponItem: couponId =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_COUPON_ITEM,
      eventRemark: couponId
    }),

  // 用户中心Affiliate埋点
  _trackAffiliate: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_AFFILIATE
    }),

  // 用户中心>Affiliate>Become Affiliate埋点
  _trackBecomeAffiliate: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_BECOME_AFFILIATE
    }),

  // 用户中心右上角>Verify埋点
  _trackVerify: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_VERIFY
    }),

  // 用户中心>home>挑战类型简介埋点
  _trackHomeChallengeIntro: challengeType =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_HOME_CHALLENGE_INTRO,
      eventRemark: challengeType
    }),

  // 用户中心>Home>Challenge Type埋点
  _trackHomeChallengeType: challengeType =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_HOME_CHALLENGE_TYPE,
      eventRemark: challengeType
    }),

  // 用户中心>Home>Account Type埋点
  _trackHomeAccountType: accountType =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_HOME_ACCOUNT_TYPE,
      eventRemark: accountType
    }),

  // 用户中心>Home>Account Balance埋点
  _trackHomeAccountBalance: balance =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_HOME_ACCOUNT_BALANCE,
      eventRemark: balance
    }),

  // 用户中心>Accounts Overview>Login Info埋点
  _trackAccountsLoginInfo: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_ACCOUNTS_LOGIN_INFO
    }),

  // 用户中心>Accounts Overview>Detail埋点
  _trackAccountsDetail: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_ACCOUNTS_DETAIL
    }),

  // 用户中心>Payout埋点
  _trackPayout: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_PAYOUT
    }),

  // 用户中心>Payout>Request Payout埋点
  _trackPayoutRequest: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_PAYOUT_REQUEST
    }),

  // 用户中心>Payout>窗口>Start Challenge埋点
  _trackPayoutStartChallenge: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_PAYOUT_START_CHALLENGE
    }),

  // 用户中心>Payout>窗口>Close埋点
  _trackPayoutClose: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_PAYOUT_CLOSE
    }),

  // 用户中心>Billing埋点
  _trackBilling: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_BILLING
    }),

  // 用户中心>Billing>账单类型埋点
  _trackBillingType: billingType =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_BILLING_TYPE,
      eventRemark: billingType
    }),

  // 用户中心>Leaderboard埋点
  _trackLeaderboard: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_LEADERBOARD
    }),

  // 用户中心>Leaderboard>排行榜类类型埋点
  _trackLeaderboardType: leaderboardType =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_LEADERBOARD_TYPE,
      eventRemark: leaderboardType
    }),

  // 用户中心>Fund>Deposit Funds埋点
  _trackFundDeposit: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_FUND_DEPOSIT
    }),

  // 用户中心>Fund>Deposit Funds>资金类型埋点
  _trackFundDepositType: currencyType =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.USER_CENTER_FUND_DEPOSIT_TYPE,
      eventRemark: currencyType
    })
}

/**
 * 埋点追踪：注册页相关 (7001-7004)
 */
export const trackType7 = {
  // 注册页>Whatsapp埋点
  _trackWhatsapp: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.REGISTER_WHATSAPP
    }),

  // 注册页>Email埋点
  _trackEmail: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.REGISTER_EMAIL
    }),

  // 注册页>Send Code埋点
  _trackSendCode: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.REGISTER_SEND_CODE
    }),

  // 注册页>Register埋点
  _trackRegister: () =>
    saveEventTrackingLogApi({
      eventType: EVENT_TYPES.REGISTER_REGISTER
    })
}
