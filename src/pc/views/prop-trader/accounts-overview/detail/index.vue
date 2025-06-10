<template>
  <div class="pc-account-detail">
    <!-- <page-header :title="t('ACCOUNT_DETAIL.TITLE')">
      <template #actions>
        <el-button @click="goBack" icon="ArrowLeft">
          {{ t('COMMON.BACK') }}
        </el-button>
        <el-button type="primary" :loading="refreshing" @click="handleRefresh">
          {{ t('ACCOUNT_DETAIL.OBJECTIVES.BUTTONS.REFRESH') }}
        </el-button>
      </template>
    </page-header> -->

    <div class="detail-content" v-el-loading="{ show: detailLoading }">
      <div class="content-scroll-wrapper">
        <div class="layout-row cols-2">
          <div class="layout-col" style="flex: 2">
            <div class="card-title">{{ t('ACCOUNT_DETAIL.CURRENT_RESULTS_CHART.TITLE') }}</div>
            <PCCurrentResultsChart :results="tradeDetail" />
          </div>
          <div class="layout-col" style="flex: 1">
            <div class="card-title">{{ tradeDetail?.typeStr }} {{ tradeDetail?.currentLogin }}</div>
            <PCTraderChallenge v-if="!isStepDone" :account="tradeDetail" />
          </div>
        </div>

        <div class="layout-row">
          <PCConsistencyScore v-if="!isStepDone" :score="tradeDetail?.consistencyScore" />
        </div>

        <div class="layout-row">
          <PCObjectives
            :objectives="tradeDetail?.objectives"
            :step="tradeDetail?.step"
            :challenge-type="tradeDetail?.challengeType"
            @data-refreshed="fetchTradeDetail"
          />
        </div>

        <div class="layout-row">
          <PCAccountFeatures :account-features="tradeDetail?.accountFeatures" />
        </div>

        <div class="layout-row">
          <PCPayoutConditions
            v-if="tradeDetail?.challengeType === 3"
            :payout-conditions="tradeDetail?.payoutConditions"
            @data-refreshed="fetchTradeDetail"
          />
        </div>

        <div class="layout-row cols-2">
          <div class="layout-col">
            <PCStatistics v-if="!isStepDone" :statistics="tradeDetail?.statistics" />
          </div>
          <div class="layout-col">
            <PCDailySummary :summary="tradeDetail?.dailySummary" />
          </div>
        </div>

        <div class="layout-row">
          <PCTradingJournal
            :trades="trades"
            :loading="tradesLoading"
            @sort-change="handleSortConfirm"
            @filter-change="handleFilterChange"
            @page-change="handlePageChange"
          />
        </div>
      </div>
      <!--
        Unused components from previous layout:
        <PCCurrentResults v-if="!isStepDone" :results="tradeDetail" />
        -->
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'
// import PageHeader from '@/pc/components/PageHeader.vue'
import { useTradeDetailStore } from '@/stores/trade-detail'
import { useTradingJournalStore } from '@/stores/trading-journal'
import { refreshFtmoAccountApi } from '@/server/api/refresh-ftmo'

// 导入PC端组件
import PCCurrentResultsChart from './components/PCCurrentResultsChart.vue'
import PCTraderChallenge from './components/PCTraderChallenge.vue'
import PCConsistencyScore from './components/PCConsistencyScore.vue'
import PCObjectives from './components/PCObjectives.vue'
import PCStatistics from './components/PCStatistics.vue'
import PCDailySummary from './components/PCDailySummary.vue'
import PCTradingJournal from './components/PCTradingJournal.vue'
import PCAccountFeatures from './components/PCAccountFeatures.vue'
import PCPayoutConditions from './components/PCPayoutConditions.vue'
// The following components are not used in the new layout based on the screenshot
// import PCCurrentResults from './components/PCCurrentResults.vue'
// import PCPayoutConditions from './components/PCPayoutConditions.vue'
// import PCAccountFeatures from './components/PCAccountFeatures.vue'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const tradeDetailStore = useTradeDetailStore()
const tradingJournalStore = useTradingJournalStore()

// 从 store 中获取数据和加载状态
const detailLoading = ref(false)
const tradesLoading = ref(false)
const refreshing = ref(false)
const tradeDetail = computed(() => tradeDetailStore.tradeDetailData)

// 交易记录相关
const trades = ref([])
const currentPage = ref(1)
const pageSize = 10 // PC端显示更多数据
const sortBy = ref('')
const searchType = ref('')

