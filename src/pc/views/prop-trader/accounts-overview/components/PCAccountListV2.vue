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
            <!-- 时间倒计时区域 - 移到卡片顶部 -->
            <div
              v-if="getTimeLeftData(account).show"
              class="time-left-container"
              :class="getTimeLeftColorClass(account)"
            >
              <div class="time-left-content">
                <span class="time-left-label">Time Left :</span>
                <div class="time-display">
                  <div class="time-number-box">{{ formatTimeLeft(account).days }}</div>
                  <span class="time-unit">D :</span>
                  <div class="time-number-box">{{ formatTimeLeft(account).hours }}</div>
                  <span class="time-unit">H :</span>
                  <div class="time-number-box">{{ formatTimeLeft(account).mins }}</div>
                  <span class="time-unit">M</span>
                </div>
              </div>
            </div>

            <!-- 卡片主体内容 -->
            <div class="card-main-content">
              <!-- 左侧内容区 -->
              <div class="left-content">
                <!-- 登录信息行 -->
                <div class="login-row">
                  <div class="login-info">
                    <span class="login-label">{{ t('ACCOUNT_LIST.LABELS.LOGIN') }}</span>
                    <span class="login-value">{{ getLoginForCredentials(account) }}</span>
                  </div>
                  <div
                    class="payment-method-container"
                    v-if="account.type === ACCOUNT_TYPE_METHOD.PAY_LATER_ACCOUNT"
                  >
                    <div class="payment-method-bg climber-bg"></div>
                    <div class="payment-method-text climber-text">
                      {{ t('ACCOUNT_LIST.METHOD_TYPES.PAY_LATER') }}
                    </div>
                  </div>
                  <div
                    class="payment-method-container"
                    v-else-if="account.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT"
                  >
                    <div class="payment-method-bg withdrawable-trial-bg"></div>
                    <div class="payment-method-text withdrawable-trial-text">
                      {{ t('ACCOUNT_LIST.METHOD_TYPES.FREE') }}
                    </div>
                  </div>
                  <div class="payment-method-container" v-else>
                    <div class="payment-method-bg standard-bg"></div>
                    <div class="payment-method-text standard-text">Standard Account</div>
                  </div>

                  <!-- 重置账户标签 -->
                  <div class="reset-account-tag" v-if="account.resetAccount === 1">
                    <div class="reset-account-bg"></div>
                    <div class="reset-account-text">Reset Account</div>
                  </div>
                </div>

                <!-- 失败原因（仅在失败状态时显示） -->
                <div v-if="isAccountFailed(account)" class="failure-reason-container">
                  <div class="failure-reason-item">
                    <el-icon class="warning-icon"><WarningFilled /></el-icon>
                    <span class="failure-reason-label">Failure Reason:</span>
                    <span
                      class="failure-reason-text"
                      :class="{
                        'single-line': !isFailureReasonExpanded(account),
                        'multi-line': isFailureReasonExpanded(account)
                      }"
                    >
                      {{ getDisplayFailureReason(account) }}
                    </span>
                    <span
                      v-if="shouldShowLearnMore(account)"
                      class="learn-more-link"
                      @click="toggleFailureReason(account)"
                    >
                      {{ isFailureReasonExpanded(account) ? 'Show Less' : 'Learn More' }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- 右侧按钮区 -->
              <div class="right-actions">
                <div class="main-action-buttons">
                  <FlowButton
                    v-if="
                      account.isCanReset !== 1 &&
                      (account.taskState === ACCOUNT_TASK_STATE.ONGOING ||
                        account.taskState === ACCOUNT_TASK_STATE.UNCHALLENGED)
                    "
                    class="action-btn action-flow-btn btn-trading"
                    :text="t('ACCOUNT_LIST.BUTTONS.TRADING')"
                    :loading="getTradingLoading(account)"
                    :disabled="getTradingLoading(account)"
                    wrapperColor="#5062ca"
                    minWidth="100px"
                    minHeight="32px"
                    :enableWhileHover="false"
                    @click="handleAction('trading', account)"
                  />

                  <!-- Reset按钮 -->
                  <!-- v-if="account.isCanReset === 1 && account.taskState === ACCOUNT_TASK_STATE.FAILED" -->
                  <div
                    v-if="
                      account.isCanReset === 1 && account.taskState === ACCOUNT_TASK_STATE.FAILED
                    "
                    class="reset-button-container"
                  >
                    <FlowButton
                      class="action-btn action-flow-btn btn-reset"
                      :text="t('RESET_ACCOUNT.RESET')"
                      :loading="resetLoading"
                      :disabled="resetLoading"
                      wrapperColor="#5062ca"
                      minWidth="100px"
                      minHeight="32px"
                      :enableWhileHover="false"
                      @click="handleResetAccount(account)"
                    />
                    <!-- 价格角标 -->
                    <div class="reset-price-badge" v-if="account.resetPrice">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="79"
                        height="34"
                        viewBox="0 0 79 34"
                        fill="none"
                      >
                        <path
                          d="M0 34C0 29.5817 3.58173 26 8 26H71C75.4183 26 79 22.4183 79 18V8C79 3.58172 75.4183 0 71 0H8C3.58173 0 0 3.58172 0 8V34Z"
                          fill="url(#paint0_linear_2882_23696)"
                        />
                        <defs>
                          <linearGradient
                            id="paint0_linear_2882_23696"
                            x1="72.5946"
                            y1="-1.74038e-06"
                            x2="-4.8061"
                            y2="19.5098"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stop-color="#E12D2D" />
                            <stop offset="1" stop-color="#FFB34F" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <span class="badge-text">Just ${{ account.resetPrice }}</span>
                    </div>
                  </div>

                  <!-- 进入下一阶段按钮 -->
                  <FlowButton
                    v-if="showNextLevelButton(account)"
                    class="action-btn action-flow-btn btn-next-level"
                    :text="getNextLevelButtonText(account)"
                    :loading="getNextLevelLoading(account)"
                    :disabled="getNextLevelLoading(account)"
                    wrapperColor="#5062ca"
                    minWidth="120px"
                    minHeight="32px"
                    :enableWhileHover="false"
                    @click="handleNextLevel(account)"
                  />
                  <!-- 证书按钮 -->
                  <el-button
                    v-if="isCertificateEnabled(account, account.step)"
                    class="action-btn btn-certificate"
                    @click="handleAction('certificate', account, account.step)"
                  >
                    {{ t('ACCOUNT_LIST.BUTTONS.CERTIFICATE') }}
                  </el-button>

                  <el-button
                    class="action-btn btn-login"
                    :loading="getCredentialsLoading(account)"
                    :disabled="getCredentialsLoading(account)"
                    @click="handleAction('credentials', account)"
                  >
                    {{ t('ACCOUNT_LIST.BUTTONS.LOGIN_INFO') }}
                  </el-button>

                  <el-button
                    class="action-btn btn-detail"
                    :loading="actionLoading"
                    :disabled="actionLoading"
                    @click="handleAction('detail', account)"
                  >
                    {{ t('ACCOUNT_LIST.BUTTONS.DETAIL') }}
                  </el-button>
                </div>
              </div>
            </div>

            <div class="divider"></div>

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
                <span class="info-value">{{ getChallengeTypeText(account) }}</span>
              </div>
            </div>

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

    <!-- Reset弹窗 - 统一弹窗管理器 -->
    <ResetAccountDialog
      v-model="showResetDialog"
      :account="currentResetAccount"
      :loading="resetLoading"
      @confirm="handleResetConfirm"
      @cancel="handleResetCancel"
    />

    <!-- 支付弹窗 -->
    <PCPayLaterBuyNowDialog
      v-model="showPayLaterBuyNowDialog"
      :challenge-amount="challengeAmount"
      :ftmo-challenge-order-id="ftmoChallengeOrderId"
      @confirm="handlePayLaterBuyNowConfirm"
      @cancel="handlePayLaterBuyNowCancel"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, reactive } from 'vue'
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
import { Key, TrendCharts, Medal, InfoFilled, Coin, WarningFilled } from '@element-plus/icons-vue'
import CertificateDialog from '@/views/account/main/components/CertificateDialog.vue'
import PCLoginCredentialsDialog from './PCLoginCredentialsDialog.vue'
import { getPasswordApi } from '@/server/api/get-password'
import PCVideoDialog from './PCVideoDialog.vue'
import FlowButton from './PCFlowButton.vue'
// import PCResetDialog from '../detail/components/PCResetDialog.vue'
import ResetAccountDialog from '@/components/common/ResetDialog/index.vue'
import PCPayLaterBuyNowDialog from '../detail/components/PCPayLaterBuyNowDialog.vue'
import { trackType6 } from '@/server/api/save-event-tracking-log'
import { resetAccountApi } from '@/server/api/reset-account'
import { usePayOrderStore } from '@/stores/pay-order'

