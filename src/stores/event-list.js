import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getEventListApi } from '@/server/api/event-list'

export const useEventListStore = defineStore('eventList', () => {
  // 状态
  const eventList = ref([])
  const loading = ref(false)
  const error = ref(null)
  const dataCount = ref(0)
  const pageCount = ref(0)

  // 防重复请求的 Promise 缓存
  let fetchPromise = null

  // 获取促销活动列表数据
  const fetchEventList = async params => {
    // 如果已经在请求中，返回同一个 Promise
    if (fetchPromise) {
      return fetchPromise
    }

    fetchPromise = (async () => {
      try {
        loading.value = true
        error.value = null
        const response = await getEventListApi(params)
        eventList.value = response.data
        dataCount.value = response.dataCount
        pageCount.value = response.pageCount
        return response
      } catch (err) {
        console.error('Error fetching event list:', err)
        error.value = err
        throw err
      } finally {
        loading.value = false
        fetchPromise = null // 请求完成后清除缓存
      }
    })()

    return fetchPromise
  }

  // 获取单个活动详情
  const getEventDetail = id => {
    return eventList.value.find(item => item.promotionsId === id) || null
  }

  // 强制刷新活动列表数据
  const refreshEventList = async params => {
    try {
      loading.value = true
      error.value = null
      const response = await getEventListApi(params)
      eventList.value = response.data
      dataCount.value = response.dataCount
      pageCount.value = response.pageCount
      return response
    } catch (err) {
      console.error('Error refreshing event list:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 清除数据
  const clearEventList = () => {
    eventList.value = []
    dataCount.value = 0
    pageCount.value = 0
    error.value = null
    fetchPromise = null // 同时清除Promise缓存
  }

  return {
    eventList,
    loading,
    error,
    dataCount,
    pageCount,
    fetchEventList,
    refreshEventList,
    getEventDetail,
    clearEventList
  }
})
