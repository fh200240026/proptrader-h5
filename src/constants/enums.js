import { ENUMS } from './texts'

export const VERIFICATION_CODE_TYPES = {
  REGISTER: 0,
  FORGOT_PASSWORD: 1
}

export const ACCOUNT_TASK_STATE = {
  FAILED: 0,
  ONGOING: 1,
  CANCELED: 2
}

export const ACCOUNT_TASK_STATE_TEXT = {
  [ACCOUNT_TASK_STATE.ONGOING]: ENUMS.ACCOUNT_TASK_STATE.ONGOING,
  [ACCOUNT_TASK_STATE.FAILED]: ENUMS.ACCOUNT_TASK_STATE.FAILED,
  [ACCOUNT_TASK_STATE.CANCELED]: ENUMS.ACCOUNT_TASK_STATE.CANCELED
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

export const TRADING_JOURNAL_SORT_OPTIONS = [
  { label: 'Open Time ↑', value: TRADING_JOURNAL_SORT.OPEN_TIME_ASC },
  { label: 'Open Time ↓', value: TRADING_JOURNAL_SORT.OPEN_TIME_DESC },
  { label: 'Order Type ↑', value: TRADING_JOURNAL_SORT.ORDER_TYPE_ASC },
  { label: 'Order Type ↓', value: TRADING_JOURNAL_SORT.ORDER_TYPE_DESC },
  { label: 'Volume ↑', value: TRADING_JOURNAL_SORT.VOLUME_ASC },
  { label: 'Volume ↓', value: TRADING_JOURNAL_SORT.VOLUME_DESC },
  { label: 'Close Time ↑', value: TRADING_JOURNAL_SORT.CLOSE_TIME_ASC },
  { label: 'Close Time ↓', value: TRADING_JOURNAL_SORT.CLOSE_TIME_DESC },
  { label: 'Profit ↑', value: TRADING_JOURNAL_SORT.PROFIT_ASC },
  { label: 'Profit ↓', value: TRADING_JOURNAL_SORT.PROFIT_DESC },
  { label: 'Duration ↑', value: TRADING_JOURNAL_SORT.DURATION_ASC },
  { label: 'Duration ↓', value: TRADING_JOURNAL_SORT.DURATION_DESC }
]

export const CARD_TYPE = {
  ID_CARD: 0,
  PASSPORT: 1
}

export const CARD_TYPE_TEXT = {
  [CARD_TYPE.ID_CARD]: ENUMS.CARD_TYPE.ID_CARD,
  [CARD_TYPE.PASSPORT]: ENUMS.CARD_TYPE.PASSPORT
}

export const CARD_TYPE_OPTIONS = [
  { text: CARD_TYPE_TEXT[CARD_TYPE.ID_CARD], value: CARD_TYPE.ID_CARD },
  { text: CARD_TYPE_TEXT[CARD_TYPE.PASSPORT], value: CARD_TYPE.PASSPORT }
]

export const GENDER = {
  MALE: 0,
  FEMALE: 1
}

export const GENDER_TEXT = {
  [GENDER.MALE]: ENUMS.GENDER.MALE,
  [GENDER.FEMALE]: ENUMS.GENDER.FEMALE
}

export const GENDER_OPTIONS = [
  { text: GENDER_TEXT[GENDER.MALE], value: GENDER.MALE },
  { text: GENDER_TEXT[GENDER.FEMALE], value: GENDER.FEMALE }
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

/**
 * 信息完成进度文本
 * @enum {string}
 */
export const INFO_COMPLETE_PROGRESS_TEXT = {
  [INFO_COMPLETE_PROGRESS.PENDING_BASIC_INFO]: ENUMS.INFO_COMPLETE_PROGRESS.PENDING_BASIC_INFO,
  [INFO_COMPLETE_PROGRESS.PENDING_KYC]: ENUMS.INFO_COMPLETE_PROGRESS.PENDING_KYC,
  [INFO_COMPLETE_PROGRESS.REVIEWING]: ENUMS.INFO_COMPLETE_PROGRESS.REVIEWING,
  [INFO_COMPLETE_PROGRESS.COMPLETED]: ENUMS.INFO_COMPLETE_PROGRESS.COMPLETED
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

export const ACCOUNT_TYPE_TEXT = {
  [ACCOUNT_TYPE.DIGITAL_CURRENCY]: ENUMS.ACCOUNT_TYPE.DIGITAL_CURRENCY,
  [ACCOUNT_TYPE.BANK_CARD]: ENUMS.ACCOUNT_TYPE.BANK_CARD
}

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
export const WITHDRAW_TYPE_TEXT = {
  [WITHDRAW_TYPE.REWARD]: ENUMS.WITHDRAW_TYPE.REWARD,
  [WITHDRAW_TYPE.COMMISSION]: ENUMS.WITHDRAW_TYPE.COMMISSION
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
 * 埋点类型枚举
 * @enum {number}
 */
export const POINT_TYPE = {
  /** 落地页-访问 */
  VISIT: 0,
  /** 落地页-点击install按钮 */
  INSTALL: 31,
  /** 落地页-点击share按钮 */
  SHARE: 32,
  /** 点击首页下载按钮 */
  DOWNLOAD: 33
}

/**
 * 埋点事件类型枚举
 * @enum {number}
 */
export const EVENT_TYPE = {
  /** 按钮类型 */
  BUTTON: 0,
  /** 事件类型 */
  EVENT: 1
}

/**
 * 埋点事件类型映射
 * @enum {number}
 */
export const EVENT_TYPE_MAP = {
  [POINT_TYPE.VISIT]: EVENT_TYPE.EVENT,
  [POINT_TYPE.INSTALL]: EVENT_TYPE.BUTTON,
  [POINT_TYPE.SHARE]: EVENT_TYPE.BUTTON,
  [POINT_TYPE.DOWNLOAD]: EVENT_TYPE.BUTTON
}
