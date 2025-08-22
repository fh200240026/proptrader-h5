<template>
  <div class="pc-account-list-v2">
    <!-- 账户列表内容 -->
    <div
      v-el-loading="{
        show: accountListLoading,
        background: 'rgba(0, 0, 0, 0.7)'
      }"
    >
      <template v-if="!accountListLoading && filteredAccounts.length === 0">
        <!-- <el-empty description="No account data" /> -->
      </template>

      <template v-else-if="!accountListLoading">
        <div class="account-list-container">
          <el-card
            v-for="(account, index) in filteredAccounts"
            :key="account.step + account.step1Login + index"
            class="account-card"
            shadow="hover"
            :class="{
              normal: account.type === ACCOUNT_TYPE_METHOD.PROP_TRADER,
              free: account.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT,
              'pay-later': account.type === ACCOUNT_TYPE_METHOD.PAY_LATER_ACCOUNT
            }"
          >
            <!-- 登录信息行 -->
            <div class="login-row">
              <span class="login-label">{{ t('ACCOUNT_LIST.LABELS.LOGIN') }}</span>
              {{ getLoginForCredentials(account) }}
              <span
                class="payment-method pay-later-method"
                v-if="account.type === ACCOUNT_TYPE_METHOD.PAY_LATER_ACCOUNT"
              >
                {{ t('ACCOUNT_LIST.METHOD_TYPES.PAY_LATER') }}
              </span>
              <span
                class="payment-method free-method"
                v-else-if="account.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT"
                >{{ t('ACCOUNT_LIST.METHOD_TYPES.FREE') }}</span
              >
              <span class="payment-method normal-method" v-else>{{
                t('ACCOUNT_LIST.METHOD_TYPES.NORMAL')
              }}</span>
            </div>

            <!-- 信息行 -->
            <div class="info-row">
              <div class="info-item">
                <span class="info-label">{{ t('ACCOUNT_LIST.LABELS.BALANCE') }}</span>
                <span class="info-value">${{ account.balance }}</span>
              </div>

              <div class="info-item">
                <span class="info-label">{{ t('ACCOUNT_LIST.LABELS.RESULT') }}</span>
                <span
                  class="info-value"
                  :class="{
                    'text-ongoing': account.taskState === ACCOUNT_TASK_STATE.ONGOING,
                    'text-failed': account.taskState === ACCOUNT_TASK_STATE.FAILED,
                    'text-canceled': account.taskState === ACCOUNT_TASK_STATE.CANCELED,
                    'text-not-started': account.taskState === ACCOUNT_TASK_STATE.UNCHALLENGED
                  }"
                >
                  {{ getTaskStateText(account) }}
                </span>
              </div>

              <div class="info-item">
                <span class="info-label">{{ t('ACCOUNT_LIST.LABELS.CHALLENGE_TYPE') }}</span>
                <span class="info-value">
                  {{
                    Number(account.challengeType) === 1
                      ? t('HOME.ACCOUNTSIZE.ONE_STEP')
                      : Number(account.challengeType) === 3
                        ? t('HOME.ACCOUNTSIZE.INSTANT')
                        : t('HOME.ACCOUNTSIZE.TWO_STEP')
                  }}
                </span>
              </div>
            </div>

            <!-- 交易目标信息 -->
            <div class="divider"></div>

            <div class="info-row goals-row">
              <div class="info-item goal-item" v-if="account.step !== 3">
                <div class="goal-header">
                  <span class="info-label">{{ t('ACCOUNT_LIST.GOALS.PROFIT') }}</span>
                  <el-tooltip
                    placement="right-start"
                    :content="getProfitTargetInfo(account)"
                    effect="light"
                    :popper-style="tooltipStyle"
                  >
                    <el-icon class="info-icon"><InfoFilled /></el-icon>
                  </el-tooltip>
                </div>
                <span
                  class="info-value goal-value"
                  :class="{ 'na-value': getActiveStepTarget(account) === 'N/A' }"
                >
                  <template v-if="getActiveStepTarget(account) === 'N/A'">
                    {{ getActiveStepTarget(account) }}
                  </template>
                  <template v-else>$ {{ getActiveStepTarget(account) }}</template>
                </span>
              </div>

              <div class="info-item goal-item" v-if="account.step !== 3">
                <div class="goal-header">
                  <span class="info-label">{{ t('ACCOUNT_LIST.GOALS.MIN_TRADING_DAYS') }}</span>
                  <el-tooltip
                    placement="right-start"
                    :content="getMinTradingDaysInfo(account)"
                    effect="light"
                    :popper-style="tooltipStyle"
                  >
                    <el-icon class="info-icon"><InfoFilled /></el-icon>
                  </el-tooltip>
                </div>
                <span
                  class="info-value goal-value"
                  :class="{ 'na-value': getActiveStepMinTradeDays(account) === 'N/A' }"
                >
                  {{ getActiveStepMinTradeDays(account) }}
                </span>
              </div>

              <div class="info-item goal-item">
                <div class="goal-header">
                  <span class="info-label">{{ t('ACCOUNT_LIST.GOALS.MAX_DAILY_LOSS') }}</span>
                  <el-tooltip
                    placement="right-start"
                    :content="getMaxDailyLossInfo(account)"
                    effect="light"
                    :popper-style="tooltipStyle"
                  >
                    <el-icon class="info-icon"><InfoFilled /></el-icon>
                  </el-tooltip>
                </div>
                <span class="info-value goal-value"
                  >$ {{ getActiveStepMaxDailyLoss(account) }}</span
                >
              </div>

              <div class="info-item goal-item">
                <div class="goal-header">
                  <span class="info-label">{{ t('ACCOUNT_LIST.GOALS.MAX_LOSS') }}</span>
                  <el-tooltip
                    placement="right-start"
                    :content="getMaxTotalLossInfo(account)"
                    effect="light"
                    :popper-style="tooltipStyle"
                  >
                    <el-icon class="info-icon"><InfoFilled /></el-icon>
                  </el-tooltip>
                </div>
                <span class="info-value goal-value">$ {{ getActiveStepMaxLoss(account) }}</span>
              </div>
            </div>

            <!-- 按钮行 -->
            <div class="footer-row">
              <div class="action-buttons">
                <!-- <el-button
                  class="btn-login"
                  :loading="getCredentialsLoading(account)"
                  :disabled="getCredentialsLoading(account)"
                  @click="handleAction('credentials', account)"
                >
                  <el-icon size="16"><Key /></el-icon>
                  {{ t('ACCOUNT_LIST.BUTTONS.LOGIN_INFO') }}
                </el-button> -->

                <FlowButton
                  class="btn-login ani-btn"
                  :text="t('ACCOUNT_LIST.BUTTONS.LOGIN_INFO')"
                  :loading="getCredentialsLoading(account)"
                  :disabled="getCredentialsLoading(account)"
                  wrapperColor="#5062ca"
                  minWidth="100%"
                  minHeight="100%"
                  textSize="12px"
                  textRadius="4px"
                  @click="handleAction('credentials', account)"
                />
                <el-button
                  class="btn-detail"
                  :loading="actionLoading"
                  :disabled="actionLoading"
                  @click="handleAction('detail', account)"
                >
                  <el-icon size="16"><TrendCharts /></el-icon>
                  {{ t('ACCOUNT_LIST.BUTTONS.DETAIL') }}
                </el-button>

                <el-button
                  class="btn-trading"
                  :loading="getTradingLoading(account)"
                  :disabled="getTradingLoading(account)"
                  @click="handleAction('trading', account)"
                >
                  <el-icon size="16"><Coin /></el-icon>
                  {{ t('ACCOUNT_LIST.BUTTONS.TRADING') }}
                </el-button>

                <el-button
                  v-if="isCertificateEnabled(account, account.step)"
                  type="success"
                  plain
                  @click="handleAction('certificate', account, account.step)"
                >
                  <el-icon><Medal /></el-icon>
                  {{ t('ACCOUNT_LIST.BUTTONS.CERTIFICATE') }}
                </el-button>

                <el-button
                  v-if="showNextLevelButton(account)"
                  type="danger"
                  :loading="getNextLevelLoading(account)"
                  @click="handleNextLevel(account)"
                >
                  {{ getNextLevelButtonText(account) }}
                </el-button>
              </div>
            </div>
          </el-card>
        </div>
      </template>
    </div>

    <!-- 登录凭证对话框 -->
    <PCLoginCredentialsDialog
      v-model:visible="showCredentialsDialog"
      :login="getLoginForCredentials(currentAccount)"
      :account="currentAccount"
      :credentials-data="credentialsData"
      @change-password="handleChangePassword"
    />

    <!-- 证书对话框 -->
    <CertificateDialog
      v-if="showCertificateDialog"
      :visible="showCertificateDialog"
      :account="currentAccount"
      :stepNumber="currentCertificateStep"
      @update:visible="showCertificateDialog = $event"
      @close="showCertificateDialog = false"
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
import { ref, computed, onMounted, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAccountListV2Store } from '@/stores/account-list-v2'
import { storeToRefs } from 'pinia'
import { ROUTES } from '@/constants/routes'
import { triggerPopup } from '@/utils/popup-event'
import { updatePopupApi } from '@/server/api/update-popup'
import { useI18n } from 'vue-i18n'
import { ACCOUNT_TASK_STATE, ACCOUNT_TYPE_METHOD } from '@/constants/enums'
import { nextLevelApi } from '@/server/api/next-level'
import { ElMessage } from 'element-plus'
import { Key, TrendCharts, Medal, InfoFilled, Coin } from '@element-plus/icons-vue'
import CertificateDialog from '@/views/account/main/components/CertificateDialog.vue'
import PCLoginCredentialsDialog from './PCLoginCredentialsDialog.vue'
import { getPasswordApi } from '@/server/api/get-password'
import PCVideoDialog from './PCVideoDialog.vue'
import FlowButton from './PCFlowButton.vue'
import { trackType6 } from '@/server/api/save-event-tracking-log'

