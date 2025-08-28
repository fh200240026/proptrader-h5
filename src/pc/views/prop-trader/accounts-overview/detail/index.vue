<template>
  <div class="pc-account-detail">
    <!-- 按钮工具栏 -->
    <div class="action-toolbar" v-if="tradeDetail">
      <div class="toolbar-left">
        <el-button type="primary" text @click="goBack" :icon="ArrowLeft" class="back-button">
          {{ t('BUTTONS.BACK') }}
        </el-button>
      </div>
      <div class="toolbar-right">
        <!-- Credentials 按钮 - 始终显示 -->
        <el-button
          :loading="credentialsLoading"
          :disabled="credentialsLoading"
          @click="handleCredentials"
        >
          {{ t('BUTTONS.CREDENTIALS') }}
        </el-button>

        <!-- Refresh 按钮 - 始终显示 -->
        <el-button :icon="Refresh" :loading="refreshing" @click="handleRefresh">
          {{ t('BUTTONS.REFRESH') }}
        </el-button>

        <!-- Challenge Phase Certificate - 根据条件显示 -->
        <el-button v-if="shouldShowChallengePhaseButtons" @click="handleChallengePhaseCertificate">
          {{ t('BUTTONS.CHALLENGE_PHASE_CERTIFICATE') }}
        </el-button>

        <!-- Challenge Phase Result - 根据条件显示 -->
        <el-button v-if="shouldShowChallengePhaseButtons" @click="handleChallengePhaseResult">
          {{ t('BUTTONS.CHALLENGE_PHASE_RESULT') }}
        </el-button>

        <!-- Evaluation Phase Certificate - 仅两步挑战第三步显示 -->
        <el-button
          v-if="shouldShowEvaluationPhaseButtons"
          @click="handleEvaluationPhaseCertificate"
        >
          {{ t('BUTTONS.EVALUATION_PHASE_CERTIFICATE') }}
        </el-button>

        <!-- Evaluation Phase Result - 仅两步挑战第三步显示 -->
        <el-button v-if="shouldShowEvaluationPhaseButtons" @click="handleEvaluationPhaseResult">
          {{ t('BUTTONS.EVALUATION_PHASE_RESULT') }}
        </el-button>

        <!-- Reset 按钮 - 根据条件显示 -->
        <el-button v-if="shouldShowResetButton" @click="handleReset">
          {{ t('BUTTONS.RESET') }}
        </el-button>
      </div>
    </div>

    <div
      class="detail-content"
      v-el-loading="{ show: detailLoading, background: 'rgba(0, 0, 0, 0.7)' }"
    >
      <div class="content-scroll-wrapper">
        <div class="layout-row cols-2">
          <div class="layout-col" style="flex: 2">
            <PCCurrentResultsChart
              :results="tradeDetail"
              :challenge-type="tradeDetail?.challengeType"
            />
          </div>
          <div class="layout-col" style="flex: 1">
            <PCTraderChallenge
              v-if="!isStepDone"
              :account="tradeDetail"
              @password-changed="handleChangePassword"
              @show-credentials="handleCredentials"
            />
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
            :account-balance="tradeDetail?.accountSize"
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

    <!-- 登录凭证弹窗 -->
    <PCLoginCredentialsDialog
      v-model:visible="showCredentialsDialog"
      :login="getLoginForCredentials"
      :account="currentAccount || tradeDetail"
      @change-password="handleChangePassword"
    />

    <!-- 证书弹窗 -->
    <PCCertificateDialog
      v-model:visible="showCertificateDialog"
      :account="currentAccount"
      :stepNumber="currentCertificateStep"
      @close="showCertificateDialog = false"
    />

    <!-- 阶段结果弹窗 (通用组件) -->
    <PhaseResultDialog
      v-model:visible="showPhaseResultDialog"
      :account="currentAccount || tradeDetail"
      :phaseNumber="currentPhaseNumber"
      @close="showPhaseResultDialog = false"
    />

    <!-- Reset 弹窗 -->
    <PCResetDialog
      v-model:visible="showResetDialog"
      :account="currentAccount"
      :loading="resetLoading"
      @confirm="handleResetConfirm"
      @cancel="handleResetCancel"
    />

    <!-- Fortex视频弹窗 -->
    <PCVideoDialog
      v-model:visible="showFortexVideoDialog"
      :video-url="fortexVideoUrl"
      :show-understood-button="true"
      @understood="handleFortexVideoUnderstood"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Refresh } from '@element-plus/icons-vue'
// import PageHeader from '@/pc/components/PageHeader.vue'
import { useTradeDetailStore } from '@/stores/trade-detail'
import { useTradingJournalStore } from '@/stores/trading-journal'
import { useAccountListV2Store } from '@/stores/account-list-v2'
import { refreshFtmoAccountApi } from '@/server/api/refresh-ftmo'
import { resetAccountApi } from '@/server/api/reset-account'
import { usePayOrderStore } from '@/stores/pay-order'
import { ACCOUNT_TASK_STATE } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import { storeToRefs } from 'pinia'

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

