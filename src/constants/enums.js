import { i18n } from '@/plugins/i18n'

// 支持的语言列表和语言名称映射放在文件顶部，避免循环依赖
/**
 * 支持的语言列表
 */
export const SUPPORTED_LOCALES = [
  'en-US',
  'ur-PK',
  'hi-IN',
  'ms-MY',
  'th-TH',
  'vi-VN',
  // 'zh-CN',
  'ar-SA',
  'fr-FR'
  // 'id-ID',
  // 'fil-PH',
  // 'es-ES',
  // 'pt-PT'
]

/**
 * 语言代码映射表 - 将简短语言代码映射到完整语言代码
 */
export const SUPPORTED_LOCALES_MAP = {
  en: 'en-US',
  zh: 'zh-CN',
  hi: 'hi-IN',
  ms: 'ms-MY',
  th: 'th-TH',
  ur: 'ur-PK',
  vi: 'vi-VN',
  es: 'es-ES',
  pt: 'pt-PT',
  id: 'id-ID',
  ar: 'ar-SA',
  fr: 'fr-FR',
  es: 'es-ES',
  pt: 'pt-PT',
  // 完整语言代码到自身的映射
  'en-US': 'en-US',
  'zh-CN': 'zh-CN',
  'hi-IN': 'hi-IN',
  'ms-MY': 'ms-MY',
  'th-TH': 'th-TH',
  'ur-PK': 'ur-PK',
  'vi-VN': 'vi-VN',
  'fil-PH': 'fil-PH',
  'es-ES': 'es-ES',
  'pt-PT': 'pt-PT',
  'id-ID': 'id-ID',
  'ar-SA': 'ar-SA',
  'fr-FR': 'fr-FR',
  'es-ES': 'es-ES',
  'pt-PT': 'pt-PT'
}

/**
 * 支持的语言名称映射
 */
export const SUPPORTED_LOCALES_NAME = {
  'en-US': 'English',
  'ur-PK': 'اردو',
  'hi-IN': 'हिंदी',
  'ms-MY': 'Bahasa Melayu',
  'th-TH': 'ภาษาไทย',
  'vi-VN': 'Tiếng Việt',
  'id-ID': 'Indonesia',
  'ar-SA': 'العربية',
  'fr-FR': 'Français',
  'es-ES': 'Español',
  'pt-PT': 'Português'
  // 'zh-CN': '中文'
}

export const VERIFICATION_CODE_TYPES = {
  REGISTER: 0,
  FORGOT_PASSWORD: 1
}

export const ACCOUNT_TASK_STATE = {
  FAILED: 0,
  ONGOING: 1,
  CANCELED: 2,
  UNCHALLENGED: 3
}
// 支付状态枚举
export const PAY_STATE = {
  /** fail */
  FAIL: 0,
  /** success */
  SUCCESS: 1,
  /** waiting */
  WAITING: 2
}

// 支付状态文本映射
export const PAY_STATE_TEXT = {
  [PAY_STATE.FAIL]: 'FAIL',
  [PAY_STATE.SUCCESS]: 'SUCCESS',
  [PAY_STATE.WAITING]: 'WAITING'
}

export const TRADING_JOURNAL_SORT = {
  OPEN_TIME_ASC: 0,
  OPEN_TIME_DESC: 1,
  ORDER_TYPE_ASC: 2,
  ORDER_TYPE_DESC: 3,
  VOLUME_ASC: 4,
  VOLUME_DESC: 5,
  CLOSE_TIME_ASC: 6,
  CLOSE_TIME_DESC: 7,
  PROFIT_ASC: 8,
  PROFIT_DESC: 9,
  DURATION_ASC: 10,
  DURATION_DESC: 11
}

