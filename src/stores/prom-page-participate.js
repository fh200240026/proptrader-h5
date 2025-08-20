import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getPromPageParticipateApi } from '@/server/api/prom-page-participate'

export const usePromPageParticipateStore = defineStore('promPageParticipate', () => {
  // 状态
  const participatorCount = ref(0) // 免费账号领取人数
  const withdrawAmount = ref(0.0) // 免费账号总提现金额
  const isParticipate = ref(false) // 是否参与了活动
  const marqueeDataList = ref([]) // 跑马灯数据
  const commentList = ref([]) // 评论数据
  const loading = ref(false)
  const error = ref(null)

  // 防重复请求的 Promise 缓存
  let fetchPromise = null

  // 获取活动页参与数据
  const fetchPromPageParticipateData = async (params = {}) => {
    // 如果已经在请求中，返回同一个 Promise
    if (fetchPromise) {
      return fetchPromise
    }

    fetchPromise = (async () => {
      try {
        loading.value = true
        error.value = null
        const response = await getPromPageParticipateApi(params)

        // 更新状态
        participatorCount.value = response.participatorCount
        withdrawAmount.value = response.withdrawAmount
        isParticipate.value = response.isParticipate
        marqueeDataList.value = response.marqueeDataList
        commentList.value = response.commentList

        return response
      } catch (err) {
        console.error('Error fetching prom page participate data:', err)
        error.value = err
        throw err
      } finally {
        loading.value = false
        fetchPromise = null // 请求完成后清除缓存
      }
    })()

    return fetchPromise
  }

  // 强制刷新活动参与数据
  const refreshPromPageParticipateData = async (params = {}) => {
    try {
      loading.value = true
      error.value = null
      const response = await getPromPageParticipateApi(params)

      // 更新状态
      participatorCount.value = response.participatorCount
      withdrawAmount.value = response.withdrawAmount
      isParticipate.value = response.isParticipate
      marqueeDataList.value = response.marqueeDataList
      commentList.value = response.commentList

      return response
    } catch (err) {
      console.error('Error refreshing prom page participate data:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 清除数据
  const clearPromPageParticipateData = () => {
    participatorCount.value = 0
    withdrawAmount.value = 0.0
    isParticipate.value = false
    marqueeDataList.value = []
    commentList.value = []
    error.value = null
    fetchPromise = null // 同时清除Promise缓存
  }

  // 获取格式化的参与人数
  const getFormattedParticipatorCount = () => {
    return participatorCount.value.toLocaleString()
  }

  // 获取格式化的提现总额
  const getFormattedWithdrawAmount = () => {
    return `$${withdrawAmount.value.toFixed(2)}`
  }

  return {
    // 状态
    participatorCount,
    withdrawAmount,
    isParticipate,
    marqueeDataList,
    commentList,
    loading,
    error,

    // 方法
    fetchPromPageParticipateData,
    refreshPromPageParticipateData,
    clearPromPageParticipateData,
    getFormattedParticipatorCount,
    getFormattedWithdrawAmount
  }
})