// 导入弹窗组件
import PCLoginCredentialsDialog from '../components/PCLoginCredentialsDialog.vue'
import PCCertificateDialog from './components/PCCertificateDialog.vue'
import PhaseResultDialog from './components/PCPhaseResultDialog.vue'
import PCResetDialog from './components/PCResetDialog.vue'
import PCVideoDialog from '../components/PCVideoDialog.vue'
import { getPasswordApi } from '@/server/api/get-password'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const tradeDetailStore = useTradeDetailStore()
const tradingJournalStore = useTradingJournalStore()
const accountListV2Store = useAccountListV2Store()
const payOrderStore = usePayOrderStore()

// 从 store 中获取数据和加载状态
const detailLoading = ref(false)
const tradesLoading = ref(false)
const refreshing = ref(false)
const tradeDetail = computed(() => tradeDetailStore.tradeDetailData)

// 从accountListV2Store获取currentAccount
const { currentAccount } = storeToRefs(accountListV2Store)

// 弹窗状态
const showCredentialsDialog = ref(false)
const showCertificateDialog = ref(false)
const currentCertificateStep = ref(1)
const showPhaseResultDialog = ref(false)
const currentPhaseNumber = ref(1)

// 复活相关状态
const showResetDialog = ref(false)
const resetLoading = ref(false)

// Fortex视频弹窗相关状态
const showFortexVideoDialog = ref(false)
const fortexVideoUrl = ref('')
const credentialsLoading = ref(false)

// 处理Fortex视频弹窗理解
const handleFortexVideoUnderstood = () => {
  showFortexVideoDialog.value = false
  // 显示凭证弹窗
  showCredentialsDialog.value = true
}

// 显示Fortex视频弹窗
const showFortexVideo = url => {
  fortexVideoUrl.value = url
  showFortexVideoDialog.value = true
}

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

// 计算当前登录账号
const currentLogin = computed(() => {
  if (!tradeDetail.value) return ''
  return route.params.id
})

// 辅助函数：根据挑战类型和当前步骤确定应该使用的目标步骤
const getTargetStep = account => {
  if (!account) return 1

  let targetStep = account.step || 1

  // Instant挑战时，直接使用第3步
  if (account.challengeType === 3) {
    targetStep = 3
  }
  // 一步挑战的情况，如果当前步骤是2，应该使用第3步(Final)
  else if (account.challengeType === 1 && account.step === 2) {
    targetStep = 3
  }

  return targetStep
}

// 根据步骤获取登录凭证
const getLoginForTab = (account, step) => {
  if (!account) return ''

  if (step === 1) {
    return account.step1Login
  } else if (step === 2) {
    return account.step2Login
  } else if (step === 3) {
    return account.step3Login
  }

  return account.step1Login // 默认返回第一步登录
}

// 获取当前步骤的登录凭证
const getLoginForCredentials = computed(() => {
  if (!currentAccount.value) return ''

  // 使用辅助函数获取目标步骤
  const targetStep = getTargetStep(currentAccount.value)
  return getLoginForTab(currentAccount.value, targetStep)
})

// 计算是否显示Challenge Phase相关按钮
const shouldShowChallengePhaseButtons = computed(() => {
  if (!tradeDetail.value) return false

  const { challengeType, step } = tradeDetail.value

  // 两步挑战：第二步或第三步时显示
  if (challengeType !== 1 && challengeType !== 3) {
    return step >= 2
  }

  // 一步挑战：第三步时显示
  if (challengeType === 1) {
    return step >= 3
  }

  return false
})

// 计算是否显示Evaluation Phase相关按钮
const shouldShowEvaluationPhaseButtons = computed(() => {
  if (!tradeDetail.value) return false

  const { challengeType, step } = tradeDetail.value

  // 只有两步挑战的第三步才显示Evaluation Phase按钮
  return challengeType !== 1 && challengeType !== 3 && step >= 3
})

// 计算是否显示Reset按钮
const shouldShowResetButton = computed(() => {
  if (!currentAccount.value) return false

  const { isCanReset, taskState } = currentAccount.value

  // 显示条件：可以复活 且 任务状态为失败（与移动端保持一致）
  return isCanReset === 1 && taskState === ACCOUNT_TASK_STATE.FAILED
})