export const getTradingJournalSortOptions = () => [
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.OPEN_TIME_ASC'),
    value: TRADING_JOURNAL_SORT.OPEN_TIME_ASC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.OPEN_TIME_DESC'),
    value: TRADING_JOURNAL_SORT.OPEN_TIME_DESC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.ORDER_TYPE_ASC'),
    value: TRADING_JOURNAL_SORT.ORDER_TYPE_ASC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.ORDER_TYPE_DESC'),
    value: TRADING_JOURNAL_SORT.ORDER_TYPE_DESC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.VOLUME_ASC'),
    value: TRADING_JOURNAL_SORT.VOLUME_ASC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.VOLUME_DESC'),
    value: TRADING_JOURNAL_SORT.VOLUME_DESC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.CLOSE_TIME_ASC'),
    value: TRADING_JOURNAL_SORT.CLOSE_TIME_ASC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.CLOSE_TIME_DESC'),
    value: TRADING_JOURNAL_SORT.CLOSE_TIME_DESC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.PROFIT_ASC'),
    value: TRADING_JOURNAL_SORT.PROFIT_ASC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.PROFIT_DESC'),
    value: TRADING_JOURNAL_SORT.PROFIT_DESC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.DURATION_ASC'),
    value: TRADING_JOURNAL_SORT.DURATION_ASC
  },
  {
    label: i18n.global.t('ENUMS.TRADING_JOURNAL_SORT.DURATION_DESC'),
    value: TRADING_JOURNAL_SORT.DURATION_DESC
  }
]

export const CARD_TYPE = {
  ID_CARD: 0,
  PASSPORT: 1
}

// 懒加载方式获取文本
export const getCardTypeText = type => {
  const getText = () => ({
    [CARD_TYPE.ID_CARD]: i18n.global.t('ENUMS.CARD_TYPE.ID_CARD'),
    [CARD_TYPE.PASSPORT]: i18n.global.t('ENUMS.CARD_TYPE.PASSPORT')
  })
  return getText()[type]
}

export const getCardTypeOptions = () => [
  { text: getCardTypeText(CARD_TYPE.ID_CARD), value: CARD_TYPE.ID_CARD },
  { text: getCardTypeText(CARD_TYPE.PASSPORT), value: CARD_TYPE.PASSPORT }
]

export const GENDER = {
  MALE: 0,
  FEMALE: 1
}

// 懒加载方式获取文本
export const getGenderText = gender => {
  const getText = () => ({
    [GENDER.MALE]: i18n.global.t('ENUMS.GENDER.MALE'),
    [GENDER.FEMALE]: i18n.global.t('ENUMS.GENDER.FEMALE')
  })
  return getText()[gender]
}

export const getGenderOptions = () => [
  { text: getGenderText(GENDER.MALE), value: GENDER.MALE },
  { text: getGenderText(GENDER.FEMALE), value: GENDER.FEMALE }
]

/**
 * 信息完成进度
 * @enum {number}
 */
export const INFO_COMPLETE_PROGRESS = {
  /** 待填写第一步资料 */
  PENDING_BASIC_INFO: 0,
  /** 待上传KYC */
  PENDING_KYC: 1,
  /** 审核中 */
  REVIEWING: 2,
  /** 已完成认证 */
  COMPLETED: 3
}

// 银行卡状态枚举
export const BANK_STATE = {
  DISABLED: 0,
  ENABLED: 1
}

// 账户类型枚举
export const ACCOUNT_TYPE = {
  DIGITAL_CURRENCY: 0, // 数字货币
  BANK_CARD: 1 // 银行卡
}

/**
 * 交易账户类型枚举(数字类型)
 * @enum {number}
 */
export const ACCOUNT_TYPE_METHOD = {
  /** 免费试用 */
  FREE_TRIAL: 0,
  /** 付费账户 */
  PROP_TRADER: 1,
  /** 免费账户 */
  FREE_ACCOUNT: 2,
  /** 先用后付账户 */
  PAY_LATER_ACCOUNT: 3
}

/**
 * 交易账户类型数字到字符串映射
 * @enum {string}
 */
export const ACCOUNT_TYPE_METHOD_TO_STR = {
  [ACCOUNT_TYPE_METHOD.FREE_TRIAL]: 'FreeTrial',
  [ACCOUNT_TYPE_METHOD.PROP_TRADER]: 'PropTrader',
  [ACCOUNT_TYPE_METHOD.FREE_ACCOUNT]: 'FreeAccount',
  [ACCOUNT_TYPE_METHOD.PAY_LATER_ACCOUNT]: 'PayLaterAccount'
}

