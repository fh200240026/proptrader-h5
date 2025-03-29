import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  getFreeAccountGiveDetailApi,
  getFreeAccountGiveLogListApi,
  giveFreeAccountApi,
  getPropInviteLinkApi,
  getPropInviteUserListApi
} from '@/server/api/free-account'
import {
  FREE_ACCOUNT_GIVE_STATE,
  USER_GIVE_STATE,
  USER_GIVE_RESULT,
  FREE_ACCOUNT_GIVE_WAY
} from '@/constants/enums'
import { useI18n } from 'vue-i18n'

export const useFreeAccountStore = defineStore('free-account', () => {
  const { t } = useI18n()

  // 状态
  const freeAccountData = ref({
    giveTimeList: [],
    userGiveState: USER_GIVE_STATE.UN_RECEIVED,
    giveState: FREE_ACCOUNT_GIVE_STATE.NOT_STARTED,
    countDownSeconds: 0,
    accountBalance: 0,
    remainNum: 0,
    inviteNum: 0,
    inviteUserList: []
  })
  const giveLogList = ref([])
  const loading = ref(false)
  const error = ref(null)
  const inviteLink = ref('')
  const inviteUserList = ref([])
  const inviteNum = ref(0) // 邀请人数量

  // 状态计算属性
  const successInviteCount = computed(() => {
    return inviteUserList.value.filter(user => user.userInviteState === 1).length
  })

  const canGetFreeAccountByInvites = computed(() => {
    return inviteNum.value >= 3
  })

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

  // 获取Prop邀请链接
  const fetchPropInviteLink = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await getPropInviteLinkApi()
      inviteLink.value = response.data || ''
      return response
    } catch (err) {
      console.error('Failed to fetch prop invite link:', err)
      error.value = err.message || 'An error occurred'
      throw err
    } finally {
      loading.value = false
    }
  }

  // 获取Prop邀请用户列表
  const fetchPropInviteUserList = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await getPropInviteUserListApi()
      inviteUserList.value = response.data?.inviteUserList || []
      inviteNum.value = response.data?.inviteNum || 0
      return response
    } catch (err) {
      console.error('Failed to fetch prop invite user list:', err)
      error.value = err.message || 'An error occurred'
      throw err
    } finally {
      loading.value = false
    }
  }

  // 格式化领取记录的文本
  const formatGiveLogText = item => {
    // 先处理插值
    const interpolatedText = t('FREE_ACCOUNT.LOG_TEXT', {
      username: item.vebsonUserName,
      balance: item.accountBalance,
      date: item.createTime.split(' ')[0]
    })

    // 再处理高亮标签
    const formattedHtml = interpolatedText
      .replace(/\[\[user-name\]\](.*?)\[\[\/user-name\]\]/g, '<span class="user-name">$1</span>')
      .replace(
        /\[\[account-balance\]\](.*?)\[\[\/account-balance\]\]/g,
        '<span class="account-balance">$1</span>'
      )
      .replace(
        /\[\[create-time\]\](.*?)\[\[\/create-time\]\]/g,
        '<span class="create-time">$1</span>'
      )

    return { html: formattedHtml }
  }

  // 格式化模拟日志数据的文本
  const formatMockLogText = mockItem => {
    // 先处理插值
    const interpolatedText = t('FREE_ACCOUNT.LOG_TEXT', {
      username: mockItem.username,
      balance: mockItem.balance,
      date: mockItem.date
    })

    // 再处理高亮标签
    const formattedHtml = interpolatedText
      .replace(/\[\[user-name\]\](.*?)\[\[\/user-name\]\]/g, '<span class="user-name">$1</span>')
      .replace(
        /\[\[account-balance\]\](.*?)\[\[\/account-balance\]\]/g,
        '<span class="account-balance">$1</span>'
      )
      .replace(
        /\[\[create-time\]\](.*?)\[\[\/create-time\]\]/g,
        '<span class="create-time">$1</span>'
      )

    return { html: formattedHtml }
  }

  // 获取时间段状态文本
  const getTimeSlotStatusText = (giveState, timeSlot) => {
    // 状态文本映射
    const statusTextMap = {
      [FREE_ACCOUNT_GIVE_STATE.ON_GOING]: t('FREE_ACCOUNT.ONGOING'),
      [FREE_ACCOUNT_GIVE_STATE.NOT_STARTED]: t('FREE_ACCOUNT.NOT_STARTED'),
      [FREE_ACCOUNT_GIVE_STATE.CLOSED]: t('FREE_ACCOUNT.CLOSED'),
      [FREE_ACCOUNT_GIVE_STATE.SOLD_OUT]: t('FREE_ACCOUNT.ONGOING')
    }

    // 检查是否有正在进行中的时间段（包括已领光状态）
    const hasOngoingTimeSlot = freeAccountData.value.giveTimeList.some(
      slot =>
        slot.giveState === FREE_ACCOUNT_GIVE_STATE.ON_GOING ||
        slot.giveState === FREE_ACCOUNT_GIVE_STATE.SOLD_OUT
    )

    // 如果有进行中的时间段，直接返回常规状态文本
    if (hasOngoingTimeSlot) {
      return statusTextMap[giveState] || ''
    }

    // 确定下一个即将开始的时间段
    const nextTimeSlot = getNextTimeSlot()

    // 如果当前时间段是下一个即将开始的时间段，显示为"Coming"
    if (nextTimeSlot && timeSlot.timeCode === nextTimeSlot.timeCode) {
      return t('FREE_ACCOUNT.COMING')
    }

    // 否则返回常规状态文本
    return statusTextMap[giveState] || ''
  }

  // 获取下一个即将开始的时间段
  const getNextTimeSlot = () => {
    const { giveTimeList } = freeAccountData.value

    // 优先查找未开始的时间段
    const firstNotStartedSlot = giveTimeList.find(
      slot => slot.giveState === FREE_ACCOUNT_GIVE_STATE.NOT_STARTED
    )

    if (firstNotStartedSlot) {
      return firstNotStartedSlot
    }

    // 如果没有未开始的时间段，返回第一个已关闭的时间段
    return giveTimeList.find(slot => slot.giveState === FREE_ACCOUNT_GIVE_STATE.CLOSED)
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

  // 刷新免费账户领取详情
  const refreshFreeAccountGiveDetail = () => {
    return fetchFreeAccountGiveDetail()
  }

  // 领取免费账户
  const giveFreeAccount = async (giveWay = 0) => {
    loading.value = true
    error.value = null

    try {
      const response = await giveFreeAccountApi({ giveWay })
      return response
    } catch (err) {
      console.error('Failed to give free account:', err)
      error.value = err.message || 'An error occurred'
      throw err
    } finally {
      loading.value = false
      // 无论成功失败，都刷新数据
      try {
        await fetchFreeAccountGiveDetail()
        await fetchFreeAccountGiveLogList()
      } catch (refreshError) {
        console.error('Failed to refresh data after give free account:', refreshError)
      }
    }
  }

  return {
    // 状态
    freeAccountData,
    giveLogList,
    loading,
    error,
    mockLogs,
    inviteLink,
    inviteUserList,
    inviteNum,
    // 计算属性
    successInviteCount,
    canGetFreeAccountByInvites,
    // 枚举
    FREE_ACCOUNT_GIVE_STATE,
    USER_GIVE_STATE,
    USER_GIVE_RESULT,
    FREE_ACCOUNT_GIVE_WAY,
    // 方法
    fetchFreeAccountGiveDetail,
    fetchFreeAccountGiveLogList,
    fetchPropInviteLink,
    fetchPropInviteUserList,
    getTimeSlotStatusText,
    getButtonText,
    isButtonDisabled,
    isTimeSlotOngoing,
    refreshFreeAccountGiveDetail,
    formatGiveLogText,
    formatMockLogText,
    giveFreeAccount
  }
})
