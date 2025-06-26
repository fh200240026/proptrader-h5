import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getPayoutAmountListApi } from '@/server/api/get-payout-amount-list'
import { i18n } from '@/plugins/i18n'

export const usePayoutAmountListStore = defineStore(
  'payoutAmountList',
  () => {
    // 状态
    const payoutAmountListData = ref([])
    const loading = ref(false)
    const error = ref(null)

    // 获取提现成功列表数据
    const fetchPayoutAmountList = async () => {
      try {
        loading.value = true
        error.value = null
        const { data } = await getPayoutAmountListApi()
        payoutAmountListData.value = data
        return data
      } catch (err) {
        console.error('Error fetching payout amount list:', err)
        error.value = err
        throw err
      } finally {
        loading.value = false
      }
    }

    // 强制刷新提现成功列表数据
    const refreshPayoutAmountList = async () => {
      return fetchPayoutAmountList()
    }

    // 格式化提现成功消息
    const formatPayoutMessages = () => {
      return payoutAmountListData.value.map(item =>
        i18n.global.t('NOTICE_BAR.SUCCESS_WITHDRAW', {
          userName: item.userName,
          payoutAmount: item.payoutAmount.toFixed(2)
        })
      )
    }

    return {
      payoutAmountListData,
      loading,
      error,
      fetchPayoutAmountList,
      refreshPayoutAmountList,
      formatPayoutMessages
    }
  },
  {
    persist: {
      key: 'payoutAmountListStore',
      paths: ['payoutAmountListData'], // 持久化数据
      storage: localStorage
    }
  }
)