// 懒加载方式获取文本
export const getAccountTypeText = type => {
  const getText = () => ({
    [ACCOUNT_TYPE.DIGITAL_CURRENCY]: i18n.global.t('ENUMS.ACCOUNT_TYPE.DIGITAL_CURRENCY'),
    [ACCOUNT_TYPE.BANK_CARD]: i18n.global.t('ENUMS.ACCOUNT_TYPE.BANK_CARD')
  })
  return getText()[type]
}

export const ACCOUNT_TYPE_OPTIONS = [{ text: 'USDT-TRC20', value: ACCOUNT_TYPE.DIGITAL_CURRENCY }]

// 工单状态枚举
export const TICKET_STATE = {
  UNPROCESSED: 0, // 未处理
  PROCESSED: 1 // 已处理
}

// 工单状态文本映射
export const TICKET_STATE_TEXT = {
  [TICKET_STATE.UNPROCESSED]: 'Unprocessed',
  [TICKET_STATE.PROCESSED]: 'Processed'
}

/**
 * 提现类型枚举
 * @enum {string}
 */
export const WITHDRAW_TYPE = {
  /** 收益 */
  REWARD: 0,
  /** 佣金 */
  COMMISSION: 1
}

/**
 * 提现类型文本映射
 * @enum {string}
 */
export const getWithdrawTypeText = type => {
  const getText = () => ({
    [WITHDRAW_TYPE.REWARD]: i18n.global.t('ENUMS.WITHDRAW_TYPE.REWARD'),
    [WITHDRAW_TYPE.COMMISSION]: i18n.global.t('ENUMS.WITHDRAW_TYPE.COMMISSION')
  })
  return getText()[type]
}

/**
 * 佣金提现状态枚举
 * @enum {number}
 */
export const COMMISSION_WITHDRAW_STATE = {
  /** 失败 */
  FAIL: 0,
  /** 成功 */
  SUCCESS: 1,
  /** 支付中 */
  PAYING: 2,
  /** 审核中 */
  UNDER_REVIEW: 3
}

/**
 * 佣金提现状态文本映射
 * @returns {Object} 状态到文本的映射
 */
export const getCommissionWithdrawStateText = state => {
  const getText = () => ({
    [COMMISSION_WITHDRAW_STATE.FAIL]: i18n.global.t('AFFILIATE.APPLIED.STATUS_FAIL'),
    [COMMISSION_WITHDRAW_STATE.SUCCESS]: i18n.global.t('AFFILIATE.APPLIED.STATUS_SUCCESS'),
    [COMMISSION_WITHDRAW_STATE.PAYING]: i18n.global.t('AFFILIATE.APPLIED.STATUS_PAYING'),
    [COMMISSION_WITHDRAW_STATE.UNDER_REVIEW]: i18n.global.t('AFFILIATE.APPLIED.STATUS_REVIEW')
  })
  return getText()[state] || ''
}

// 优惠券状态枚举
export const COUPON_STATE = {
  /** 无效 */
  INVALID: 0,
  /** 有效 */
  VALID: 1,
  /** 已使用 */
  USED: 2
}

// 优惠券状态文本映射
export const COUPON_STATE_TEXT = {
  [COUPON_STATE.INVALID]: 'EXPIRED',
  [COUPON_STATE.VALID]: 'VALID',
  [COUPON_STATE.USED]: 'USED'
}

// 优惠券类型枚举
export const COUPON_TYPE = {
  /** 好友券 */
  REFERRAL: 0,
  /** 忠诚回馈券 */
  LOYALTY: 1,
  /** VIP专享券 */
  VIP: 2
}

// 优惠券类型文本映射
export const COUPON_TYPE_TEXT = {
  [COUPON_TYPE.REFERRAL]: 'REFERRAL',
  [COUPON_TYPE.LOYALTY]: 'LOYALTY',
  [COUPON_TYPE.VIP]: 'VIP'
}