const accountListV2Store = useAccountListV2Store()
const payOrderStore = usePayOrderStore()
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

// 失败原因展开状态管理
const expandedFailureReasons = reactive(new Map())

// 复活相关的状态
const showResetDialog = ref(false)
const resetLoading = ref(false)
const currentResetAccount = ref(null)

// 支付弹窗相关状态
const showPayLaterBuyNowDialog = ref(false)
const challengeAmount = ref(0)
const ftmoChallengeOrderId = ref(null)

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

// 获取Challenge Type的文本
const getChallengeTypeText = account => {
  const { challengeType } = account
  const typeNumber = Number(challengeType)

  switch (typeNumber) {
    case 1:
      return t('HOME.ACCOUNTSIZE.ONE_STEP')
    case 3:
      return t('HOME.ACCOUNTSIZE.INSTANT')
    case 4:
      return t('HOME.ACCOUNTSIZE.CLIMBER')
    case 0:
    default:
      return t('HOME.ACCOUNTSIZE.TWO_STEP')
  }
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
      ftmoChallengeOrderId.value = account.ftmoChallengeOrderId
      challengeAmount.value = account.balance
      // 显示支付弹窗
      showPayLaterBuyNowDialog.value = true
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

// 倒计时状态管理
const countdownTimer = ref(null)
const accountCountdowns = reactive(new Map())

// 获取时间剩余数据
const getTimeLeftData = account => {
  // 只有免费账户(type=2)且状态为1(ONGOING)或3(UNCHALLENGED)时显示倒计时
  const isFreeAccount = account.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT
  const isValidState =
    account.taskState === ACCOUNT_TASK_STATE.ONGOING ||
    account.taskState === ACCOUNT_TASK_STATE.UNCHALLENGED

  const shouldShow = isFreeAccount && isValidState

  if (!shouldShow) {
    return { show: false, minutes: 0 }
  }

  // 获取账户唯一标识
  const accountKey = getAccountKey(account)

  // 如果倒计时映射中有实时数据，使用实时数据
  if (accountCountdowns.has(accountKey)) {
    const currentSeconds = accountCountdowns.get(accountKey)
    const currentMinutes = Math.floor(currentSeconds / 60)
    return {
      show: currentSeconds > 0,
      minutes: currentMinutes
    }
  }

  // 否则使用初始数据
  const validMinutes = account.validMinutes || 0
  return {
    show: validMinutes > 0,
    minutes: validMinutes
  }
}

// 获取账户唯一标识
const getAccountKey = account => {
  return `${account.step1Login}_${account.step2Login}_${account.step3Login}`
}

// 格式化时间显示
const formatTimeLeft = account => {
  const { minutes } = getTimeLeftData(account)

  if (minutes <= 0) return { days: 0, hours: 0, mins: 0 }

  const days = Math.floor(minutes / (24 * 60))
  const hours = Math.floor((minutes % (24 * 60)) / 60)
  const mins = minutes % 60

  return { days, hours, mins }
}

// 获取时间颜色类
const getTimeLeftColorClass = account => {
  const { minutes } = getTimeLeftData(account)
  const days = minutes / (24 * 60)

  if (days > 15) {
    return 'time-left-blue'
  } else if (days > 7) {
    return 'time-left-orange'
  } else {
    return 'time-left-red'
  }
}

// 初始化倒计时
const initializeCountdowns = accounts => {
  accounts.forEach(account => {
    // 只有免费账户(type=2)且状态为1(ONGOING)或3(UNCHALLENGED)时初始化倒计时
    const isFreeAccount = account.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT
    const isValidState =
      account.taskState === ACCOUNT_TASK_STATE.ONGOING ||
      account.taskState === ACCOUNT_TASK_STATE.UNCHALLENGED

    const shouldShow = isFreeAccount && isValidState

    if (shouldShow && account.validMinutes > 0) {
      const accountKey = getAccountKey(account)
      // 将分钟转换为秒存储，便于精确倒计时
      accountCountdowns.set(accountKey, account.validMinutes * 60)
    }
  })
}

// 启动倒计时定时器
const startCountdownTimer = () => {
  if (countdownTimer.value) {
    clearInterval(countdownTimer.value)
  }

  countdownTimer.value = setInterval(() => {
    // 遍历所有倒计时账户，每秒减1秒
    accountCountdowns.forEach((seconds, accountKey) => {
      if (seconds > 0) {
        accountCountdowns.set(accountKey, seconds - 1)
      } else {
        // 时间到了，移除倒计时
        accountCountdowns.delete(accountKey)
      }
    })
  }, 1000) // 每1秒更新一次
}

// 停止倒计时定时器
const stopCountdownTimer = () => {
  if (countdownTimer.value) {
    clearInterval(countdownTimer.value)
    countdownTimer.value = null
  }
}

// 判断账户是否失败
const isAccountFailed = account => {
  const { taskState } = account
  // 只有taskState=0时显示失败原因
  return taskState === ACCOUNT_TASK_STATE.FAILED
}

// 获取失败原因展开状态
const isFailureReasonExpanded = account => {
  if (!account || !account.step1Login) return false
  return expandedFailureReasons.get(account.step1Login) || false
}

// 切换失败原因展开状态
const toggleFailureReason = account => {
  if (!account || !account.step1Login) return
  const currentState = expandedFailureReasons.get(account.step1Login) || false
  expandedFailureReasons.set(account.step1Login, !currentState)
}

// 判断是否需要显示Learn More按钮
const shouldShowLearnMore = account => {
  if (!account || !account.failReason) return false
  // 通过创建临时元素来检测文本是否会超出一行
  // 这里简化为根据字符长度判断，实际项目中可以使用更精确的方法
  return account.failReason.length > 80
}

// 获取显示的失败原因文本
const getDisplayFailureReason = account => {
  if (!account || !account.failReason) return ''

  // 总是返回完整文本，截断通过CSS处理
  return account.failReason
}

// 获取账户列表
onMounted(async () => {
  try {
    const data = await accountListV2Store.fetchAccountListV2()

    // 初始化倒计时
    initializeCountdowns(data)

    // 启动倒计时定时器
    startCountdownTimer()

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

// 组件卸载时清理定时器
onUnmounted(() => {
  stopCountdownTimer()
})

// 处理修改密码事件
const handleChangePassword = type => {
  console.log('handleChangePassword', type)
}

// 复活相关的方法
const handleResetAccount = account => {
  console.log('account: ', account)
  currentResetAccount.value = account
  showResetDialog.value = true
}

const handleResetConfirm = async () => {
  if (resetLoading.value || !currentResetAccount.value) return

  try {
    resetLoading.value = true

    const response = await resetAccountApi({
      ftmoChallengeOrderId: currentResetAccount.value.ftmoChallengeOrderId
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
    console.error('Reset account failed:', error)
    ElMessage.error(error.message || 'Reset failed')
  } finally {
    resetLoading.value = false
  }
}

const handleResetCancel = () => {
  showResetDialog.value = false
  currentResetAccount.value = null
}

// 处理支付弹窗确认
const handlePayLaterBuyNowConfirm = () => {
  showPayLaterBuyNowDialog.value = false
}

// 处理支付弹窗取消
const handlePayLaterBuyNowCancel = () => {
  showPayLaterBuyNowDialog.value = false
}
</script>

<style lang="scss" scoped>
.pc-account-list-v2 {
  font-family: Poppins;

  * {
    font-family: Poppins;
  }

  .account-card {
    margin-bottom: 16px;
    padding: 32px 27px;
    overflow: hidden;
    transition: all 0.3s ease;
    border: none;
    border-radius: 4px;
    background: #1f242e;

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
      position: relative;
      padding: 0;
    }

    // 时间倒计时区域样式 - 移到卡片顶部
    .time-left-container {
      position: absolute;
      top: -32px;
      left: -27px;
      z-index: 10;
      display: flex;
      align-items: center;
      width: 283px;
      height: 27px;
      padding: 4px 8px;
      border-radius: 6px;
      background-position: center;
      background-size: contain;
      background-repeat: no-repeat;

      &.time-left-blue {
        background-image: url('@/assets/images/account/challenge-time-left_blue_pc.png');

        .time-number-box {
          background: #3b76ec !important;
        }
      }

      &.time-left-orange {
        background-image: url('@/assets/images/account/challenge-time-left_orange_pc.png');

        .time-number-box {
          background: #ed9727 !important;
        }
      }

      &.time-left-red {
        background-image: url('@/assets/images/account/challenge-time-left_red_pc.png');

        .time-number-box {
          background: #f44335 !important;
        }
      }

      .time-left-content {
        display: flex;
        align-items: center;
        color: #fff;
        font-size: 14px;
        font-weight: 400;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;

        .time-left-label {
          margin-right: 8px;
        }

        .time-display {
          display: flex;
          align-items: center;
          gap: 4px;

          .time-number-box {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 24px;
            height: 22px;
            border-radius: 2px;
            background: #3b76ec;
            color: #fff;
            font-size: 14px;
            font-weight: 500;
          }

          .time-unit {
            color: #fff;
            font-size: 14px;
            font-weight: 500;
          }
        }
      }
    }

    .card-main-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin: 0 0 20px;

      .left-content {
        flex: 1;
        min-width: 200px;
      }

      .right-actions {
        margin-left: 16px;
      }
    }

    .login-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      color: #fff;
      font-size: 20px;
      font-weight: 600;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
      gap: 16px;

      .login-info {
        display: flex;
        align-items: center;
        gap: 4px;

        .login-label {
        }

        .login-value {
        }
      }

      .payment-method-container {
        position: relative;
        display: inline-flex;
        height: 20.5px;
        margin: -4px 0 0;
      }

      .payment-method-bg {
        position: absolute;
        top: 0;
        left: 0;
        height: 20.5px;
        background-size: contain;
        background-repeat: no-repeat;
        background-position: left center;

        &.climber-bg {
          width: 117px;
          background-image: url('@/assets/images/account/tag-climber-account.png');
        }

        &.standard-bg {
          width: 127px;
          background-image: url('@/assets/images/account/tag-standard-account.png');
        }

        &.withdrawable-trial-bg {
          width: 176px;
          background-image: url('@/assets/images/account/tag-withdrawable-trial-account.png');
        }
      }

      .payment-method-text {
        position: relative;
        z-index: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 20.5px;
        font-size: 12px;
        font-weight: 500;
        text-align: center;
        white-space: nowrap;
        font-style: italic;
        line-height: 1; /* 12.613px */
        letter-spacing: -0.562px;
        text-transform: capitalize;

        &.climber-text {
          padding: 7px 0 0 16px;
          background: linear-gradient(238deg, #1f120b 4.4%, #9f5f3b 30.44%, #341809 52.28%);
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }

        &.standard-text {
          padding: 6px 0 0 16px;
          background: linear-gradient(269deg, #20496a -11.57%, #4cafff 61.89%, #20496a 81.6%);
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }

        &.withdrawable-trial-text {
          padding: 8px 0 0 16px;
          background: linear-gradient(269deg, #34206a -11.57%, #7c4cff 61.89%, #34206a 81.6%);
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }
      }

      // 重置账户标签样式
      .reset-account-tag {
        position: relative;
        display: inline-flex;
        width: 150px;
        height: 20.5px;
        margin: 2px 0 0;

        .reset-account-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 20.5px;
          background-image: url('@/assets/images/account/tag-reset-account.png');
          background-size: contain;
          background-repeat: no-repeat;
          background-position: left center;
        }

        .reset-account-text {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          background: linear-gradient(180deg, #0e3583 25.34%, #3779ff 52.47%);
          font-family: Poppins;
          font-size: 12px;
          font-weight: 500;

          // text-shadow: 0.36px 0 0.72px rgb(176 202 255 / 89%);
          font-style: italic;
          line-height: normal;
          text-transform: capitalize;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      }
    }

    .failure-reason-container {
      width: 100%;
      margin: 10px 0 0;

      .failure-reason-item {
        position: relative;
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        border-radius: 4px;
        color: $primary-light-blue;
        font-size: 14px;
        font-weight: 400;
        word-wrap: break-word;
        word-break: break-word;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;

        .warning-icon {
          margin: 3px 0 0;
          color: #c34949;
          font-size: 14px;
          flex-shrink: 0;
        }

        .failure-reason-label {
        }

        .failure-reason-text {
          flex: 1;

          &.single-line {
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;

            // -webkit-line-clamp: 2;
            // -webkit-box-orient: vertical;
            // display: -webkit-box;
          }

          &.multi-line {
            white-space: normal;
          }
        }

        .learn-more-link {
          color: #4096ff;
          font-size: 14px;
          cursor: pointer;
          text-decoration: underline;
          white-space: nowrap;
          margin-left: 4px;
          flex-shrink: 0;
          transition: color 0.3s ease;

          &:hover {
            color: #1890ff;
          }
        }
      }
    }

    .info-row {
      display: flex;
      flex-wrap: wrap;
      margin-bottom: 16px;
      color: #333;
      gap: 16px 150px; /* 垂直间距 水平间距 */

      .info-item {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        width: 200px;
      }

      .info-label {
        color: $primary-light-blue;
        font-size: 14px;
        font-weight: 400;
        margin-right: 6px;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;
      }

      .info-value {
        color: #fff;
        font-size: 14px;
        font-weight: 600;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;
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
        margin-bottom: 0;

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
            // color: #057487;
            // font-weight: bold;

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
      border-bottom: 1px solid rgb(255 255 255 / 10%);
      margin: 20px 0 10px;
    }

    .right-actions {
      .main-action-buttons {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 8px;

        // max-width: 600px;

        .action-btn {
          width: 180px;
          height: 46px;
          margin: 0;
          background: transparent;
          color: #fff;
          font-family: Poppins;
          font-size: 14px;
          font-weight: 500;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;
          letter-spacing: normal;
          border: 1px solid #fff;
          border-radius: 8px;

          &:hover,
          &:focus,
          &:active {
            opacity: 0.8;
          }
        }

        .el-button {
          &:hover {
            opacity: 0.8;
          }
        }

        .btn-trading {
          border-radius: 8px;
        }

        .btn-login {
          background: #fff;
          color: $primary-color-pc;
        }
      }

      .action-flow-btn {
        width: 180px;

        &:hover,
        &:focus,
        &:active {
          opacity: 0.8 !important;
        }

        :deep(.text-wrapper) {
          color: #fff;
          font-size: 14px;
          font-style: normal;
          font-weight: 500;
          line-height: normal;
          text-transform: capitalize;
          letter-spacing: normal;
          text-shadow: none;
        }
      }

      // Reset按钮容器样式
      .reset-button-container {
        position: relative;
        display: inline-block;

        .reset-price-badge {
          position: absolute;
          top: -10px;
          left: 0;
          z-index: 10;
          width: 79px;
          height: 34px;
          pointer-events: none;

          svg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
          }

          .badge-text {
            position: absolute;
            top: 50%;
            left: 50%;
            margin: -4px 0 0 -2px;
            color: #fff;
            font-size: 12px;
            font-weight: 400;
            text-align: center;
            transform: translate(-50%, -50%);
            white-space: nowrap;
            letter-spacing: -0.2px;
            font-style: normal;
            line-height: normal;
            text-transform: capitalize;
          }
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
