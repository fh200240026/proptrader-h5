<template>
  <el-dialog
    v-model="show"
    :title="title"
    width="65%"
    :before-close="handleClose"
    append-to-body
    :class="dialogClass"
    :align-center="true"
  >
    <div class="dialog-content" v-el-loading="loading">
      <div class="detail-layout" v-if="stepAccountData">
        <!-- 结果图表区域 -->
        <div class="layout-row">
          <PCCurrentResultsChart :results="stepAccountData" />
        </div>

        <!-- 目标信息 -->
        <div class="layout-row">
          <PCObjectives
            :objectives="stepAccountData?.objectives"
            :step="phaseNumber"
            :challenge-type="stepAccountData?.challengeType"
            :readonly="true"
          />
        </div>

        <!-- 账户特性 -->
        <div class="layout-row">
          <PCAccountFeatures :account-features="stepAccountData?.accountFeatures" />
        </div>

        <!-- 支付条件 - 仅Instant挑战显示 -->
        <div class="layout-row">
          <PCPayoutConditions
            v-if="stepAccountData?.challengeType === 3"
            :payout-conditions="stepAccountData?.payoutConditions"
            :readonly="true"
          />
        </div>

        <!-- 每日交易汇总 -->
        <div class="layout-row">
          <PCDailySummary :summary="stepAccountData?.dailySummary" />
        </div>

        <!-- 交易记录 -->
        <div class="layout-row">
          <PCTradingJournal
            :trades="trades"
            :loading="tradesLoading"
            @sort-change="handleSortConfirm"
          />
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
/**
 * 阶段结果弹窗组件
 *
 * 用于显示Challenge Phase或Evaluation Phase的历史结果
 * 该组件展示已通过的阶段数据，因此不展示TraderChallenge、ConsistencyScore和Statistics等组件
 * 直接调用API获取数据，避免影响主页面的数据
 */
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { getTradeDetailApi } from '@/server/api/trade-detail'
import { ElMessage } from 'element-plus'

// 导入详情页组件 - 只导入需要的组件
import PCCurrentResultsChart from './PCCurrentResultsChart.vue'
import PCObjectives from './PCObjectives.vue'
import PCDailySummary from './PCDailySummary.vue'
import PCTradingJournal from './PCTradingJournal.vue'
import PCAccountFeatures from './PCAccountFeatures.vue'
import PCPayoutConditions from './PCPayoutConditions.vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  account: {
    type: Object,
    default: () => ({})
  },
  // 阶段编号：1=Challenge Phase, 2=Evaluation Phase
  phaseNumber: {
    type: Number,
    default: 1,
    validator: value => [1, 2].includes(value)
  }
})

const emit = defineEmits(['update:visible', 'close'])

const { t } = useI18n()
const show = ref(false)
const loading = ref(false)
const stepAccountData = ref(null)

// 交易记录相关
const trades = ref([])
const tradesLoading = ref(false)
const sortBy = ref('')
const pageSize = 10

// 计算属性：弹窗标题
const title = computed(() => {
  return props.phaseNumber === 1
    ? t('BUTTONS.CHALLENGE_PHASE_RESULT')
    : t('BUTTONS.EVALUATION_PHASE_RESULT')
})

// 计算属性：弹窗CSS类名
const dialogClass = computed(() => {
  return props.phaseNumber === 1
    ? 'challenge-phase-result-dialog'
    : 'evaluation-phase-result-dialog'
})

// 获取指定步骤的详细数据
const fetchStepData = async () => {
  // 根据阶段编号获取对应的登录ID
  const loginKey = props.phaseNumber === 1 ? 'step1Login' : 'step2Login'
  const login = props.account?.[loginKey]

  if (!login) {
    console.warn(`No ${loginKey} found in account data`)
    // 如果没有对应的login，使用传入的account数据作为fallback
    stepAccountData.value = {
      ...props.account,
      step: props.phaseNumber,
      currentLogin: props.account?.currentLogin || '',
      objectives:
        props.account?.[`step${props.phaseNumber}Objectives`] || props.account?.objectives,
      dailySummary:
        props.account?.[`step${props.phaseNumber}DailySummary`] || props.account?.dailySummary
    }
    return
  }

  try {
    loading.value = true
    // 直接调用API获取详细数据，不通过store
    const response = await getTradeDetailApi(login)
    stepAccountData.value = {
      ...response.data,
      step: props.phaseNumber,
      currentLogin: login
    }

    // 获取详细数据后，加载交易记录
    await fetchTrades(login)
  } catch (error) {
    console.error(`Failed to fetch phase ${props.phaseNumber} detail:`, error)
    ElMessage.error(error.message || t('ERRORS.ACCOUNT.FETCH_FAILED'))
    // 如果API调用失败，使用fallback数据
    stepAccountData.value = {
      ...props.account,
      step: props.phaseNumber,
      currentLogin: login,
      objectives:
        props.account?.[`step${props.phaseNumber}Objectives`] || props.account?.objectives,
      dailySummary:
        props.account?.[`step${props.phaseNumber}DailySummary`] || props.account?.dailySummary
    }
  } finally {
    loading.value = false
  }
}