const accountListV2Store = useAccountListV2Store()
const {
  filteredAccounts,
  loading: accountListLoading,
  currentAccount
} = storeToRefs(accountListV2Store)
const router = useRouter()
const route = useRoute()
const { t } = useI18n()

// 统一的tooltip样式
const tooltipStyle = computed(() => {
  return {
    width: '350px',
    maxWidth: '350px'
  }
})

// 按钮、弹窗相关
const actionLoading = ref(false)
const showCredentialsDialog = ref(false)
const credentialsData = ref(null) // 存储获取到的密码数据

// 添加证书弹窗相关的状态
const showCertificateDialog = ref(false)
const currentCertificateStep = ref(1)

// 修改credentialsLoading为Map结构，为每个账户独立保存loading状态
const credentialsLoadingMap = reactive(new Map())

// 根据账户获取loading状态
const getCredentialsLoading = account => {
  if (!account || !account.step1Login) return false
  return credentialsLoadingMap.get(account.step1Login) || false
}

// 设置loading状态
const setCredentialsLoading = (account, loading) => {
  if (!account || !account.step1Login) return
  if (loading) {
    credentialsLoadingMap.set(account.step1Login, true)
  } else {
    credentialsLoadingMap.delete(account.step1Login)
  }
}

// Trading按钮loading状态管理
const tradingLoadingMap = reactive(new Map())

