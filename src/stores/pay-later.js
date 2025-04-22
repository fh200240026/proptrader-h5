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
    accountBalances: [2000],
    accountSizeList: [],
    selectedAccountSize: 2000
  })
  const loading = ref(false)
  // 细分各个loading状态
  const detailLoading = ref(false) // 获取详情的loading状态
  const claimLoading = ref(false) // 领取账户的loading状态
  const logListLoading = ref(false) // 获取领取记录的loading状态

  const error = ref(null)
  const giveLogList = ref([]) // 添加领取记录列表

  // 获取后付费详情
  const fetchPayLaterDetail = async () => {
    loading.value = true
    detailLoading.value = true
    error.value = null

    try {
      const response = await getPayLaterDetailApi()
      payLaterData.value = {
        ...payLaterData.value,
        ...response.data
      }

      // 默认选择第一个可选规格，如果没有可选规格则保持null
      if (payLaterData.value.accountSizeList && payLaterData.value.accountSizeList.length > 0) {
        payLaterData.value.selectedAccountSize = payLaterData.value.accountSizeList[0]
      } else {
        payLaterData.value.selectedAccountSize = payLaterData.value.accountBalances[0]
      }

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

  // 设置选择的账户规格
  const setSelectedAccountSize = size => {
    payLaterData.value.selectedAccountSize = size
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
    // 如果状态是已关闭，返回"Closed"
    if (payLaterData.value.claimState === PAY_LATER_CLAIM_STATE.CLOSED) {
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
  const claimPayLaterAccount = async accountSize => {
    // 使用传入的accountSize或者从store中获取
    const sizeToUse = accountSize || payLaterData.value.selectedAccountSize

    if (!sizeToUse) {
      throw new Error('No account size selected')
    }

    loading.value = true
    claimLoading.value = true
    error.value = null

    try {
      const response = await claimPayLaterAccountApi(sizeToUse)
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
    getButtonText,
    getDisabledButtonText,
    isButtonDisabled,
    isTimeSlotOngoing,
    claimPayLaterAccount,
    setSelectedAccountSize
  }
})
