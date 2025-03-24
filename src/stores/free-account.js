import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  getFreeAccountGiveDetailApi,
  getFreeAccountGiveLogListApi
} from '@/server/api/free-account'
import { FREE_ACCOUNT_GIVE_STATE, USER_GIVE_STATE } from '@/constants/enums'
import { useI18n } from 'vue-i18n'

export const useFreeAccountStore = defineStore('free-account', () => {
  const { t } = useI18n()

  // 状态
  const freeAccountData = ref({
    accountBalance: 0,
    giveTimeList: [],
    remainingCount: 0,
    userGiveState: USER_GIVE_STATE.UN_RECEIVED,
    giveState: FREE_ACCOUNT_GIVE_STATE.NOT_STARTED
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
        return 'OnGoing'
      case FREE_ACCOUNT_GIVE_STATE.NOT_STARTED:
        return 'Not started'
      case FREE_ACCOUNT_GIVE_STATE.CLOSED:
        return 'Closed'
      case FREE_ACCOUNT_GIVE_STATE.SOLD_OUT:
        return 'Sold Out'
      default:
        return ''
    }
  }

  // 获取按钮文本
  const getButtonText = () => {
    if (freeAccountData.value.userGiveState === USER_GIVE_STATE.RECEIVED) {
      return t('FREE_ACCOUNT.RECEIVED')
    }

    if (freeAccountData.value.giveState === FREE_ACCOUNT_GIVE_STATE.ON_GOING) {
      return t('FREE_ACCOUNT.GET_NOW')
    }

    if (freeAccountData.value.giveState === FREE_ACCOUNT_GIVE_STATE.NOT_STARTED) {
      return t('FREE_ACCOUNT.NOT_STARTED')
    }

    if (freeAccountData.value.giveState === FREE_ACCOUNT_GIVE_STATE.CLOSED) {
      return t('FREE_ACCOUNT.CLOSED')
    }

    if (freeAccountData.value.giveState === FREE_ACCOUNT_GIVE_STATE.SOLD_OUT) {
      return t('FREE_ACCOUNT.SOLD_OUT')
    }

    return t('FREE_ACCOUNT.GET_NOW')
  }

  // 按钮是否禁用
  const isButtonDisabled = () => {
    return (
      freeAccountData.value.userGiveState === USER_GIVE_STATE.RECEIVED ||
      freeAccountData.value.giveState === FREE_ACCOUNT_GIVE_STATE.NOT_STARTED ||
      freeAccountData.value.giveState === FREE_ACCOUNT_GIVE_STATE.CLOSED ||
      freeAccountData.value.giveState === FREE_ACCOUNT_GIVE_STATE.SOLD_OUT
    )
  }

  // 判断时间段是否正在进行中
  const isTimeSlotOngoing = giveState => {
    return giveState === FREE_ACCOUNT_GIVE_STATE.ON_GOING
  }

  // 获取剩余账户数量
  const getRemainingAccounts = () => {
    return freeAccountData.value.remainingCount || 0
  }

  // 刷新免费账户领取详情
  const refreshFreeAccountGiveDetail = () => {
    return fetchFreeAccountGiveDetail()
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
    formatMockLogText
  }
})