// 根据账户获取trading loading状态
const getTradingLoading = account => {
  if (!account || !account.step1Login) return false
  return tradingLoadingMap.get(account.step1Login) || false
}

// 设置trading loading状态
const setTradingLoading = (account, loading) => {
  if (!account || !account.step1Login) return
  if (loading) {
    tradingLoadingMap.set(account.step1Login, true)
  } else {
    tradingLoadingMap.delete(account.step1Login)
  }
}

// Fortex视频弹窗相关状态
const showFortexVideoDialog = ref(false)
const fortexVideoUrl = ref('')

// 记录已观看Fortex视频的登录账户
const viewedVideoLogins = new Set()

// 处理Fortex视频弹窗理解
const handleFortexVideoUnderstood = () => {
  showFortexVideoDialog.value = false

  // 记录当前账户的登录信息到已观看视频的集合中
  if (currentAccount.value) {
    const login = getLoginForCredentials(currentAccount.value)
    if (login) {
      viewedVideoLogins.add(login)
    }
  }

  // 显示凭证弹窗（密码数据已经在前面获取并存储到credentialsData中）
  showCredentialsDialog.value = true
}

// 显示Fortex视频弹窗
const showFortexVideo = url => {
  fortexVideoUrl.value = url
  showFortexVideoDialog.value = true
}