/**
 * 入金记录状态枚举
 * @enum {number}
 */
export const DEPOSIT_RECORD_STATE = {
  /** 失败 */
  FAIL: 0,
  /** 成功 */
  SUCCESS: 1,
  /** 等待中 */
  WAITING: 2,
  /** 部分成功 */
  PARTIAL: 3
}

/**
 * 入金记录状态映射
 * @enum {string}
 */
export const DEPOSIT_RECORD_STATE_MAP = {
  [DEPOSIT_RECORD_STATE.FAIL]: 'fail',
  [DEPOSIT_RECORD_STATE.SUCCESS]: 'success',
  [DEPOSIT_RECORD_STATE.WAITING]: 'waiting',
  [DEPOSIT_RECORD_STATE.PARTIAL]: 'partial'
}

/**
 * 入金记录状态文本映射
 * @enum {string}
 */
export const DEPOSIT_RECORD_STATE_TEXT = {
  [DEPOSIT_RECORD_STATE.FAIL]: 'Fail',
  [DEPOSIT_RECORD_STATE.SUCCESS]: 'Success',
  [DEPOSIT_RECORD_STATE.WAITING]: 'Waiting',
  [DEPOSIT_RECORD_STATE.PARTIAL]: 'Partial'
}

/**
 * 资金操作类型
 * @enum {number}
 */
export const FUNDS_OPERATION_TYPE = {
  DEPOSIT: 0, // 入金
  WITHDRAW: 1 // 出金
}

/**
 * 资金操作类型文本映射
 * @enum {string}
 */
export const FUNDS_OPERATION_TYPE_TEXT = {
  [FUNDS_OPERATION_TYPE.DEPOSIT]: 'Deposit',
  [FUNDS_OPERATION_TYPE.WITHDRAW]: 'Withdraw'
}

/**
 * 出金记录状态枚举
 * @enum {number}
 */
export const WITHDRAW_RECORD_STATE = {
  /** 失败 */
  FAIL: 0,
  /** 成功 */
  SUCCESS: 1,
  /** 等待中 */
  WAITING: 2,
  /** 部分成功 */
  PARTIAL: 3,
  /** 审核中 */
  REVIEWING: 4
}

/**
 * 出金记录状态映射
 * @enum {string}
 */
export const WITHDRAW_RECORD_STATE_MAP = {
  [WITHDRAW_RECORD_STATE.FAIL]: 'fail',
  [WITHDRAW_RECORD_STATE.SUCCESS]: 'success',
  [WITHDRAW_RECORD_STATE.WAITING]: 'waiting',
  [WITHDRAW_RECORD_STATE.PARTIAL]: 'partial',
  [WITHDRAW_RECORD_STATE.REVIEWING]: 'reviewing'
}

/**
 * 出金记录状态文本映射
 * @enum {string}
 */
export const WITHDRAW_RECORD_STATE_TEXT = {
  [WITHDRAW_RECORD_STATE.FAIL]: 'Fail',
  [WITHDRAW_RECORD_STATE.SUCCESS]: 'Success',
  [WITHDRAW_RECORD_STATE.WAITING]: 'Waiting',
  [WITHDRAW_RECORD_STATE.PARTIAL]: 'Partial',
  [WITHDRAW_RECORD_STATE.REVIEWING]: 'Reviewing'
}

// 存储的用户账户密码
export const PROP_USER_ACOUNT = 'PROP_USER_ACOUNT'

// 用户是否第一次进入系统
export const PROP_IS_FIRST = 'PROP_IS_FIRST'

/**
 * 埋点事件类型枚举
 * @enum {number}
 */
