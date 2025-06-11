import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getAccountListV2Api } from '@/server/api/account-list-v2'

export const useAccountListV2Store = defineStore(
  'accountListV2',
  () => {
    // 状态
    const accountListV2Data = ref([])
    const loading = ref(false)
    const error = ref(null)

    // 当前操作的账户 - 用于弹窗等操作
    const currentAccount = ref(null)

    // 计算属性：过滤后的账户列表
    const filteredAccounts = ref([])

    // 获取账户列表数据
    const fetchAccountListV2 = async taskState => {
      try {
        loading.value = true
        error.value = null
        const { data } = await getAccountListV2Api(taskState)
        accountListV2Data.value = data
        filteredAccounts.value = data // 默认不过滤
        return data
      } catch (err) {
        console.error('Error fetching account list v2:', err)
        error.value = err
        throw err
      } finally {
        loading.value = false
      }
    }

    // 强制刷新账户列表数据
    const refreshAccountListV2 = async taskState => {
      return fetchAccountListV2(taskState)
    }

    // 设置当前操作的账户
    const setCurrentAccount = account => {
      currentAccount.value = account
    }

    // 清除当前账户
    const clearCurrentAccount = () => {
      currentAccount.value = null
    }

    return {
      accountListV2Data,
      filteredAccounts,
      loading,
      error,
      currentAccount,
      fetchAccountListV2,
      refreshAccountListV2,
      setCurrentAccount,
      clearCurrentAccount
    }
  },
  {
    persist: {
      key: 'accountListV2Store',
      paths: ['currentAccount'], // 只持久化 currentAccount
      storage: localStorage
    }
  }
)