// 获取目标利润的详细信息
const getProfitTargetInfo = account => {
  const activeStep = getTargetStep(account)
  let targetRate = 0

  if (activeStep === 1) {
    targetRate = account.step1TargetRate || 0.1 // 默认10%
  } else if (activeStep === 2) {
    targetRate = account.step2TargetRate || 0.1 // 默认10%
  }

  // 用于计算目标金额的基准值
  const defaultTargetBalance = 100000 // 默认10万

  return `${t('TRADING_CONDITIONS_INFO.profitTarget.title')}: ${t(
    'TRADING_CONDITIONS_INFO.profitTarget.message_dynamic',
    {
      targetRate: targetRate * 100,
      targetAmount: targetRate * defaultTargetBalance
    }
  )}`
}

// 获取最小交易天数的详细信息
const getMinTradingDaysInfo = account => {
  const activeStep = getTargetStep(account)
  let minTradingDays = 4 // 默认值

  if (activeStep === 1) {
    minTradingDays = account.step1MinTradeDays || 4 // 默认4天
  } else if (activeStep === 2) {
    minTradingDays = account.step2MinTradeDays || 4 // 默认4天
  }

  return `${t('TRADING_CONDITIONS_INFO.minTradingDays.title')}: ${t(
    'TRADING_CONDITIONS_INFO.minTradingDays.message_dynamic',
    {
      minTradingDays: minTradingDays
    }
  )}`
}

// 获取最大每日损失的详细信息
const getMaxDailyLossInfo = account => {
  const activeStep = getTargetStep(account)
  let maxDailyLossRate = 4 // 默认值

  if (activeStep === 1) {
    maxDailyLossRate = account.step1MaxDailyLossRate * 100
  } else if (activeStep === 2) {
    maxDailyLossRate = account.step2MaxDailyLossRate * 100
  } else if (activeStep === 3) {
    maxDailyLossRate = account.step3MaxDailyLossRate * 100
  }

  return `${t('TRADING_CONDITIONS_INFO.maxDailyLoss.title')}: ${t(
    'TRADING_CONDITIONS_INFO.maxDailyLoss.message_dynamic',
    {
      maxDailyLossRate: maxDailyLossRate
    }
  )}`
}

// 获取最大总损失的详细信息
const getMaxTotalLossInfo = account => {
  const activeStep = getTargetStep(account)
  let maxTotalLossRate = 0.06 // 默认值

  if (activeStep === 1) {
    maxTotalLossRate = account.step1MaxLossRate || 0.06 // 默认6%
  } else if (activeStep === 2) {
    maxTotalLossRate = account.step2MaxLossRate || 0.06 // 默认6%
  } else if (activeStep === 3) {
    maxTotalLossRate = account.step3MaxLossRate || 0.06 // 默认6%
  }

  // 计算剩余百分比 (1-maxTotalLossRate)*100
  const remainPercent = ((1 - maxTotalLossRate) * 100).toFixed(0)

  // 计算示例金额 (1-maxTotalLossRate)*100000
  const remainAmount = ((1 - maxTotalLossRate) * 100000).toFixed(0)

  return `${t('TRADING_CONDITIONS_INFO.maxTotalLoss.title')}: ${t(
    'TRADING_CONDITIONS_INFO.maxTotalLoss.message_dynamic',
    {
      maxLossRate: (maxTotalLossRate * 100).toFixed(0),
      remainPercent: remainPercent,
      remainAmount: remainAmount
    }
  )}`
}

// 获取任务状态文本
const getTaskStateText = account => {
  const { taskState } = account
  if (taskState === ACCOUNT_TASK_STATE.ONGOING) {
    return t('ACCOUNT_LIST.STATUS.ONGOING')
  } else if (taskState === ACCOUNT_TASK_STATE.FAILED) {
    return t('ACCOUNT_LIST.STATUS.FAILED')
  } else if (taskState === ACCOUNT_TASK_STATE.CANCELED) {
    return t('ACCOUNT_LIST.STATUS.CANCELED')
  } else if (taskState === ACCOUNT_TASK_STATE.UNCHALLENGED) {
    return t('ACCOUNT_LIST.STATUS.NOT_STARTED')
  }
  return ''
}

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

// 获取当前步骤的目标利润
const getActiveStepTarget = account => {
  const activeStep = getTargetStep(account)

  // 第三阶段没有目标利润
  if (activeStep === 3) {
    return 'N/A'
  }

  if (activeStep === 1) {
    return account.step1Target || 'N/A'
  } else if (activeStep === 2) {
    return account.step2Target || 'N/A'
  }

  return 'N/A'
}