// 获取交易记录数据
const fetchTrades = async login => {
  if (!login) return

  try {
    tradesLoading.value = true
    // 导入需要的API
    const { useTradingJournalStore } = await import('@/stores/trading-journal')
    const tradingJournalStore = useTradingJournalStore()

    const response = await tradingJournalStore.fetchTradingJournal(login, {
      page: 1,
      limit: pageSize,
      sort: sortBy.value
    })

    if (response?.data?.trades) {
      trades.value = response.data.trades
    } else {
      trades.value = []
    }
  } catch (error) {
    console.error('Failed to load trades:', error)
    trades.value = []
    ElMessage.error(t('ERRORS.TRADES.FETCH_FAILED'))
  } finally {
    tradesLoading.value = false
  }
}

// 处理排序确认
const handleSortConfirm = async option => {
  if (!stepAccountData.value?.currentLogin || option.value === sortBy.value) return

  sortBy.value = option.value
  tradesLoading.value = true

  try {
    // 导入需要的API
    const { useTradingJournalStore } = await import('@/stores/trading-journal')
    const tradingJournalStore = useTradingJournalStore()

    const response = await tradingJournalStore.fetchTradingJournal(
      stepAccountData.value.currentLogin,
      {
        page: 1,
        limit: pageSize,
        sort: sortBy.value
      }
    )

    if (response?.data?.trades) {
      trades.value = response.data.trades
    } else {
      trades.value = []
    }
  } catch (error) {
    console.error('Failed to sort trades:', error)
    ElMessage.error(t('ERRORS.TRADES.SORT_FAILED'))
  } finally {
    tradesLoading.value = false
  }
}

// 监听visible属性变化
watch(
  () => props.visible,
  async newVal => {
    show.value = newVal
    if (newVal && props.account) {
      // 弹窗打开时获取数据
      trades.value = [] // 重置交易记录
      sortBy.value = '' // 重置排序
      await fetchStepData()
    }
  }
)

// 监听phaseNumber变化
watch(
  () => props.phaseNumber,
  async (newVal, oldVal) => {
    if (newVal !== oldVal && show.value && props.account) {
      // 阶段变化且弹窗打开时重新获取数据
      trades.value = [] // 重置交易记录
      sortBy.value = '' // 重置排序
      await fetchStepData()
    }
  }
)

// 监听show变化，同步回父组件
watch(show, newVal => {
  if (newVal !== props.visible) {
    emit('update:visible', newVal)
  }
  // 关闭弹窗时清空数据
  if (!newVal) {
    stepAccountData.value = null
    trades.value = []
  }
})

// 关闭对话框
const handleClose = () => {
  show.value = false
  emit('close')
}
</script>

<style lang="scss" scoped>
.dialog-content {
  .detail-layout {
    display: flex;
    flex-direction: column;
    gap: 24px;

    .layout-row {
      width: 100%;

      &.cols-2 {
        display: flex;
        gap: 24px;
        align-items: stretch;

        .layout-col {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-width: 0;

          .card-title {
            margin-bottom: 8px;
            color: #303133;
            font-size: 18px;
            font-weight: 600;
          }
        }
      }
    }

    @media (width <= 1024px) {
      .layout-row.cols-2 {
        flex-direction: column;
      }
    }
  }
}
</style>

<style lang="scss">
.challenge-phase-result-dialog,
.evaluation-phase-result-dialog {
  .el-dialog__header {
    border-bottom: 1px solid #e9ecef;

    .el-dialog__title {
      color: #2c3e50;
      font-size: 18px;
      font-weight: 600;
    }
  }

  .el-dialog__body {
    padding: 20px;
    max-height: 80vh;
    overflow-y: auto;
  }
}
</style>
