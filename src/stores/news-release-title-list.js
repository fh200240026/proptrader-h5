import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getNewsReleaseTitleListApi } from '@/server/api/get-news-release-title-list'

export const useNewsReleaseTitleListStore = defineStore(
  'newsReleaseTitleList',
  () => {
    // 状态
    const newsReleaseTitleList = ref([])
    const loading = ref(false)
    const error = ref(null)

    // 防重复请求的 Promise 缓存
    let fetchPromise = null

    // 获取新闻标题列表数据
    const fetchNewsReleaseTitleList = async params => {
      // 如果已经在请求中，返回同一个 Promise
      if (fetchPromise) {
        return fetchPromise
      }

      // 如果已经有数据，直接返回
      if (newsReleaseTitleList.value?.length > 0) {
        return { data: newsReleaseTitleList.value }
      }

      fetchPromise = (async () => {
        try {
          loading.value = true
          error.value = null
          const response = await getNewsReleaseTitleListApi(params)
          newsReleaseTitleList.value = response.data
          return response
        } catch (err) {
          console.error('Error fetching news release title list:', err)
          error.value = err
          throw err
        } finally {
          loading.value = false
          fetchPromise = null // 请求完成后清除缓存
        }
      })()

      return fetchPromise
    }

    // 获取单个新闻详情
    const getNewsDetail = id => {
      return newsReleaseTitleList.value.find(item => item.newsReleaseId === id) || null
    }

    return {
      newsReleaseTitleList,
      loading,
      error,
      fetchNewsReleaseTitleList,
      getNewsDetail
    }
  },
  {
    persist: {
      key: 'news-release-title-list',
      storage: localStorage,
      paths: ['newsReleaseTitleList'] // 只持久化需要的数据
    }
  }
)
