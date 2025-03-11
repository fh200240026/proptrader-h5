import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getEventListApi } from '@/server/api/event-list'

export const useEventListStore = defineStore(
  'eventList',
  () => {
    // 状态
    const eventList = ref([])
    const loading = ref(false)
    const error = ref(null)
    const dataCount = ref(0)
    const pageCount = ref(0)

    // 获取促销活动列表数据
    const fetchEventList = async params => {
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
      }
    }

    // 获取单个活动详情
    const getEventDetail = id => {
      return eventList.value.find(item => item.promotionsId === id) || null
    }

    return {
      eventList,
      loading,
      error,
      dataCount,
      pageCount,
      fetchEventList,
      getEventDetail
    }
  },
  {
    persist: {
      key: 'event-list',
      storage: localStorage,
      paths: ['eventList', 'dataCount', 'pageCount'] // 只持久化需要的数据
    }
  }
)