// 按钮事件处理函数
const handleCredentials = async () => {
  if (credentialsLoading.value) return // 防止重复点击

  try {
    credentialsLoading.value = true

    // 先获取平台信息检查是否为Fortex
    const login = getLoginForCredentials.value
    if (login) {
      const response = await getPasswordApi(login)
      // 如果是Fortex平台（tradePlatform=1），先弹视频
      if (response?.data?.tradePlatform === 1) {
        showFortexVideo('https://v-prop.s3.us-east-1.amazonaws.com/20250707-173117.mp4')
      } else {
        // 其他平台直接显示凭证弹窗
        showCredentialsDialog.value = true
      }
    } else {
      // 没有登录信息，直接显示凭证弹窗
      showCredentialsDialog.value = true
    }
  } catch (error) {
    console.error('Failed to check platform type:', error)
    // 出错时直接显示凭证弹窗
    showCredentialsDialog.value = true
  } finally {
    credentialsLoading.value = false
  }
}

const handleChallengePhaseCertificate = () => {
  currentCertificateStep.value = 1
  showCertificateDialog.value = true
}

const handleEvaluationPhaseCertificate = () => {
  currentCertificateStep.value = 2
  showCertificateDialog.value = true
}

const handleChallengePhaseResult = () => {
  currentPhaseNumber.value = 1
  showPhaseResultDialog.value = true
}

const handleEvaluationPhaseResult = () => {
  currentPhaseNumber.value = 2
  showPhaseResultDialog.value = true
}

// 获取交易详情数据
const fetchTradeDetail = async () => {
  try {
    detailLoading.value = true
    const login = route.params.id
    if (!login) {
      throw new Error('Account ID is required')
    }
    await tradeDetailStore.fetchTradeDetail(login)

    // 获取完整的账户列表信息以确保有所有步骤的登录信息
    try {
      const accountList = await accountListV2Store.fetchAccountListV2()
      // 根据当前login找到对应的完整账户信息
      const currentAccountData = accountList.find(
        account =>
          account.step1Login === login ||
          account.step2Login === login ||
          account.step3Login === login
      )
      if (currentAccountData) {
        accountListV2Store.setCurrentAccount(currentAccountData)
      }
    } catch (error) {
      console.warn('Failed to fetch account list for currentAccount:', error)
    }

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

// 处理密码更改
const handleChangePassword = type => {
  // 密码更改成功后重新获取账户详情
  ElMessage.success(t('DIALOGS.PASSWORD_UPDATED'))

  // 重新获取账户详情以获得最新的密码信息
  fetchTradeDetail()
}

// 处理Reset按钮点击
const handleReset = () => {
  showResetDialog.value = true
}

// 处理Reset确认
const handleResetConfirm = async () => {
  if (resetLoading.value || !currentAccount.value) return

  try {
    resetLoading.value = true

    const response = await resetAccountApi({
      ftmoChallengeOrderId: currentAccount.value.ftmoChallengeOrderId
    })

    // 成功后关闭弹窗
    showResetDialog.value = false

    // 设置订单数据到payOrder store
    const orderData = {
      id: response.data?.ftmoChallengeOrderId,
      proformaNo: response.data?.proformaNo,
      balance: response.data?.balance,
      price: response.data?.price,
      accountType: response.data?.accountTypeStr,
      platform: 'MT5',
      tradingAccountCurrency: 'USD'
    }
    payOrderStore.setOrderData(orderData)

    // 跳转到支付页面，标记为复活订单
    router.push({
      name: ROUTES.PC.PAY_ORDER,
      query: {
        from: 'reset',
        isReset: '1'
      }
    })
  } catch (error) {
    ElMessage.error(error.message || t('ERRORS.RESET.FAILED'))
  } finally {
    resetLoading.value = false
  }
}

// 处理Reset取消
const handleResetCancel = () => {
  showResetDialog.value = false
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
  padding: 0 40px 40px;

  .back-button {
    :deep(.el-icon) {
      font-size: 18px;
    }

    font-weight: 600;
  }

  .action-toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    padding: 20px 0;
    border-bottom: 1px solid $bg-dark-14;
    margin-bottom: 20px;
    gap: 10px;

    .toolbar-left,
    .toolbar-right {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    // 右侧按钮组间距调整
    .toolbar-right {
      gap: 8px;
      margin-left: auto;

      .el-button + .el-button {
        margin-left: 0;
      }
    }

    // 小屏幕响应式处理
    @media (width <= 1024px) {
      .toolbar-left,
      .toolbar-right {
        justify-content: flex-start;
        width: 100%;
      }

      .toolbar-right {
        margin-top: 10px;
        margin-left: 0;
      }
    }
  }

  .detail-content {
    display: flex;
    flex: 1;
    gap: 24px;
    margin-top: 0;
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
  border: none;

  &::before {
    display: none;
  }

  .el-table__header th {
    height: 55px;
    font-weight: 600;
    border: none;
  }

  .el-table__body td {
    height: 58px;
    min-height: 58px;
    vertical-align: middle;
    border: none;
  }

  .el-table__body tr:last-child td {
    border-bottom: none;
  }
}
</style>