export const BURIAL_POINT_TYPE = {
  /** 落地页-访问 */
  AD_PAGE_VISIT: 0,
  /** 点击引导页第一页的【next】按钮 */
  GUIDE_STEP1_NEXT: 2,
  /** 点击引导页第二页的【next】按钮 */
  GUIDE_STEP2_NEXT: 3,
  /** 点击引导页第三页的【next】按钮 */
  GUIDE_STEP3_NEXT: 4,
  /** 点击引导页第四页的【next】按钮 */
  GUIDE_STEP4_NEXT: 5,
  /** 点击引导页第五页的【next】按钮 */
  GUIDE_STEP5_NEXT: 6,
  /** 点击注册页面的【send code】按钮 */
  REGISTER_SEND_CODE: 7,
  /** 点击注册页面的【Register Account】按钮 */
  REGISTER_ACCOUNT: 8,
  /** WhatsApp、邮箱、手机号填写完成 */
  CONTACT_INFO_COMPLETE: 9,
  /** 点击发送验证码（事件） */
  SEND_CODE_EVENT: 10,
  /** 填写验证码完成 */
  VERIFY_CODE_COMPLETE: 11,
  /** 输入密码完成 */
  PASSWORD_COMPLETE: 12,
  /** 邮箱、手机号输入完成 */
  ACCOUNT_INFO_COMPLETE: 13,
  /** 注册成功 */
  REGISTER_SUCCESS: 14,
  /** 点击登录页面【Login】按钮 */
  LOGIN_BUTTON: 15,
  /** 填写账号完成 */
  LOGIN_ACCOUNT_COMPLETE: 16,
  /** 填写密码完成 */
  LOGIN_PASSWORD_COMPLETE: 17,
  /** 登录成功 */
  LOGIN_SUCCESS: 18,
  /** 点击首页【Challenge】按钮 */
  HOME_CHALLENGE_BUTTON: 19,
  /** 进入到【Challenge】页面 */
  CHALLENGE_PAGE_ENTER: 20,
  /** 点击【Confirm & Proceed to payment】按钮 */
  CONFIRM_PAYMENT_BUTTON: 21,
  /** 点击【Pay for the order】按钮 */
  PAY_ORDER_BUTTON: 22,
  /** 购买成功 */
  PURCHASE_SUCCESS: 23,
  /** 2步产品介绍【start】按钮 */
  TWO_STEP_START_BUTTON: 24,
  /** 2步产品介绍【step】按钮 */
  TWO_STEP_STEP_BUTTON: 25,
  /** 2步产品介绍【trading condition】 */
  TWO_STEP_TRADING_CONDITION: 26,
  /** 1步产品介绍【start】按钮 */
  ONE_STEP_START_BUTTON: 27,
  /** 1步产品介绍【step】按钮 */
  ONE_STEP_STEP_BUTTON: 28,
  /** 1步产品介绍【trading condition】按钮 */
  ONE_STEP_TRADING_CONDITION_BUTTON: 29,
  /** 试用产品产品介绍【start】按钮 */
  FREE_TRIAL_START_BUTTON: 30,
  /** 落地页-点击install按钮 */
  LANDING_INSTALL_BUTTON: 31,
  /** 落地页-点击share按钮 */
  LANDING_SHARE_BUTTON: 32,
  /** 点击首页下载按钮 */
  HOME_DOWNLOAD_BUTTON: 33,
  /** 跳转app */
  JUMP_APP: 34,
  /** 访问注册页 */
  PV_GUIDE_PAGE: 100,
  /** 访问登录页 */
  PV_LOGIN_PAGE: 101,
  /** 访问首页 */
  PV_HOME_PAGE: 102,
  /** 访问购买页 */
  PV_BUY_PAGE: 103,
  /** 访问确认购买页 */
  PV_CONFIRM_BUY_PAGE: 104,
  /** 访问启动页 */
  PV_START_PAGE: 105,
  /**访问引导页1 */
  PV_GUIDE_PAGE_1: 106,
  /**访问引导页2 */
  PV_GUIDE_PAGE_2: 107
}

/**
 * 埋点事件行为类型枚举
 * @enum {number}
 */
export const BURIAL_EVENT_TYPE = {
  /** 按钮点击行为 */
  BUTTON_CLICK: 0,
  /** 页面事件行为 */
  PAGE_EVENT: 1
}