// 计算是否显示步骤相关组件
const isStepDone = computed(() => {
  return route.query.isStepDone === 'true'
})

// 获取交易详情数据
const fetchTradeDetail = async () => {
  try {
    detailLoading.value = true
    const login = route.params.id
    if (!login) {
      throw new Error('Account ID is required')
    }
    await tradeDetailStore.fetchTradeDetail(login)
    // 重置分页和搜索条件
    currentPage.value = 1
    searchType.value = ''
    sortBy.value = ''
    await initTrades()
  } catch (error) {
    console.error('Failed to fetch trade detail:', error)
    ElMessage.error(error.message || t('ERRORS.ACCOUNT.FETCH_FAILED'))
  } finally {
    detailLoading.value = false
  }
}

// 监听路由参数变化
watch(
  () => route.params.id,
  (newId, oldId) => {
    if (newId && newId !== oldId) {
      fetchTradeDetail()
    }
  }
)

// 初始化加载交易记录
const initTrades = async () => {
  try {
    tradesLoading.value = true
    const response = await tradingJournalStore.fetchTradingJournal(route.params.id, {
      page: currentPage.value,
      limit: pageSize,
      sort: sortBy.value,
      type: searchType.value || undefined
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
  if (option.value === sortBy.value) return
  sortBy.value = option.value
  // 重置页码并重新加载数据
  currentPage.value = 1
  trades.value = []
  await initTrades()
}

// 处理筛选变更
const handleFilterChange = async params => {
  sortBy.value = params.sortBy
  searchType.value = params.search
  currentPage.value = params.page || 1
  trades.value = []
  await initTrades()
}

// 返回上一页
const goBack = () => {
  router.push({ path: '/prop-trader/accounts-overview' })
}

// 处理刷新
const handleRefresh = async () => {
  const login = route.params.id
  if (!login) {
    ElMessage.warning(t('ERRORS.ACCOUNT.REFRESH_MESSAGES.LOGIN_REQUIRED'))
    return
  }

  refreshing.value = true
  try {
    await refreshFtmoAccountApi({ login })
    ElMessage.success(t('ACCOUNT_DETAIL.OBJECTIVES.REFRESH_MESSAGES.REFRESH_SUCCESS'))
    await fetchTradeDetail()
  } catch (error) {
    ElMessage.error(error.message || t('ACCOUNT_DETAIL.OBJECTIVES.REFRESH_MESSAGES.REFRESH_FAILED'))
  } finally {
    refreshing.value = false
  }
}

// 处理分页变更
const handlePageChange = async params => {
  currentPage.value = params.page
  sortBy.value = params.sortBy
  searchType.value = params.search
  trades.value = []
  await initTrades()
}

onMounted(async () => {
  await fetchTradeDetail()
})
</script>

<style lang="scss" scoped>
.pc-account-detail {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #f5f5f5;
  padding: 0 40px 40px;

  .detail-content {
    display: flex;
    flex: 1;
    gap: 24px;
    margin-top: 20px;
    overflow: hidden;

    .content-scroll-wrapper {
      display: flex;
      flex-direction: column;
      gap: 24px;
      width: 100%;
      padding-right: 12px;
      overflow-y: auto;

      &::-webkit-scrollbar {
        width: 6px;
      }

      &::-webkit-scrollbar-thumb {
        background-color: rgb(255 255 255 / 20%);
        border-radius: 0;
      }

      &::-webkit-scrollbar-track {
        background-color: rgb(0 0 0 / 10%);
      }
    }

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
  }

  @media (width <= 1024px) {
    .detail-content .layout-row.cols-2 {
      flex-direction: column;
    }
  }
}

:deep(.el-table) {
  --el-table-header-bg-color: #fafafa;
  --el-table-border-color: #ebeef5;
  --el-table-bg-color: #fff;
  --el-table-tr-bg-color: #fff;
  --el-table-row-hover-bg-color: #fafafa;
  --el-table-stripe-row-bg-color: #fafafa;

  border: none;

  &::before {
    display: none;
  }

  .el-table__header th {
    height: 55px;
    color: #333;
    font-weight: 600;
    background-color: #fafafa;
    border: none;
  }

  .el-table__body td {
    height: 58px;
    color: #606266;
    border-color: #ebeef5;
    min-height: 58px;
    vertical-align: middle;
    border: none;
    border-bottom: 1px solid #f0f0f0;
  }

  .el-table__body tr:last-child td {
    border-bottom: none;
  }
}
</style>
