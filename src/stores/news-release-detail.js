import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getNewsReleaseDetailApi } from '@/server/api/get-news-release-detail'

export const useNewsReleaseDetailStore = defineStore(
  'newsReleaseDetail',
  () => {
    // 状态
    const newsDetail = ref({})
    const loading = ref(false)
    const error = ref(null)

    // 获取新闻详情数据
    const fetchNewsReleaseDetail = async params => {
      try {
        loading.value = true
        error.value = null
        const response = await getNewsReleaseDetailApi(params)
        newsDetail.value = response.data
        return response
      } catch (err) {
        console.error('Error fetching news release detail:', err)
        error.value = err
        throw err
      } finally {
        loading.value = false
      }
    }

    // 清除新闻详情数据
    const clearNewsDetail = () => {
      newsDetail.value = {}
      error.value = null
    }

    return {
      newsDetail,
      loading,
      error,
      fetchNewsReleaseDetail,
      clearNewsDetail
    }
  },
  {
    persist: {
      key: 'news-release-detail',
      storage: sessionStorage, // 使用sessionStorage，页面刷新后保持，但关闭标签页后清除
      paths: ['newsDetail'] // 只持久化新闻详情数据
    }
  }
)