/**
 * 埋点事件行为类型映射
 * 用于确定每种埋点类型对应的行为类型
 * @enum {number}
 */
export const BURIAL_EVENT_TYPE_MAP = {
  // 按照 BURIAL_POINT_TYPE 的顺序排列
  [BURIAL_POINT_TYPE.AD_PAGE_VISIT]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.GUIDE_STEP1_NEXT]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.GUIDE_STEP2_NEXT]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.GUIDE_STEP3_NEXT]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.GUIDE_STEP4_NEXT]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.GUIDE_STEP5_NEXT]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.REGISTER_SEND_CODE]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.REGISTER_ACCOUNT]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.CONTACT_INFO_COMPLETE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.SEND_CODE_EVENT]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.VERIFY_CODE_COMPLETE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.PASSWORD_COMPLETE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.ACCOUNT_INFO_COMPLETE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.REGISTER_SUCCESS]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.LOGIN_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.LOGIN_ACCOUNT_COMPLETE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.LOGIN_PASSWORD_COMPLETE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.LOGIN_SUCCESS]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.HOME_CHALLENGE_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.CHALLENGE_PAGE_ENTER]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.CONFIRM_PAYMENT_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.PAY_ORDER_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.PURCHASE_SUCCESS]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.TWO_STEP_START_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.TWO_STEP_STEP_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.TWO_STEP_TRADING_CONDITION]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.ONE_STEP_START_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.ONE_STEP_STEP_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.ONE_STEP_TRADING_CONDITION_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.FREE_TRIAL_START_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.LANDING_INSTALL_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.LANDING_SHARE_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.HOME_DOWNLOAD_BUTTON]: BURIAL_EVENT_TYPE.BUTTON_CLICK,
  [BURIAL_POINT_TYPE.PV_GUIDE_PAGE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.PV_LOGIN_PAGE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.PV_HOME_PAGE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.PV_BUY_PAGE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.PV_CONFIRM_BUY_PAGE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.JUMP_APP]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.PV_START_PAGE]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.PV_GUIDE_PAGE_1]: BURIAL_EVENT_TYPE.PAGE_EVENT,
  [BURIAL_POINT_TYPE.PV_GUIDE_PAGE_2]: BURIAL_EVENT_TYPE.PAGE_EVENT
}

// 弹窗类型枚举
export const POPUP_NAMES = {
  FREE_1000: 'free1000',
  FIRST_2000: 'first2000',
  FREE_TRAIL: 'freeTrail',
  BUY_ONE_GET_ONE: 'buyOneGetOne',
  FIRST_1000: 'first1000',
  PROMOTIONS_OFF: 'promotionsOff',
  COMBINED_COUPON: 'combinedCoupon',
  PAY_LATER_ACCOUNT_GIVE: 'payLaterAccountGive',
  PAY_LATER_ACCOUNT_PAY: 'payLaterAccountPay',
  FREE_500: 'free500'
}

// 弹窗链接类型枚举
export const POPUP_LINK_TYPES = {
  INTERNAL: 0, // 内部链接
  EXTERNAL: 1 // 外部链接
}

// 即时弹窗事件名称常量
export const POPUP_EVENTS = {
  FREE_TRIAL_CONGRATULATION: 'showFreeTrialCoupon',
  PAY_SUCCESS_CONGRATULATION: 'showPaySuccessCoupon',
  ACCOUNT_DISCOUNT: 'showAccountDiscount',
  ACCOUNT_BUY_ONE_GET_ONE: 'showAccountBuyOneGetOne'
}

// 广告弹窗存储key枚举
export const AD_DIALOG_STORAGE_KEYS = {
  LAST_INDEX: 'AD_DIALOG_LAST_INDEX',
  FINISH_FLAG: 'AD_DIALOG_FINISH_FLAG'
}

/**
 * 弹窗埋点事件类型枚举
 * @enum {number}
 */
