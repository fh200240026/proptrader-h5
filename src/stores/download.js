import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getDownloadLinkApi } from '@/server/api/get-download-link'

export const useDownloadStore = defineStore('download', () => {
  const loading = ref(false)
  const error = ref(null)
  const downloadLinks = ref({
    ios: '',
    android: '',
    windows: '',
    mac: ''
  })

  /**
   * 获取下载链接
   */
  const fetchDownloadLinks = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getDownloadLinkApi()
      downloadLinks.value = data
      return downloadLinks.value
    } catch (err) {
      console.error('Error fetching download links:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    downloadLinks,
    fetchDownloadLinks
  }
})
