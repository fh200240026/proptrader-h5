import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  getPayLaterDetailApi,
  claimPayLaterAccountApi,
  getPayLaterAccountGiveLogListApi
} from '@/server/api/pay-later'
import {
  PAY_LATER_CLAIM_STATE,
  USER_CLAIM_STATE,
  USER_CLAIM_RESULT,
  PAY_LATER_CLAIM_WAY
} from '@/constants/enums'
import { useI18n } from 'vue-i18n'

export const usePayLaterStore = defineStore('pay-later', () => {
  const { t } = useI18n()

  // 状态
  const payLaterData = ref({
    claimTimeList: [],
    userClaimState: USER_CLAIM_STATE.UN_RECEIVED,
    claimState: PAY_LATER_CLAIM_STATE.CLOSED,
    countDownSeconds: 0,
    accountBalance: 2000,
    remainNum: 0
  })
  const loading = ref(false)
  // 细分各个loading状态
  const detailLoading = ref(false) // 获取详情的loading状态
  const claimLoading = ref(false) // 领取账户的loading状态
  const logListLoading = ref(false) // 获取领取记录的loading状态

  const error = ref(null)
  const giveLogList = ref([]) // 添加领取记录列表

  // 模拟数据，当没有真实记录时使用
  const mockLogs = [
    {
      accountBalance: 2000,
      vebsonUserName: '654***321',
      createTime: '2025/04/02'
    },
    {
      accountBalance: 2000,
      vebsonUserName: '987***654',
      createTime: '2025/04/01'
    },
    {
      accountBalance: 2000,
      vebsonUserName: '123***789',
      createTime: '2025/04/01'
    }
  ]

  // 获取后付费详情
  const fetchPayLaterDetail = async () => {
    loading.value = true
    detailLoading.value = true
    error.value = null

    try {
      const response = await getPayLaterDetailApi()
      payLaterData.value = response.data || payLaterData.value
      return response
    } catch (err) {
      console.error('Failed to fetch pay later detail:', err)
      error.value = err.message || 'An error occurred'
      throw err
    } finally {
      loading.value = false
      detailLoading.value = false
    }
  }

  // 获取后付费账户领取记录列表
  const fetchPayLaterAccountGiveLogList = async () => {
    logListLoading.value = true

    try {
      const response = await getPayLaterAccountGiveLogListApi()
      giveLogList.value = response.data || []
      return response
    } catch (err) {
      console.error('Failed to fetch pay later account give log list:', err)
      throw err
    } finally {
      logListLoading.value = false
    }
  }

  // 格式化领取记录文本
  const formatGiveLogText = log => {
    const userName = `<span class="user-name">${log.vebsonUserName}</span>`
    const accountAmount = `<span class="account-balance">$${log.accountBalance}</span>`
    const createTime = `<span class="create-time">${log.createTime}</span>`

    return {
      html: `${userName} ${t('PAY_LATER.SUCCESSFUL_COLLECTION')} ${accountAmount} ${t('PAY_LATER.ACCOUNT')} ${createTime}`
    }
  }

  // 格式化模拟记录文本
  const formatMockLogText = log => {
    return formatGiveLogText(log)
  }

  // 获取时间段状态文本
  const getTimeSlotStatusText = (claimState, timeSlot) => {
    // 状态文本映射
    const statusTextMap = {
      [PAY_LATER_CLAIM_STATE.ON_GOING]: t('PAY_LATER.ONGOING'),
      [PAY_LATER_CLAIM_STATE.NOT_STARTED]: t('PAY_LATER.NOT_STARTED'),
      [PAY_LATER_CLAIM_STATE.CLOSED]: t('PAY_LATER.CLOSED'),
      [PAY_LATER_CLAIM_STATE.SOLD_OUT]: t('PAY_LATER.ONGOING')
    }

    // 检查是否有正在进行中的时间段（包括已领光状态）
    const hasOngoingTimeSlot = payLaterData.value.claimTimeList.some(
      slot =>
        slot.claimState === PAY_LATER_CLAIM_STATE.ON_GOING ||
        slot.claimState === PAY_LATER_CLAIM_STATE.SOLD_OUT
    )

    // 如果有进行中的时间段，直接返回常规状态文本
    if (hasOngoingTimeSlot) {
      return statusTextMap[claimState] || ''
    }

    // 确定下一个即将开始的时间段
    const nextTimeSlot = getNextTimeSlot()

    // 如果当前时间段是下一个即将开始的时间段，显示为"Coming"
    if (nextTimeSlot && timeSlot.timeCode === nextTimeSlot.timeCode) {
      return t('PAY_LATER.COMING')
    }

    // 否则返回常规状态文本
    return statusTextMap[claimState] || ''
  }

  // 获取下一个即将开始的时间段
  const getNextTimeSlot = () => {
    const { claimTimeList } = payLaterData.value

    // 优先查找未开始的时间段
    const firstNotStartedSlot = claimTimeList.find(
      slot => slot.claimState === PAY_LATER_CLAIM_STATE.NOT_STARTED
    )

    if (firstNotStartedSlot) {
      return firstNotStartedSlot
    }

    // 如果没有未开始的时间段，返回第一个已关闭的时间段
    return claimTimeList.find(slot => slot.claimState === PAY_LATER_CLAIM_STATE.CLOSED)
  }

  // 获取按钮文本
  const getButtonText = () => {
    // 1. 首先检查用户是否已领取
    if (payLaterData.value.userClaimState === USER_CLAIM_STATE.RECEIVED) {
      return t('PAY_LATER.RECEIVED')
    }

    // 2. 获取活动状态
    const timeSlots = payLaterData.value.claimTimeList || []
    if (timeSlots.length === 0) {
      return t('PAY_LATER.NOT_STARTED') // 默认为未开始
    }

    // 检查是否有已领光的时间段
    const hasSoldOut = timeSlots.some(
      timeSlot => timeSlot.claimState === PAY_LATER_CLAIM_STATE.SOLD_OUT
    )
    // 如果有已领光的时间段，显示"Already sold out"
    if (hasSoldOut) {
      return t('PAY_LATER.SOLD_OUT')
    }

    // 检查是否有正在进行的时间段
    const hasOngoing = timeSlots.some(
      timeSlot => timeSlot.claimState === PAY_LATER_CLAIM_STATE.ON_GOING
    )
    // 如果有正在进行的时间段，显示"Claim Now"
    if (hasOngoing) {
      return t('PAY_LATER.CLAIM_NOW')
    }

    // 检查是否有未开始的时间段
    const hasNotStarted = timeSlots.some(
      timeSlot => timeSlot.claimState === PAY_LATER_CLAIM_STATE.NOT_STARTED
    )

    // 如果有未开始的时间段，显示"Not started"
    if (hasNotStarted) {
      return t('PAY_LATER.NOT_STARTED')
    }

    // 默认情况
    return t('PAY_LATER.NOT_STARTED')
  }

  // 获取禁用按钮文本
  const getDisabledButtonText = () => {
    // 如果状态是已售罄，返回"Sold Out"
    if (payLaterData.value.claimState === PAY_LATER_CLAIM_STATE.SOLD_OUT) {
      return t('PAY_LATER.SOLD_OUT')
    }
    // 如果状态是已关闭，返回"Closed"
    else if (payLaterData.value.claimState === PAY_LATER_CLAIM_STATE.CLOSED) {
      return t('PAY_LATER.CLOSED')
    }
    // 其他情况（包括未开始）返回"Not Started"
    else {
      return t('PAY_LATER.NOT_STARTED')
    }
  }

  // 按钮是否禁用
  const isButtonDisabled = () => {
    // 1. 如果用户已领取，按钮禁用
    if (payLaterData.value.userClaimState === USER_CLAIM_STATE.RECEIVED) {
      return true
    }

    // 2. 检查是否有进行中的时间段，如果有则按钮启用
    const hasOngoingTimeSlot = payLaterData.value.claimTimeList.some(
      timeSlot => timeSlot.claimState === PAY_LATER_CLAIM_STATE.ON_GOING
    )
    if (hasOngoingTimeSlot) {
      return false
    }

    // 3. 如果没有进行中的时间段，按钮禁用
    return true
  }

  // 判断时间段是否正在进行中
  const isTimeSlotOngoing = claimState => {
    return (
      claimState === PAY_LATER_CLAIM_STATE.ON_GOING || claimState === PAY_LATER_CLAIM_STATE.SOLD_OUT
    )
  }

  // 领取后付费账户
  const claimPayLaterAccount = async () => {
    loading.value = true
    claimLoading.value = true
    error.value = null

    try {
      const response = await claimPayLaterAccountApi()
      return response
    } catch (err) {
      console.error('Failed to claim pay later account:', err)
      error.value = err.message || 'An error occurred'
      throw err
    } finally {
      loading.value = false
      claimLoading.value = false
      // 无论成功失败，都刷新数据
      try {
        await fetchPayLaterDetail()
      } catch (refreshError) {
        console.error('Failed to refresh data after claim pay later account:', refreshError)
      }
    }
  }

  return {
    // 状态
    payLaterData,
    loading,
    detailLoading,
    claimLoading,
    logListLoading,
    error,
    giveLogList,
    mockLogs,
    // 枚举
    PAY_LATER_CLAIM_STATE,
    USER_CLAIM_STATE,
    USER_CLAIM_RESULT,
    PAY_LATER_CLAIM_WAY,
    // 方法
    fetchPayLaterDetail,
    fetchPayLaterAccountGiveLogList,
    formatGiveLogText,
    formatMockLogText,
    getTimeSlotStatusText,
    getButtonText,
    getDisabledButtonText,
    isButtonDisabled,
    isTimeSlotOngoing,
    claimPayLaterAccount
  }
})