export const POPUP_BURIAL_POINT_TYPE = {
  /** 1000弹窗展示 */
  FIRST1000_SHOW: 10,
  /** 1000弹窗点击 */
  FIRST1000_CLICK: 11,
  /** 2000弹窗展示 */
  FIRST2000_SHOW: 20,
  /** 2000弹窗点击 */
  FIRST2000_CLICK: 21,
  /** 免费试用弹窗展示 */
  FREE_TRAIL_SHOW: 30,
  /** 免费试用弹窗点击 */
  FREE_TRAIL_CLICK: 31,
  /** 买一赠一弹窗展示 */
  BUY_ONE_GET_ONE_SHOW: 40,
  /** 买一赠一弹窗点击 */
  BUY_ONE_GET_ONE_CLICK: 41,
  /** 周末五折弹窗展示 */
  PROMOTIONS_OFF_SHOW: 50,
  /** 周末五折弹窗点击 */
  PROMOTIONS_OFF_CLICK: 51,
  /** 组合优惠券弹窗展示 */
  COMBINED_COUPON_SHOW: 60,
  /** 组合优惠券弹窗点击 */
  COMBINED_COUPON_CLICK: 61,
  /** 活动详情页访问 */
  EVENT_DETAIL_SHOW: 100,
  /** 免费账户领取页面展示 */
  FREE_ACCOUNT_GIVE_PAGE_SHOW: 110,
  /** 免费账户领取页面点击邀请好友 */
  FREE_ACCOUNT_GIVE_PAGE_INVITE_CLICK: 111,
  /** 免费账户领取页面点击领取按钮 */
  FREE_ACCOUNT_GIVE_PAGE_BUTTON_CLICK: 112,
  /** 免费账户领取页面领取成功 */
  FREE_ACCOUNT_GIVE_PAGE_SUCCESS: 113,
  /** 先用后付账户领取页面次数 */
  PAY_LATER_ACCOUNT_GIVE_PAGE_SHOW: 120,
  /** 先用后付账户支付弹窗展示 */
  PAY_LATER_ACCOUNT_PAY_SHOW: 122,
  /** 先用后付账户支付弹窗点击支付 */
  PAY_LATER_ACCOUNT_PAY_CLICK: 123,
  /** 先用后付账户支付弹窗关闭 */
  PAY_LATER_ACCOUNT_PAY_CLOSE: 124
}

/**
 * 弹窗CODE枚举
 * @enum {string}
 * @description 用于点击handleStart时路由跳转的query传参
 */
export const POPUP_CODE = {
  /** 1000弹窗 */
  FIRST1000: 'first1000',
  /** 2000弹窗 */
  FIRST2000: 'first2000',
  /** 免费试用弹窗 */
  FREE_TRAIL: 'freeTrail',
  /** 买一赠一弹窗 */
  BUY_ONE_GET_ONE: 'buyOneGetOne',
  /** 最大折扣弹窗 */
  PROMOTIONS_OFF: 'promotionsOff',
  /** 组合优惠券弹窗 */
  COMBINED_COUPON: 'combinedCoupon',
  /** 先用后付账户领取弹窗 */
  PAY_LATER_ACCOUNT_GIVE: 'payLaterAccountGive',
  /** 先用后付账户支付弹窗 */
  PAY_LATER_ACCOUNT_PAY: 'payLaterAccountPay',
  /** 免费500弹窗 */
  FREE_500: 'free500'
}

/**
 * IB项目佣金卡片类型枚举
 * @enum {string}
 */
export const IB_PROGRAME_COMMISSION_CARD_TYPE = {
  BRONZE: 'BRONZE',
  SILVER: 'SILVER',
  GOLD: 'GOLD',
  PLATINUM: 'PLATINUM'
}

/**
 * 获取所有IB项目佣金卡片数据
 * @returns {Object} 包含所有卡片类型的完整本地化数据对象
 */
