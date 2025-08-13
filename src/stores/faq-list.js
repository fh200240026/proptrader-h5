import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getFaqListApi, getFaqCountApi } from '@/server/api/faq-list'

export const useFaqListStore = defineStore(
  'faqList',
  () => {
    const faqListData = ref({
      pageCount: 0,
      dataCount: 0,
      data: []
    })
    const faqCountData = ref({
      unReadCount: 0,
      unTicketCount: 0
    })
    const loading = ref(false)
    const countLoading = ref(false)
    const error = ref(null)
    const currentQuestion = ref(null) // 当前查看的问题详情

    // 防重复请求的 Promise 缓存
    let fetchPromise = null

    const fetchFaqList = async params => {
      // 如果已经在请求中，返回同一个 Promise
      if (fetchPromise) {
        return fetchPromise
      }

      // 如果已经有数据且参数未变化，直接返回
      if (faqListData.value?.data?.length > 0 && !params?.question) {
        return faqListData.value
      }

      fetchPromise = (async () => {
        try {
          loading.value = true
          error.value = null
          const { data } = await getFaqListApi(params)
          faqListData.value = data
          return faqListData.value
        } catch (err) {
          console.error('Error fetching FAQ list:', err)
          error.value = err
          throw err
        } finally {
          loading.value = false
          fetchPromise = null // 请求完成后清除缓存
        }
      })()

      return fetchPromise
    }

    const fetchFaqCountList = async () => {
      try {
        countLoading.value = true
        error.value = null
        const { data } = await getFaqCountApi()
        faqCountData.value = data
        return faqCountData.value
      } catch (err) {
        console.error('Error fetching FAQ list:', err)
        error.value = err
        throw err
      } finally {
        countLoading.value = false
      }
    }

    // 保存当前查看的问题详情
    const saveCurrentQuestion = (section, item) => {
      currentQuestion.value = {
        ...item,
        faqType: section.faqType
      }
    }

    return {
      faqListData,
      faqCountData,
      countLoading,
      loading,
      error,
      currentQuestion,
      fetchFaqList,
      fetchFaqCountList,
      saveCurrentQuestion
    }
  },
  {
    persist: {
      key: 'current-faq-question',
      storage: localStorage,
      paths: ['currentQuestion'] // 只持久化当前问题
    }
  }
)
