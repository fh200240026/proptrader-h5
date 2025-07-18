<template>
  <div class="account-detail">
    <sub-page-layout
      :title="t('ACCOUNT_DETAIL.TITLE')"
      :background="'#0e1117'"
      :navBar-bg-color="'#0e1117'"
    >
      <div class="content-container" v-loading="detailLoading" ref="containerRef">
        <!-- Current Results Chart 信息卡片 -->
        <current-results-chart :results="tradeDetail" />

        <!-- Trader Challenge 信息卡片 -->
        <trader-challenge v-if="!isStepDone" :account="tradeDetail" />

        <!-- Current Results 信息卡片 -->
        <current-results v-if="!isStepDone" :results="tradeDetail" />

        <!-- Consistency Score 信息卡片 -->
        <consistency-score v-if="!isStepDone" :score="tradeDetail?.consistencyScore" />

        <!-- Objectives 信息卡片 -->
        <objectives
          :objectives="tradeDetail?.objectives"
          :step="tradeDetail?.step"
          :challenge-type="tradeDetail?.challengeType"
          :account-balance="tradeDetail?.accountSize"
          @data-refreshed="fetchTradeDetail"
        />

        <!-- Account Features 信息卡片 -->
        <account-features :account-features="tradeDetail?.accountFeatures" />

        <!-- Payout Conditions 信息卡片 - 即时挑战时显示 -->
        <payout-conditions
          v-if="tradeDetail?.challengeType === 3"
          :payout-conditions="tradeDetail?.payoutConditions"
          @data-refreshed="fetchTradeDetail"
        />

        <!-- Statistics 信息卡片 -->
        <statistics v-if="!isStepDone" :statistics="tradeDetail?.statistics" />

        <!-- Daily Summary 信息卡片 -->
        <daily-summary :summary="tradeDetail?.dailySummary" />

        <!-- Trading Journal 信息卡片 -->
        <trading-journal
          :trades="trades"
          :has-more="hasMoreTrades"
          :loading="tradesLoading"
          @sort-change="handleSortConfirm"
          @search="handleSearch"
        />

        <!-- 底部加载状态 -->
        <load-more
          v-if="trades.length > 0"
          :loading="loadingMore"
          :has-more="hasMoreTrades"
          :on-load="loadMoreTrades"
        />
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, onUnmounted, nextTick, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import CurrentResultsChart from './components/CurrentResultsChart.vue'
import TraderChallenge from './components/TraderChallenge.vue'
import CurrentResults from './components/CurrentResults.vue'
import ConsistencyScore from './components/ConsistencyScore.vue'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { useTradeDetailStore } from '@/stores/trade-detail'
import { useTradingJournalStore } from '@/stores/trading-journal'
import { showToast } from 'vant'
import Objectives from './components/Objectives.vue'
import Statistics from './components/Statistics.vue'
import DailySummary from './components/DailySummary.vue'
import TradingJournal from './components/TradingJournal.vue'
import LoadMore from '@/components/common/LoadMore.vue'
import PayoutConditions from './components/PayoutConditions.vue'
import AccountFeatures from './components/AccountFeatures.vue'

const { t } = useI18n()

const router = useRouter()
const route = useRoute()
const tradeDetailStore = useTradeDetailStore()
const tradingJournalStore = useTradingJournalStore()

// 从 store 中获取数据和加载状态
const detailLoading = ref(false)
const tradesLoading = ref(false)
const loadingMore = ref(false)
const tradeDetail = computed(() => tradeDetailStore.tradeDetailData)

// 交易记录相关
const trades = ref([])
const hasMoreTrades = ref(true)
const currentPage = ref(1)
const pageSize = 3
const sortBy = ref('')
const searchText = ref('')
const containerRef = ref(null)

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
    await initTrades()
  } catch (error) {
    console.error('Failed to fetch trade detail:', error)
    showToast(error.message || t('ERRORS.ACCOUNT.FETCH_FAILED'))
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
    currentPage.value = 1
    const response = await tradingJournalStore.fetchTradingJournal(route.params.id, {
      page: currentPage.value,
      limit: pageSize,
      sort: sortBy.value,
      type: searchText.value
    })

    if (response?.data?.trades) {
      trades.value = response.data.trades
      hasMoreTrades.value = response.data.trades.length >= pageSize
    } else {
      trades.value = []
      hasMoreTrades.value = false
    }
  } catch (error) {
    console.error('Failed to load trades:', error)
    trades.value = []
    hasMoreTrades.value = false
    showToast(t('ERRORS.TRADES.FETCH_FAILED'))
  } finally {
    tradesLoading.value = false
  }
}

// 修改 loadMoreTrades 函数
const loadMoreTrades = async () => {
  if (loadingMore.value || !hasMoreTrades.value) return

  try {
    loadingMore.value = true
    const nextPage = currentPage.value + 1
    const response = await tradingJournalStore.fetchTradingJournal(route.params.id, {
      page: nextPage,
      limit: pageSize,
      sort: sortBy.value,
      search: searchText.value
    })

    if (response?.data?.trades && response.data.trades.length > 0) {
      trades.value = [...trades.value, ...response.data.trades]
      currentPage.value = nextPage
      hasMoreTrades.value = response.data.trades.length >= pageSize
    } else {
      hasMoreTrades.value = false
    }
  } catch (error) {
    console.error('Failed to load more trades:', error)
    showToast(t('ERRORS.TRADES.LOAD_MORE_FAILED'))
    hasMoreTrades.value = false
  } finally {
    loadingMore.value = false
  }
}

// 处理排序确认
const handleSortConfirm = async option => {
  if (option.value === sortBy.value) return
  sortBy.value = option.value
  // 重置页码并重新加载数据
  currentPage.value = 1
  trades.value = []
  hasMoreTrades.value = true
  await initTrades()
}

const handleSearch = async searchValue => {
  if (searchValue === searchText.value) return
  searchText.value = searchValue
  // 重置页码并重新加载数据
  currentPage.value = 1
  trades.value = []
  hasMoreTrades.value = true
  await initTrades()
}

onMounted(async () => {
  await fetchTradeDetail()
})
</script>

<style lang="scss" scoped>
.account-detail {
  height: 100%;

  .content-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    gap: 20px;
    overflow-y: auto;
    background: $bg-dark-1;

    // 自定义滚动条样式
    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background: rgb(255 255 255 / 20%);
      border-radius: 2px;
    }
  }
}

.sub-page-layout {
  // background: linear-gradient(180deg, #003640 37%, #074854 100%) !important;
  background: $bg-dark-1;
}
</style>
