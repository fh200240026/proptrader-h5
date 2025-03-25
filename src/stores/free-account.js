import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  getFreeAccountGiveDetailApi,
  getFreeAccountGiveLogListApi,
  giveFreeAccountApi
} from '@/server/api/free-account'
import { FREE_ACCOUNT_GIVE_STATE, USER_GIVE_STATE, USER_GIVE_RESULT } from '@/constants/enums'
import { useI18n } from 'vue-i18n'

export const useFreeAccountStore = defineStore('free-account', () => {
  const { t } = useI18n()

  // 状态
  const freeAccountData = ref({
    accountBalance: 0,
    giveTimeList: [],
    remainingCount: 0,
    userGiveState: USER_GIVE_STATE.UN_RECEIVED,
    giveState: FREE_ACCOUNT_GIVE_STATE.NOT_STARTED,
    countDownSeconds: 0
  })
  const giveLogList = ref([])
  const loading = ref(false)
  const error = ref(null)

  // 模拟日志数据
  const mockLogs = [
    { username: 'Clare Lu', balance: '500', date: '2025/2/25' },
    { username: 'John Smith', balance: '1000', date: '2025/2/24' },
    { username: 'Emma Watson', balance: '2000', date: '2025/2/23' },
    { username: 'Michael Brown', balance: '5000', date: '2025/2/22' }
  ]

  // 获取免费账户领取详情
  const fetchFreeAccountGiveDetail = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await getFreeAccountGiveDetailApi()
      freeAccountData.value = response.data || freeAccountData.value
      return response
    } catch (err) {
      console.error('Failed to fetch free account give detail:', err)
      error.value = err.message || 'An error occurred'
      throw err
    } finally {
      loading.value = false
    }
  }

  // 获取免费账户领取日志列表
  const fetchFreeAccountGiveLogList = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await getFreeAccountGiveLogListApi()
      giveLogList.value = response.data || []
      return response
    } catch (err) {
      console.error('Failed to fetch free account give log list:', err)
      error.value = err.message || 'An error occurred'
      throw err
    } finally {
      loading.value = false
    }
  }

  // 格式化领取记录的文本
  const formatGiveLogText = item => {
    return {
      html: t('FREE_ACCOUNT.LOG_TEXT', {
        username: item.vebsonUserName,
        balance: item.accountBalance,
        date: item.createTime.split(' ')[0]
      })
    }
  }

  // 格式化模拟日志数据的文本
  const formatMockLogText = mockItem => {
    return {
      html: t('FREE_ACCOUNT.LOG_TEXT', {
        username: mockItem.username,
        balance: mockItem.balance,
        date: mockItem.date
      })
    }
  }

  // 获取时间段状态文本
  const getTimeSlotStatusText = giveState => {
    switch (giveState) {
      case FREE_ACCOUNT_GIVE_STATE.ON_GOING:
        return t('FREE_ACCOUNT.ONGOING')
      case FREE_ACCOUNT_GIVE_STATE.NOT_STARTED:
        return t('FREE_ACCOUNT.NOT_STARTED')
      case FREE_ACCOUNT_GIVE_STATE.CLOSED:
        return t('FREE_ACCOUNT.CLOSED')
      case FREE_ACCOUNT_GIVE_STATE.SOLD_OUT:
        // 在时间段区域，已领光状态也显示为进行中
        return t('FREE_ACCOUNT.ONGOING')
      default:
        return ''
    }
  }

  // 获取按钮文本
  const getButtonText = () => {
    // 1. 首先检查用户是否已领取
    if (freeAccountData.value.userGiveState === USER_GIVE_STATE.RECEIVED) {
      return t('FREE_ACCOUNT.RECEIVED')
    }

    // 2. 获取活动状态
    const timeSlots = freeAccountData.value.giveTimeList || []
    if (timeSlots.length === 0) {
      return t('FREE_ACCOUNT.NOT_STARTED') // 默认为未开始
    }

    // 检查是否有已领光的时间段
    const hasSoldOut = timeSlots.some(
      timeSlot => timeSlot.giveState === FREE_ACCOUNT_GIVE_STATE.SOLD_OUT
    )
    // 如果有已领光的时间段，显示"Already sold out"
    if (hasSoldOut) {
      return t('FREE_ACCOUNT.SOLD_OUT')
    }

    // 检查是否有正在进行的时间段
    const hasOngoing = timeSlots.some(
      timeSlot => timeSlot.giveState === FREE_ACCOUNT_GIVE_STATE.ON_GOING
    )
    // 如果有正在进行的时间段，显示"Get Now"
    if (hasOngoing) {
      return t('FREE_ACCOUNT.GET_NOW')
    }

    // 检查是否有未开始的时间段
    const hasNotStarted = timeSlots.some(
      timeSlot => timeSlot.giveState === FREE_ACCOUNT_GIVE_STATE.NOT_STARTED
    )

    // 如果有未开始的时间段，显示"Not started"
    if (hasNotStarted) {
      return t('FREE_ACCOUNT.NOT_STARTED')
    }

    // 默认情况
    return t('FREE_ACCOUNT.NOT_STARTED')
  }

  // 按钮是否禁用
  const isButtonDisabled = () => {
    // 1. 如果用户已领取，按钮禁用
    if (freeAccountData.value.userGiveState === USER_GIVE_STATE.RECEIVED) {
      return true
    }

    // 2. 检查是否有进行中的时间段，如果有则按钮启用
    const hasOngoingTimeSlot = freeAccountData.value.giveTimeList.some(
      timeSlot => timeSlot.giveState === FREE_ACCOUNT_GIVE_STATE.ON_GOING
    )
    if (hasOngoingTimeSlot) {
      return false
    }

    // 3. 如果没有进行中的时间段，按钮禁用
    return true
  }

  // 判断时间段是否正在进行中
  const isTimeSlotOngoing = giveState => {
    return (
      giveState === FREE_ACCOUNT_GIVE_STATE.ON_GOING ||
      giveState === FREE_ACCOUNT_GIVE_STATE.SOLD_OUT
    )
  }

  // 获取剩余账户数量
  const getRemainingAccounts = () => {
    return freeAccountData.value.remainingCount || 0
  }

  // 刷新免费账户领取详情
  const refreshFreeAccountGiveDetail = () => {
    return fetchFreeAccountGiveDetail()
  }

  // 领取免费账户
  const giveFreeAccount = async timeCode => {
    loading.value = true
    error.value = null

    try {
      const response = await giveFreeAccountApi(timeCode)

      // 领取成功后刷新数据
      if (response.data?.userGiveResult === USER_GIVE_RESULT.SUCCESS) {
        await fetchFreeAccountGiveDetail()
      }

      return response
    } catch (err) {
      console.error('Failed to give free account:', err)
      error.value = err.message || 'An error occurred'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    // 状态
    freeAccountData,
    giveLogList,
    loading,
    error,
    mockLogs,
    // 枚举
    FREE_ACCOUNT_GIVE_STATE,
    USER_GIVE_STATE,
    USER_GIVE_RESULT,
    // 方法
    fetchFreeAccountGiveDetail,
    fetchFreeAccountGiveLogList,
    getTimeSlotStatusText,
    getButtonText,
    isButtonDisabled,
    isTimeSlotOngoing,
    getRemainingAccounts,
    refreshFreeAccountGiveDetail,
    formatGiveLogText,
    formatMockLogText,
    giveFreeAccount
  }
})
