import { ref, computed, onMounted } from 'vue'
import { useAccountPriceStore } from '@/stores/account-price'
import { useI18n } from 'vue-i18n'

export function useTradingData(challengeType) {
  const { t } = useI18n()
  const accountPriceStore = useAccountPriceStore()

  const loading = ref(false)
  const allData = ref(null)
  const error = ref(null)

  // 格式化余额显示
  const formatBalanceToDisplay = balance => {
    const num = parseInt(String(balance).toString().replace(/\D/g, ''))
    return num >= 1000 ? `${num / 1000}K` : num.toString()
  }

  // 格式化显示到余额值
  const formatDisplayToBalance = display => {
    const hasK = String(display).includes('K')
    const num = parseInt(String(display).replace('K', ''))
    return hasK ? num * 1000 : num
  }

  // 获取数据
  const fetchData = async () => {
    loading.value = true
    error.value = null

    try {
      const data = await accountPriceStore.refreshAccountPriceData({ challengeType })
      allData.value = JSON.parse(JSON.stringify(data))
      return data
    } catch (err) {
      console.error('Error fetching trading data:', err)
      error.value = err
      allData.value = { options: [], homeData: {} }
    } finally {
      loading.value = false
    }
  }

  // 计算表格头部
  const tableHeaders = computed(() => {
    const headerMapping = {
      0: [
        // Two-Step
        { title: 'Step 1', subtitle: 'Challenge' },
        { title: 'Step 2', subtitle: 'Evaluation' },
        { title: 'Step 3', subtitle: 'Funded' }
      ],
      1: [
        // One-Step
        { title: 'Step 1', subtitle: 'Evaluation' },
        { title: 'Step 2', subtitle: 'Funded Trader' }
      ],
      3: [
        // Instant
        { title: 'Funded Account', subtitle: 'Prop Trader' }
      ],
      4: [
        // Climber
        { title: 'Step 1', subtitle: 'Warm Up' },
        { title: 'Step 2', subtitle: 'Step Up' },
        { title: 'Step 3', subtitle: 'Funded' }
      ]
    }
    return headerMapping[challengeType] || []
  })

  // 转换API数据为表格数据格式
  const tableData = computed(() => {
    if (!allData.value?.homeData) return {}

    const result = {}

    // 遍历每个账户金额
    Object.keys(allData.value.homeData).forEach(balanceKey => {
      const balanceData = allData.value.homeData[balanceKey] || []
      const rows = []

      // 定义要提取的数据行（普通表格不包含 Refundable Fee）
      const dataFields = [
        { key: 'FEES', label: 'Fees' },
        { key: 'PROFIT_TARGET', label: 'Profit Target' },
        { key: 'MAX_DAILY_LOSS', label: 'Max Daily Loss' },
        { key: 'MAX_TOTAL_LOSS', label: 'Max Total Loss' },
        { key: 'MIN_TRADING_DAYS', label: 'Minimum Trading Days' },
        { key: 'TRADING_PERIOD', label: 'Total Period' }
      ]

      // 为每个数据字段创建行
      dataFields.forEach(field => {
        const values = []

        // 遍历每个步骤/阶段
        balanceData.forEach(stepData => {
          const item = stepData.items?.find(
            item => item.title === t(`ACCOUNT_PRICE.TITLES.${field.key}`)
          )

          if (item) {
            const value = {
              value: item.value || '-'
            }

            // 如果是费用且有原价，添加原价信息
            if (field.key === 'FEES' && item.originalPrice) {
              value.originalPrice = item.originalPrice
              value.isPrice = true
            }

            values.push(value)
          } else {
            values.push({ value: '-' })
          }
        })

        // 只有当有值时才添加该行
        if (values.length > 0) {
          rows.push({
            label: field.label,
            values: values
          })
        }
      })

      result[balanceKey] = rows
    })

    return result
  })

  // 账户金额选项
  const balanceOptions = computed(() => {
    if (!allData.value?.options) return []
    return allData.value.options.map(option => formatBalanceToDisplay(option.value))
  })

  onMounted(() => {
    fetchData()
  })

  return {
    loading,
    error,
    allData,
    tableHeaders,
    tableData,
    balanceOptions,
    fetchData,
    formatBalanceToDisplay,
    formatDisplayToBalance
  }
}