export const getAllIbProgrameCommissionCards = () => {
  // 确保返回一个标准的JavaScript对象，明确指定每个属性
  const cardsData = i18n.global.t('ME.PERSONAL_CENTER.IB_PROGRAME.COMMISSION_CARDS')
  return {
    [IB_PROGRAME_COMMISSION_CARD_TYPE.BRONZE]: { ...cardsData.BRONZE },
    [IB_PROGRAME_COMMISSION_CARD_TYPE.SILVER]: { ...cardsData.SILVER },
    [IB_PROGRAME_COMMISSION_CARD_TYPE.GOLD]: { ...cardsData.GOLD },
    [IB_PROGRAME_COMMISSION_CARD_TYPE.PLATINUM]: { ...cardsData.PLATINUM }
  }
}

/**
 * iframe 消息动作类型枚举
 * @enum {string}
 * @description iframe 与父页面通信的消息类型
 */
export const IFRAME_ACTION_TYPE = {
  /** 导航到指定路由 */
  NAVIGATE_TO_ROUTE: 'IFRAME_ACTION_NAVIGATE_TO_ROUTE',
  /** 返回上一页 */
  NAVIGATE_BACK: 'IFRAME_ACTION_NAVIGATE_BACK',
  /** iframe 内部错误 */
  ERROR: 'IFRAME_ACTION_ERROR',
  /** 请求获取语言设置 */
  REQUEST_LOCALE: 'IFRAME_ACTION_REQUEST_LOCALE',
  /** 发送语言设置 */
  SEND_LOCALE: 'IFRAME_ACTION_SEND_LOCALE'
}

/**
 * 免费账户领取状态枚举
 * @enum {number}
 */
export const FREE_ACCOUNT_GIVE_STATE = {
  ON_GOING: 0, // 进行中
  NOT_STARTED: 1, // 未开始
  CLOSED: 2, // 已关闭
  SOLD_OUT: 3 // 已领光
}

/**
 * 用户领取状态枚举
 * @enum {number}
 */
export const USER_GIVE_STATE = {
  /** 可领取 */
  UN_RECEIVED: 0,
  /** 已领取 */
  RECEIVED: 1
}

// 用户免费账户领取结果
export const USER_GIVE_RESULT = {
  SUCCESS: 0, // 领取成功
  ALREADY_EXIST: 1, // 已存在
  SOLD_OUT: 2, // 已领光
  FAIL: 3 // 领取失败
}

/**
 * 免费账户领取方式枚举
 * @enum {number}
 */
export const FREE_ACCOUNT_GIVE_WAY = {
  /** 时间点领取 */
  TIME_POINT: 0,
  /** 邀请好友领取 */
  INVITE_FRIENDS: 1
}

// 后付费领取状态
export const PAY_LATER_CLAIM_STATE = {
  NOT_STARTED: 1, // 未开始
  ON_GOING: 0, // 进行中
  CLOSED: 2 // 已关闭
}

// 用户领取状态
export const USER_CLAIM_STATE = {
  UN_RECEIVED: 0, // 未领取
  RECEIVED: 1 // 已领取
}

// 用户领取结果
export const USER_CLAIM_RESULT = {
  SUCCESS: 0, // 成功
  EXISTS: 1, // 已存在
  FAIL: 3 // 失败
}

// 后付费领取方式
export const PAY_LATER_CLAIM_WAY = {
  TIME_POINT: 0, // 时间点领取
  INVITE_FRIENDS: 1 // 邀请好友领取
}

/**
 * 佣金类型枚举
 * @enum {number}
 */
export const COMMISSION_TYPE = {
  /** 直属佣金 */
  DIRECT: 0,
  /** Team Bonus */
  TEAM_BONUS: 1
}

/**
 * 获取佣金类型文本
 * @param {number} type - 佣金类型
 * @returns {string} 佣金类型文本
 */
export const getCommissionTypeText = type => {
  const getText = () => ({
    [COMMISSION_TYPE.DIRECT]: i18n.global.t('AFFILIATE.APPLIED.COMMISSION_TYPE_DIRECT'),
    [COMMISSION_TYPE.TEAM_BONUS]: i18n.global.t('AFFILIATE.APPLIED.COMMISSION_TYPE_TEAM_BONUS')
  })
  return getText()[type] || ''
}