// 获取当前步骤的最大每日损失
const getActiveStepMaxDailyLoss = account => {
  const activeStep = getTargetStep(account)
  if (activeStep === 1) {
    return account.step1MaxDailyLoss || 0
  } else if (activeStep === 2) {
    return account.step2MaxDailyLoss || 0
  } else if (activeStep === 3) {
    return account.step3MaxDailyLoss || 0
  }
  return 0
}

// 获取当前步骤的最大总损失
const getActiveStepMaxLoss = account => {
  const activeStep = getTargetStep(account)
  if (activeStep === 1) {
    return account.step1MaxLoss || 0
  } else if (activeStep === 2) {
    return account.step2MaxLoss || 0
  } else if (activeStep === 3) {
    return account.step3MaxLoss || 0
  }
  return 0
}

// 获取当前步骤的最小交易天数
const getActiveStepMinTradeDays = account => {
  const activeStep = getTargetStep(account)

  // 第三阶段没有最小交易天数
  if (activeStep === 3) {
    return 'N/A'
  }

  if (activeStep === 1) {
    return account.step1MinTradeDays || 'N/A'
  } else if (activeStep === 2) {
    return account.step2MinTradeDays || 'N/A'
  }

  return 'N/A'
}

// 处理按钮点击
const handleAction = async (type, account, stepNumber) => {
  if (actionLoading.value || !account) return

  // 使用store的方法设置当前账户
  accountListV2Store.setCurrentAccount(account)

  switch (type) {
    case 'credentials':
      // 添加用户中心>Accounts Overview>Login Info埋点
      trackType6._trackAccountsLoginInfo()

      if (getCredentialsLoading(account)) return // 防止重复点击

      try {
        setCredentialsLoading(account, true)

        // 统一获取登录信息和密码数据（所有账户类型都需要）
        const login = getLoginForCredentials(account)
        if (login) {
          try {
            const response = await getPasswordApi(login)
            credentialsData.value = response?.data || null

            // 所有账户类型都检查是否为Fortex平台
            if (response?.data?.tradePlatform === 1) {
              // Fortex平台需要判断是否已观看过视频
              // 优先检查账户数据中的 viewPasswordState 字段，如果为 true 则不弹视频
              // 其次检查内存中的 Set 记录，避免同一会话中重复弹视频
              const shouldShowVideo =
                account?.viewPasswordState !== true && !viewedVideoLogins.has(login)

              if (shouldShowVideo) {
                // 需要弹视频
                showFortexVideo('https://v-prop.s3.us-east-1.amazonaws.com/20250707-173117.mp4')
              } else {
                // 已观看过视频，直接显示凭证弹窗
                showCredentialsDialog.value = true
              }
            } else {
              // 其他平台直接显示凭证弹窗
              showCredentialsDialog.value = true
            }
          } catch (error) {
            console.error('Failed to fetch password data:', error)
            credentialsData.value = null
            // 出错时直接显示凭证弹窗
            showCredentialsDialog.value = true
          }
        } else {
          // 没有登录信息，直接显示凭证弹窗
          credentialsData.value = null
          showCredentialsDialog.value = true
        }
      } finally {
        setCredentialsLoading(account, false)
      }
      break
    case 'detail':
      // 添加用户中心>Accounts Overview>Detail埋点
      trackType6._trackAccountsDetail()

      try {
        actionLoading.value = true
        await router.push({
          name: ROUTES.PC.ACCOUNT_DETAIL,
          params: { id: getLoginForDetail(account) }
        })
      } catch (error) {
        console.error('Navigation failed:', error)
        ElMessage.error(t('ERRORS.ACCOUNT.FETCH_FAILED'))
      } finally {
        actionLoading.value = false
      }
      break
    case 'trading':
      if (getTradingLoading(account)) return // 防止重复点击

      try {
        setTradingLoading(account, true)

        // 获取登录信息
        const login = getLoginForCredentials(account)
        if (login) {
          try {
            const response = await getPasswordApi(login)
            const webUrl = response?.data?.webUrl

            if (webUrl) {
              // 在新窗口中打开交易平台
              window.open(webUrl, '_blank')
            } else {
              ElMessage.warning(t('ERRORS.TRADING.URL_NOT_AVAILABLE'))
            }
          } catch (error) {
            console.error('Failed to fetch trading URL:', error)
            ElMessage.error(t('ERRORS.TRADING.FETCH_FAILED'))
          }
        } else {
          ElMessage.error(t('ERRORS.TRADING.LOGIN_REQUIRED'))
        }
      } finally {
        setTradingLoading(account, false)
      }
      break
    case 'certificate':
      try {
        actionLoading.value = true
        // 判断是否可以获取证书
        if (isCertificateEnabled(account, stepNumber)) {
          // 使用store的方法设置当前账户，与index.vue保持一致
          accountListV2Store.setCurrentAccount(account)
          currentCertificateStep.value = stepNumber
          showCertificateDialog.value = true
        } else {
          // 证书不可用，显示提示
          ElMessage.warning(t('CERTIFICATE.ERRORS.NOT_AVAILABLE'))
        }
      } finally {
        actionLoading.value = false
      }
      break
  }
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
const getLoginForCredentials = account => {
  if (!account) return ''

  // 使用辅助函数获取目标步骤
  const targetStep = getTargetStep(account)
  return getLoginForTab(account, targetStep)
}

// 获取用于详情页的登录凭证
const getLoginForDetail = account => {
  if (!account) return ''

  // 使用辅助函数获取目标步骤
  const targetStep = getTargetStep(account)
  return getLoginForTab(account, targetStep)
}

// 判断证书按钮是否可用
const isCertificateEnabled = (account, stepNumber) => {
  const isOnePhaseChallenge = account.challengeType === 1
  const isInstantChallenge = account.challengeType === 3

  // Instant挑战不显示证书按钮
  if (isInstantChallenge) {
    return false
  }

  // 两步挑战逻辑
  if (!isOnePhaseChallenge) {
    // 当前阶段为2或3时，阶段1会有这个按钮
    if ((account.step === 2 || account.step === 3) && stepNumber === 1) {
      return true
    }
    // 当前阶段为3时，阶段2会有这个按钮
    if (account.step === 3 && stepNumber === 2) {
      return true
    }
  }
  // 一步挑战逻辑
  else {
    // 当前阶段为3时，阶段1会有这个按钮
    if (account.step === 3 && stepNumber === 1) {
      return true
    }
  }

  return false
}

// 修改nextLevelLoading为Map结构，为每个账户独立保存loading状态
const nextLevelLoadingMap = reactive(new Map())

// 根据账户获取loading状态
const getNextLevelLoading = account => {
  if (!account || !account.step1Login) return false
  return nextLevelLoadingMap.get(account.step1Login) || false
}

// 设置加载状态
const setNextLevelLoading = (account, loading) => {
  if (!account || !account.step1Login) return
  if (loading) {
    nextLevelLoadingMap.set(account.step1Login, true)
  } else {
    nextLevelLoadingMap.delete(account.step1Login)
  }
}

// 修改handleNextLevel方法，让loading状态针对特定账户
const handleNextLevel = async account => {
  if (getNextLevelLoading(account)) return

  try {
    setNextLevelLoading(account, true)
    currentAccount.value = account

    // 使用辅助函数获取目标步骤
    const targetStep = getTargetStep(account)
    const login = getLoginForTab(account, targetStep)

    if (!login) {
      throw new Error(t('ERRORS.NEXT_LEVEL.LOGIN_REQUIRED'))
    }

    const response = await nextLevelApi({
      login
    })

    // 成功响应后刷新账户列表
    if (response?.data) {
      await accountListV2Store.fetchAccountListV2()
    } else {
      ElMessage.error(t('ERRORS.NEXT_LEVEL.NO_LOGIN_ID'))
    }
  } catch (error) {
    console.error('Failed to enter next level:', error)

    // 检查错误码是否为2000，如果是则显示支付弹窗
    if (error.code === '2000') {
      ElMessage.warning(t('ERRORS.NEXT_LEVEL.PAYMENT_REQUIRED'))
    } else {
      ElMessage.error(error.message || t('ERRORS.NEXT_LEVEL.FAILED'))
    }
  } finally {
    setNextLevelLoading(account, false)
  }
}

// 是否显示进入下一阶段按钮 - 使用isPassStep字段
const showNextLevelButton = account => {
  if (!account) return false

  // 如果是第三阶段，不显示按钮
  if (account.step === 3) return false

  // 使用服务端返回的isPassStep字段判断是否可进入下一阶段
  return account.isPassStep === true
}

// 按钮文本
const getNextLevelButtonText = account => {
  if (!account) return ''

  if (account.step === 1) {
    if (account.challengeType === 1) {
      return t('ACCOUNT_DETAIL.OBJECTIVES.BUTTONS.START_PROP_TRADER_ACCOUNT')
    } else {
      return t('ACCOUNT_DETAIL.OBJECTIVES.BUTTONS.START_PHASE_EVALUATION')
    }
  } else if (account.step === 2) {
    return t('ACCOUNT_DETAIL.OBJECTIVES.BUTTONS.START_PROP_TRADER_ACCOUNT')
  }
  return ''
}

// 获取账户列表
onMounted(async () => {
  try {
    const data = await accountListV2Store.fetchAccountListV2()

    // 检查是否有需要弹窗的账户
    const popupAccounts = data.filter(account => account.isNeedPopup > 0)
    if (popupAccounts.length > 0) {
      // 按顺序触发弹窗并更新状态
      for (const account of popupAccounts) {
        try {
          // 先触发对应的弹窗
          if (account.isNeedPopup === 1) {
            triggerPopup('ACCOUNT_DISCOUNT')
          } else if (account.isNeedPopup === 2) {
            triggerPopup('ACCOUNT_BUY_ONE_GET_ONE')
          }

          // 获取当前账户的登录信息
          const loginToUpdate = getLoginForCredentials(account)
          if (loginToUpdate) {
            // 更新弹窗状态
            await updatePopupApi({ login: loginToUpdate })
          }
        } catch (error) {
          console.error('Failed to update popup status:', error)
        }
      }
    }
  } catch (error) {
    console.error('Failed to fetch account list:', error)
    ElMessage.error(t('ERRORS.ACCOUNT.FETCH_FAILED'))
  }
})

// 处理修改密码事件
const handleChangePassword = type => {
  console.log('handleChangePassword', type)
}
</script>

<style lang="scss" scoped>
.pc-account-list-v2 {
  font-family: $font-family-sf-ui-display;

  .account-card {
    margin-bottom: 16px;
    background: $bg-dark-16;
    border-radius: 4px;
    overflow: hidden;
    transition: all 0.3s ease;
    border: none;

    &:hover {
      box-shadow: 0 4px 12px rgb(0 0 0 / 15%);
    }

    &.normal {
      .payment-method {
        // 删除旧的样式
      }
    }

    &.free {
      .payment-method {
        // 删除旧的样式
      }
    }

    &.pay-later {
      .payment-method {
        // 删除旧的样式
      }
    }

    :deep(.el-card__body) {
      padding: 16px;
    }

    .login-row {
      display: flex;
      align-items: center;
      color: #fff;
      font-size: 16px;
      margin-bottom: 12px;
      font-weight: 500;

      .login-label {
        margin-right: 4px;
        font-weight: bold;
      }

      .payment-method {
        display: inline-flex;
        align-items: center;
        padding: 4px 10px;

        // background: $bg-dark-12;
        color: #fff;
        font-size: 13px;
        font-weight: 500;
        border-radius: 4px;
        margin-left: 12px;
      }

      .normal-method {
        position: relative;
        padding: 4px 10px;
        border-radius: 4px;
        font-variation-settings: 'opsz' auto;
        background: linear-gradient(90deg, #fdb739 0%, #f36e41 100%);
        background-clip: text;
        -webkit-text-fill-color: transparent;
        font-size: 12px;
        font-weight: 500;
        text-align: center;
        line-height: normal;
        text-transform: capitalize;
        letter-spacing: 0;
        overflow: hidden;

        &::before {
          position: absolute;
          inset: 0;
          padding: 1px;
          background: linear-gradient(180deg, #fdb839 0%, #f36d42 100%);
          content: '';
          border-radius: 4px;
          mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
      }

      .free-method {
        position: relative;
        padding: 4px 10px;
        border-radius: 4px;
        font-variation-settings: 'opsz' auto;
        background: linear-gradient(90deg, #0eeeb3 0%, #02a7ef 100%);
        background-clip: text;
        -webkit-text-fill-color: transparent;
        font-size: 12px;
        font-weight: 500;
        text-align: center;
        line-height: normal;
        text-transform: capitalize;
        letter-spacing: 0;
        overflow: hidden;

        &::before {
          position: absolute;
          inset: 0;
          padding: 1px;
          background: linear-gradient(180deg, #0ff0b3 0%, #02a7f0 100%);
          content: '';
          border-radius: 4px;
          mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
      }

      .pay-later-method {
        display: inline-block;
        padding: 4px 10px;
        border: 1px solid #0ff0b3;
        border-radius: 4px;
        background: linear-gradient(90deg, #0ff0b3 0%, #fdb839 100%);
        font-size: 12px;
        font-weight: 500;
        line-height: normal;
        letter-spacing: 0;
        font-variation-settings: 'opsz' auto;
        background-clip: text;
        -webkit-text-fill-color: transparent;
      }
    }

    .info-row {
      display: flex;
      flex-wrap: wrap;
      margin-bottom: 16px;
      color: #333;
      gap: 16px;

      .info-item {
        display: flex;
        align-items: center;
      }

      .info-label {
        color: #fff;
        margin-right: 6px;
        font-size: 14px;
      }

      .info-value {
        color: #fff;
        font-size: 14px;
        font-weight: 500;
      }

      .text-ongoing {
        color: $primary-color-pc; /* 橙色 */
        font-weight: bold;
      }

      .text-failed {
        color: #f5222d; /* 红色 */
        font-weight: bold;
      }

      .text-canceled {
        color: $text-white-0; /* 灰色 */
        font-weight: bold;
      }

      .text-not-started {
        color: $text-gray-1; /* 深灰色 */
        font-weight: normal;
      }

      &.goals-row {
        .goal-item {
          display: flex;
          flex-direction: column;
          align-items: flex-start;

          .goal-header {
            display: flex;
            align-items: center;
            margin-bottom: 4px;

            .info-icon {
              color: #a2acbd;
              font-size: 14px;
              margin-left: 4px;
              cursor: pointer;
              transition: color 0.3s ease;

              &:hover {
                color: $primary-color;
              }
            }
          }

          .goal-value {
            color: #057487;
            font-weight: bold;

            &.na-value {
              color: $primary-color-pc;
            }
          }
        }
      }
    }

    .divider {
      width: 100%;
      height: 1px;
      background-color: $bg-dark-14;
      margin: 10px 0;
    }

    .footer-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      margin-top: 10px;

      .action-buttons {
        display: flex;
        align-items: center;
        gap: 10px;

        .el-button {
          display: flex;
          align-items: center;
          margin-right: 0;
          margin-left: 0;
          border-radius: 4px;
          height: 32px;
          background-color: $bg-dark-15;
          color: #fff;
          border: none;

          &:hover {
            opacity: 0.8;
          }

          .el-icon {
            margin-right: 5px;
          }
        }

        .btn-login {
          &.ani-btn {
            width: 130px;
            height: 30px;
            border-radius: 4px;
          }
        }

        .btn-detail {
        }

        .btn-trading {
        }
      }
    }
  }

  .credentials-content {
    .credential-item {
      display: flex;
      margin-bottom: 15px;

      .label {
        width: 100px;
        font-weight: bold;
      }

      .value {
        flex: 1;
      }
    }
  }

  // 添加凭证对话框样式
  :deep(.el-descriptions) {
    margin-bottom: 20px;

    .el-descriptions__label {
      width: 150px;
      color: #606266;
      font-weight: bold;
    }

    .el-descriptions__content {
      .el-button {
        margin-left: 10px;
        padding: 4px;
      }
    }
  }

  .download-section {
    margin-top: 20px;

    .download-title {
      display: flex;
      align-items: center;
      color: #303133;
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 16px;

      .el-icon {
        color: #057487;
      }
    }

    .download-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;

      .el-button {
        min-width: 120px;

        .el-icon {
          margin-right: 5px;
        }
      }
    }
  }
}

// 布局
.account-list-container {
  display: flex;
  flex-direction: column;
  width: 100%;
}

// 全局样式覆盖
:deep(.el-loading-mask) {
  background-color: rgb(0 0 0 / 70%);
}

:deep(.el-select-dropdown__item) {
  color: #333;
}

// tooltip样式
:deep(.el-popper.is-light) {
  padding: 12px !important;
  color: #333;
  font-size: 14px;
  line-height: 1.5;
  background-color: #fff !important;
  border: 1px solid $primary-color !important;
  word-break: break-word;

  .el-popper__arrow::before {
    background: white !important;
    border-color: $primary-color !important;
  }
}
</style>
