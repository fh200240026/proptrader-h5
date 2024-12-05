import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getFaqListApi } from '@/server/api/faq-list'

export const useFaqListStore = defineStore(
  'faqList',
  () => {
    const faqListData = ref({
      pageCount: 0,
      dataCount: 0,
      data: []
    })
    const loading = ref(false)
    const error = ref(null)
    const currentQuestion = ref(null) // 当前查看的问题详情

    const fetchFaqList = async params => {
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
      loading,
      error,
      currentQuestion,
      fetchFaqList,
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
