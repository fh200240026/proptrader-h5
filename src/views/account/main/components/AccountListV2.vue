<template>
  <div class="account-list-v2">
    <!-- 账户列表标题和筛选器 -->
    <div class="header">
      <h2 class="title">{{ t('ACCOUNT_LIST.TITLE') }}</h2>
      <div v-touch class="filter" @click="showFilterSheet = true">
        <span>{{ currentFilterText }}</span>
        <van-icon name="arrow-down" />
      </div>
    </div>

    <!-- 账户卡片列表 -->
    <div class="list-container" v-loading="accountListLoading" v-no-data="noAccountListData">
      <div
        v-for="(account, index) in filteredAccounts"
        :key="account.step + account.step1Login + index"
        class="account-card"
        :class="{
          normal: account.type === ACCOUNT_TYPE_METHOD.PROP_TRADER,
          free: account.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT,
          'pay-later': account.type === ACCOUNT_TYPE_METHOD.PAY_LATER_ACCOUNT
        }"
      >
        <!-- 步骤TAB栏 - 现在移到每个账户卡片内部 -->
        <div class="step-tabs">
          <div
            v-if="account.challengeType !== 3"
            class="tab-item"
            :class="{
              active: getActiveCardTab(account) === 1,
              success: isStepCompleted(account, 1),
              fail: isStepFailed(account, 1),
              ongoing: isStepOngoing(account, 1),
              'not-started': isStepNotStarted(account, 1)
            }"
            @click="handleCardTabChange(account, 1)"
          >
            <!-- 显示状态标签和文字 -->
            <div
              class="tab-content"
              :class="{
                'has-icon':
                  getActiveCardTab(account) !== 1 &&
                  !isStepCompleted(account, 1) &&
                  !isStepFailed(account, 1) &&
                  !isStepOngoing(account, 1)
              }"
            >
              <!-- 状态标签 -->
              <div
                v-if="
                  isStepCompleted(account, 1) ||
                  isStepFailed(account, 1) ||
                  isStepOngoing(account, 1)
                "
                class="status-label"
                :class="{
                  'success-label': isStepCompleted(account, 1),
                  'fail-label': isStepFailed(account, 1),
                  'ongoing-label': isStepOngoing(account, 1)
                }"
              >
                <span v-if="isStepCompleted(account, 1)">{{
                  t('ACCOUNT_LIST.STATUS.SUCCESS')
                }}</span>
                <span v-else-if="isStepFailed(account, 1)">{{
                  t('ACCOUNT_LIST.STATUS.FAILED')
                }}</span>
                <span v-else-if="isStepOngoing(account, 1)">{{
                  t('ACCOUNT_LIST.STATUS.ONGOING')
                }}</span>
              </div>

              <!-- 未激活的步骤显示图标（仅在没有状态标签时显示） -->
              <div
                class="status-icon"
                v-if="
                  getActiveCardTab(account) !== 1 &&
                  !isStepCompleted(account, 1) &&
                  !isStepFailed(account, 1) &&
                  !isStepOngoing(account, 1)
                "
              >
                <img src="@/assets/images/step-not-started_white@2x.png" alt="not started" />
              </div>

              <div class="step-text" :class="{ 'active-step': getActiveCardTab(account) === 1 }">
                {{ getStepTabText(account, 1) }}
              </div>
            </div>
          </div>
          <!-- 只在两步挑战时显示Step 2标签 -->
          <div
            v-if="account.challengeType !== 1 && account.challengeType !== 3"
            class="tab-item"
            :class="{
              active: getActiveCardTab(account) === 2,
              success: isStepCompleted(account, 2),
              fail: isStepFailed(account, 2),
              ongoing: isStepOngoing(account, 2),
              'not-started': isStepNotStarted(account, 2),
              disabled: !canNavigateToStep(account, 2)
            }"
            @click="canNavigateToStep(account, 2) && handleCardTabChange(account, 2)"
          >
            <!-- 显示状态标签和文字 -->
            <div
              class="tab-content"
              :class="{
                'has-icon':
                  getActiveCardTab(account) !== 2 &&
                  !isStepCompleted(account, 2) &&
                  !isStepFailed(account, 2) &&
                  !isStepOngoing(account, 2)
              }"
            >
              <!-- 状态标签 -->
              <div
                v-if="
                  isStepCompleted(account, 2) ||
                  isStepFailed(account, 2) ||
                  isStepOngoing(account, 2)
                "
                class="status-label"
                :class="{
                  'success-label': isStepCompleted(account, 2),
                  'fail-label': isStepFailed(account, 2),
                  'ongoing-label': isStepOngoing(account, 2)
                }"
              >
                <span v-if="isStepCompleted(account, 2)">{{
                  t('ACCOUNT_LIST.STATUS.SUCCESS')
                }}</span>
                <span v-else-if="isStepFailed(account, 2)">{{
                  t('ACCOUNT_LIST.STATUS.FAILED')
                }}</span>
                <span v-else-if="isStepOngoing(account, 2)">{{
                  t('ACCOUNT_LIST.STATUS.ONGOING')
                }}</span>
              </div>

              <!-- 未激活的步骤显示图标（仅在没有状态标签时显示） -->
              <div
                class="status-icon"
                v-if="
                  getActiveCardTab(account) !== 2 &&
                  !isStepCompleted(account, 2) &&
                  !isStepFailed(account, 2) &&
                  !isStepOngoing(account, 2)
                "
              >
                <img src="@/assets/images/step-not-started_white@2x.png" alt="not started" />
              </div>

              <div class="step-text" :class="{ 'active-step': getActiveCardTab(account) === 2 }">
                {{ getStepTabText(account, 2) }}
              </div>
            </div>
          </div>
          <div
            class="tab-item"
            :class="{
              active: getActiveCardTab(account) === 3,
              success: isStepCompleted(account, 3),
              fail: isStepFailed(account, 3),
              ongoing: isStepOngoing(account, 3),
              'not-started': isStepNotStarted(account, 3),
              disabled: !canNavigateToStep(account, 3)
            }"
            @click="canNavigateToStep(account, 3) && handleCardTabChange(account, 3)"
          >
            <!-- 显示状态标签和文字 -->
            <div
              class="tab-content"
              :class="{
                'has-icon':
                  getActiveCardTab(account) !== 3 &&
                  !isStepCompleted(account, 3) &&
                  !isStepFailed(account, 3) &&
                  !isStepOngoing(account, 3)
              }"
            >
              <!-- 状态标签 -->
              <div
                v-if="
                  isStepCompleted(account, 3) ||
                  isStepFailed(account, 3) ||
                  isStepOngoing(account, 3)
                "
                class="status-label"
                :class="{
                  'success-label': isStepCompleted(account, 3),
                  'fail-label': isStepFailed(account, 3),
                  'ongoing-label': isStepOngoing(account, 3)
                }"
              >
                <span v-if="isStepCompleted(account, 3)">{{
                  t('ACCOUNT_LIST.STATUS.SUCCESS')
                }}</span>
                <span v-else-if="isStepFailed(account, 3)">{{
                  t('ACCOUNT_LIST.STATUS.FAILED')
                }}</span>
                <span v-else-if="isStepOngoing(account, 3)">{{
                  t('ACCOUNT_LIST.STATUS.ONGOING')
                }}</span>
              </div>

              <!-- 未激活的步骤显示图标（仅在没有状态标签时显示） -->
              <div
                class="status-icon"
                v-if="
                  getActiveCardTab(account) !== 3 &&
                  !isStepCompleted(account, 3) &&
                  !isStepFailed(account, 3) &&
                  !isStepOngoing(account, 3)
                "
              >
                <img src="@/assets/images/step-not-started_white@2x.png" alt="not started" />
              </div>

              <div class="step-text" :class="{ 'active-step': getActiveCardTab(account) === 3 }">
                {{ getStepTabText(account, 3) }}
              </div>
            </div>
          </div>
        </div>

        <!-- 账户信息 -->
        <div class="account-card-content">
          <div class="info-row">
            <div class="info-item">
              <span class="label">{{ t('ACCOUNT_LIST.LABELS.METHOD') }}</span>
              <!-- <span class="label"
                >{{ t('ACCOUNT_LIST.LABELS.METHOD') }} {{ getActiveStepLogin(account) }}</span
              > -->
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
          </div>

          <div class="info-row">
            <div class="info-item">
              <span class="label">{{ t('ACCOUNT_LIST.LABELS.BALANCE') }}</span>
              <span class="value">${{ account.balance }}</span>
            </div>
            <div class="info-item">
              <span class="label">{{ t('ACCOUNT_LIST.LABELS.CHALLENGE_TYPE') }}</span>
              <span class="value">{{
                Number(account.challengeType) === 1
                  ? t('HOME.ACCOUNTSIZE.ONE_STEP')
                  : Number(account.challengeType) === 3
                    ? t('HOME.ACCOUNTSIZE.INSTANT')
                    : t('HOME.ACCOUNTSIZE.TWO_STEP')
              }}</span>
            </div>
          </div>

          <!-- 分隔线 -->
          <div class="divider-line"></div>

          <!-- 根据当前显示的步骤显示相应的目标信息 -->
          <div class="trading-goals">
            <!-- 简化布局，直接展示目标数值，没有进度条 -->
            <div class="trading-goals-container">
              <div class="goals-column">
                <div class="goal-box" v-if="getActiveCardTab(account) !== 3">
                  <div class="goal-header">
                    <span class="goal-title">{{ t('ACCOUNT_LIST.GOALS.PROFIT') }}</span>
                    <img
                      src="@/assets/images/home/home-info-tip@2x.png"
                      class="info-icon"
                      :class="{ disabled: showInfoLoading }"
                      @click.stop="showInfoDialog('profitTarget', account)"
                    />
                  </div>
                  <div class="goal-value profit">
                    <template v-if="getActiveStepTarget(account) === 'N/A'">{{
                      getActiveStepTarget(account)
                    }}</template>
                    <template v-else>$ {{ getActiveStepTarget(account) }}</template>
                  </div>
                </div>
                <div class="goal-box">
                  <div class="goal-header">
                    <span class="goal-title">{{ t('ACCOUNT_LIST.GOALS.MAX_DAILY_LOSS') }}</span>
                    <img
                      src="@/assets/images/home/home-info-tip@2x.png"
                      class="info-icon"
                      :class="{ disabled: showInfoLoading }"
                      @click.stop="showInfoDialog('maxDailyLoss', account)"
                    />
                  </div>
                  <div class="goal-value loss">$ {{ getActiveStepMaxDailyLoss(account) }}</div>
                </div>
              </div>
              <div class="goals-column">
                <div class="goal-box" v-if="getActiveCardTab(account) !== 3">
                  <div class="goal-header">
                    <span class="goal-title">{{ t('ACCOUNT_LIST.GOALS.MIN_TRADING_DAYS') }}</span>
                    <img
                      src="@/assets/images/home/home-info-tip@2x.png"
                      class="info-icon"
                      :class="{ disabled: showInfoLoading }"
                      @click.stop="showInfoDialog('minTradingDays', account)"
                    />
                  </div>
                  <div class="goal-value days">{{ getActiveStepMinTradeDays(account) }}</div>
                </div>
                <div class="goal-box">
                  <div class="goal-header">
                    <span class="goal-title">{{ t('ACCOUNT_LIST.GOALS.MAX_LOSS') }}</span>
                    <img
                      src="@/assets/images/home/home-info-tip@2x.png"
                      class="info-icon"
                      :class="{ disabled: showInfoLoading }"
                      @click.stop="showInfoDialog('maxTotalLoss', account)"
                    />
                  </div>
                  <div class="goal-value loss">$ {{ getActiveStepMaxLoss(account) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="button-group">
          <!-- 操作按钮 -->
          <div class="action-btn-group">
            <!-- <van-button
              class="action-btn primary-btn"
              :class="{ disabled: getCredentialsLoading(account) }"
              :loading="getCredentialsLoading(account)"
              :disabled="getCredentialsLoading(account)"
              @click="handleAction('credentials', account)"
              >{{ t('ACCOUNT_LIST.BUTTONS.LOGIN_INFO') }}</van-button
            > -->
            <FlowButton
              :text="t('ACCOUNT_LIST.BUTTONS.LOGIN_INFO')"
              :loading="getCredentialsLoading(account)"
              :disabled="getCredentialsLoading(account)"
              wrapperColor="#5062ca"
              minHeight="32px"
              @mousemove="handleActionButtonMouseMove"
              @mouseleave="handleMouseLeave"
              @click="handleAction('credentials', account)"
            />

            <van-button
              class="action-btn"
              :class="{ disabled: actionLoading }"
              :loading="actionLoading"
              :disabled="actionLoading"
              @click="handleAction('detail', account)"
              >{{ t('ACCOUNT_LIST.BUTTONS.DETAIL') }}</van-button
            >
          </div>

          <!-- 证书按钮 -->
          <van-button
            v-if="
              account.challengeType !== 3 &&
              getActiveCardTab(account) !== 3 &&
              isCertificateEnabled(account, getActiveCardTab(account))
            "
            class="action-btn certificate-btn"
            @click="handleAction('certificate', account, getActiveCardTab(account))"
          >
            {{ t('ACCOUNT_LIST.BUTTONS.CERTIFICATE') }}
          </van-button>

          <!-- 复活按钮 - 移到证书按钮位置 -->
          <van-button
            v-if="account.isCanReset === 1 && account.taskState === ACCOUNT_TASK_STATE.FAILED"
            class="action-btn reset-btn"
            @click="handleResetAccount(account)"
          >
            {{ t('RESET_ACCOUNT.RESET') }}
          </van-button>

          <!-- 进入下一阶段按钮 -->
          <van-button
            v-if="showNextLevelButton(account)"
            class="next-level-button"
            :loading="getNextLevelLoading(account)"
            :disabled="getNextLevelLoading(account)"
            @click="handleNextLevel(account)"
          >
            {{ getNextLevelButtonText(account) }}
          </van-button>
        </div>
      </div>
    </div>

    <!-- 筛选动作面板 -->
    <bottom-action-sheet
      teleport="body"
      v-model="showFilterSheet"
      :options="filterOptions"
      @select="handleFilterSelect"
      :selected-value="filterValue"
    />

    <!-- 登录凭证弹窗 -->
    <login-credentials-dialog
      v-model="showCredentialsDialog"
      :login="getLoginForCredentials(currentAccount)"
      :account="currentAccount"
      :credentials-data="credentialsData"
    />

    <!-- 免费账户问答弹窗 -->
    <!-- <free-account-quiz-dialog
      v-model="showFreeAccountQuizDialog"
      :login="getLoginForCredentials(currentAccount)"
      @quiz-passed="handleQuizPassed"
    /> -->

    <!-- 信息弹窗 -->
    <info-dialog-type2
      v-model="dialogVisible"
      :title="currentDialog?.title"
      :message="currentDialog?.message"
      :type="dialogConfig.type"
      :video-url="dialogConfig.videoUrl"
    >
      <div v-html="currentDialog?.message"></div>
    </info-dialog-type2>

    <!-- Fortex视频弹窗 -->
    <video-dialog
      v-model="showFortexVideoDialog"
      :video-url="fortexVideoUrl"
      :show-understood-button="true"
      @understood="handleFortexVideoUnderstood"
    />

    <!-- 支付弹窗 -->
    <pay-later-buy-now-dialog
      v-model="showPayLaterBuyNowDialog"
      :challenge-amount="challengeAmount"
      :ftmo-challenge-order-id="ftmoChallengeOrderId"
      @confirm="handlePayLaterBuyNowConfirm"
      @cancel="handlePayLaterBuyNowCancel"
    />

    <!-- 证书弹窗 -->
    <CertificateDialog
      v-model:visible="showCertificateDialog"
      :account="currentCertificateAccount"
      :stepNumber="currentCertificateStep"
      @close="showCertificateDialog = false"
    />

    <!-- 复活确认弹窗 -->
    <ResetAccountDialog
      v-model="showResetDialog"
      :account="currentResetAccount"
      :loading="resetLoading"
      @confirm="confirmResetAccount"
      @cancel="cancelResetAccount"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import { useAccountListV2Store } from '@/stores/account-list-v2'
import { storeToRefs } from 'pinia'
import LoginCredentialsDialog from '@/components/common/LoginCredentialsDialog.vue'
import FlowButton from '@/pc/components/common/FlowButton.vue'
import { ROUTES } from '@/constants/routes'
import { triggerPopup } from '@/utils/popup-event'
import { updatePopupApi } from '@/server/api/update-popup'
import { useI18n } from 'vue-i18n'
import { ACCOUNT_TASK_STATE, ACCOUNT_TYPE_METHOD } from '@/constants/enums'
import InfoDialogType2 from '@/components/common/InfoDialogType2.vue'
import PayLaterBuyNowDialog from '@/components/common/PayLaterBuyNowDialog.vue'
import { nextLevelApi } from '@/server/api/next-level'
import { showToast } from 'vant'
import CertificateDialog from '@/views/account/main/components/CertificateDialog.vue'
import { resetAccountApi } from '@/server/api/reset-account'
import { usePayOrderStore } from '@/stores/pay-order'
import ResetAccountDialog from '@/components/common/ResetAccountDialog.vue'
import { DIALOG_CONFIG } from '@/config/dialog-config'
import VideoDialog from '@/components/common/VideoDialog.vue'
import { getPasswordApi } from '@/server/api/get-password'

const accountListV2Store = useAccountListV2Store()
const { filteredAccounts, loading: accountListLoading } = storeToRefs(accountListV2Store)
const router = useRouter()
const route = useRoute()
const { t } = useI18n()
const payOrderStore = usePayOrderStore()

// 筛选相关
const filterOptions = [
  { label: t('ACCOUNT_LIST.FILTER.ALL'), value: 'all' },
  { label: t('ACCOUNT_LIST.FILTER.ONGOING'), value: ACCOUNT_TASK_STATE.ONGOING },
  { label: t('ACCOUNT_LIST.FILTER.UNCHALLENGED'), value: ACCOUNT_TASK_STATE.UNCHALLENGED }
]

const filterValue = ref('all')
const showFilterSheet = ref(false)

// 计算当前选中的筛选文本
const currentFilterText = computed(() => {
  const option = filterOptions.find(option => option.value === filterValue.value)
  return option ? option.label : t('ACCOUNT_LIST.FILTER.ALL')
})

// 每个账户卡片的当前激活Tab (使用对象存储每个账户的激活Tab)
const activeCardTabs = reactive({})

// 获取账户卡片的当前激活Tab
const getActiveCardTab = account => {
  if (!account) return 1 // 如果account为null，返回默认值1

  const accountKey = `${account.step1Login}_${account.step2Login}_${account.step3Login}`
  // 如果没有设置，默认显示账户当前所处步骤
  if (!activeCardTabs[accountKey]) {
    // Instant挑战时，直接显示第3步
    if (account.challengeType === 3) {
      activeCardTabs[accountKey] = 3
    }
    // 一步挑战的情况，如果当前步骤是2，显示为3(Final)
    else if (account.challengeType === 1 && account.step === 2) {
      activeCardTabs[accountKey] = 3
    } else {
      activeCardTabs[accountKey] = account.step || 1
    }
  }
  return activeCardTabs[accountKey]
}

// 处理账户卡片TAB切换
const handleCardTabChange = (account, step) => {
  const accountKey = `${account.step1Login}_${account.step2Login}_${account.step3Login}`
  // 对于一步挑战，如果点击了第2步则直接转到第3步(Final)
  if (account.challengeType === 1 && step === 2) {
    activeCardTabs[accountKey] = 3
  } else {
    activeCardTabs[accountKey] = step
  }
}

// 处理筛选选择
const handleFilterSelect = async option => {
  filterValue.value = option.value

  // 根据选择的筛选值获取数据
  if (option.value === 'all') {
    await accountListV2Store.fetchAccountListV2()
  } else {
    await accountListV2Store.fetchAccountListV2(option.value)
  }
}

// 按钮、弹窗相关
const actionLoading = ref(false)
const showCredentialsDialog = ref(false)
const showFreeAccountQuizDialog = ref(false)
const currentAccount = ref(null)
const credentialsData = ref(null) // 存储获取到的密码数据

// 弹窗相关数据
const dialogVisible = ref(false)
const currentDialog = ref(null)
const showInfoLoading = ref(false)

// 计算弹窗配置
const dialogConfig = computed(() => {
  if (!currentDialog.value?.type) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialog.value.type] || DIALOG_CONFIG.default
})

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

// 显示信息弹窗
const showInfoDialog = async (type, account) => {
  if (showInfoLoading.value) return

  try {
    showInfoLoading.value = true

    // 设置当前账户
    currentAccount.value = account

    // 获取激活的步骤
    const activeStep = account ? getActiveCardTab(account) : null

    // 基本的弹窗内容
    let dialogContent = {
      title: t(`TRADING_CONDITIONS_INFO.${type}.title`),
      message: t(`TRADING_CONDITIONS_INFO.${type}.message`)
    }

    // 如果是盈利目标的弹窗，且有当前账户信息
    if (type === 'profitTarget' && account) {
      // 获取目标利率和当前余额
      let targetRate = 0
      if (activeStep === 1) {
        targetRate = account.step1TargetRate || 0.1 // 默认10%
      } else if (activeStep === 2) {
        targetRate = account.step2TargetRate || 0.1 // 默认10%
      }

      // 用于计算目标金额的基准值
      const defaultTargetBalance = 100000 // 默认10万

      // 使用i18n的message_dynamic用于动态设置内容
      dialogContent = {
        title: t(`TRADING_CONDITIONS_INFO.${type}.title`),
        message: t(`TRADING_CONDITIONS_INFO.${type}.message_dynamic`, {
          targetRate: targetRate * 100,
          targetAmount: targetRate * defaultTargetBalance
        })
      }
    }
    // 如果是最小交易天数的弹窗，且有当前账户信息
    else if (type === 'minTradingDays' && account) {
      // 获取最小交易天数
      let minTradingDays = 4 // 默认值
      if (activeStep === 1) {
        minTradingDays = account.step1MinTradeDays || 4 // 默认4天
      } else if (activeStep === 2) {
        minTradingDays = account.step2MinTradeDays || 4 // 默认4天
      }

      // 使用i18n的message_dynamic用于动态设置内容
      dialogContent = {
        title: t(`TRADING_CONDITIONS_INFO.${type}.title`),
        message: t(`TRADING_CONDITIONS_INFO.${type}.message_dynamic`, {
          minTradingDays: minTradingDays
        })
      }
    }
    // 如果是最大每日损失的弹窗，且有当前账户信息
    else if (type === 'maxDailyLoss' && account) {
      // 获取最大每日损失率
      let maxDailyLossRate = 4 // 默认值
      if (activeStep === 1) {
        maxDailyLossRate = account.step1MaxDailyLossRate * 100
      } else if (activeStep === 2) {
        maxDailyLossRate = account.step2MaxDailyLossRate * 100
      } else if (activeStep === 3) {
        maxDailyLossRate = account.step3MaxDailyLossRate * 100
      }

      // 使用i18n的message_dynamic用于动态设置内容
      dialogContent = {
        title: t(`TRADING_CONDITIONS_INFO.${type}.title`),
        message: t(`TRADING_CONDITIONS_INFO.${type}.message_dynamic`, {
          maxDailyLossRate: maxDailyLossRate
        })
      }
    }
    // 如果是最大总损失的弹窗，且有当前账户信息
    else if (type === 'maxTotalLoss' && account) {
      // 获取最大总损失率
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

      // 使用i18n的message_dynamic用于动态设置内容
      dialogContent = {
        title: t(`TRADING_CONDITIONS_INFO.${type}.title`),
        message: t(`TRADING_CONDITIONS_INFO.${type}.message_dynamic`, {
          maxLossRate: (maxTotalLossRate * 100).toFixed(0),
          remainPercent: remainPercent,
          remainAmount: remainAmount
        })
      }
    }

    currentDialog.value = {
      ...dialogContent,
      type
    }
    dialogVisible.value = true
  } finally {
    showInfoLoading.value = false
  }
}

// 添加证书弹窗相关的状态
const showCertificateDialog = ref(false)
const currentCertificateAccount = ref(null)
const currentCertificateStep = ref(1)

// 复活相关的状态
const showResetDialog = ref(false)
const resetLoading = ref(false)
const currentResetAccount = ref(null)

// 处理按钮点击
const handleAction = async (type, account, stepNumber) => {
  if (actionLoading.value || !account) return

  currentAccount.value = account

  switch (type) {
    case 'credentials':
      if (getCredentialsLoading(account)) return // 防止重复点击

      try {
        setCredentialsLoading(account, true)

        // 统一获取登录信息和密码数据（所有账户类型都需要）
        const login = getLoginForCredentials(account)
        if (login) {
          try {
            const response = await getPasswordApi(login)
            credentialsData.value = response?.data || null

            // 如果是Fortex平台（tradePlatform=1），需要判断是否已观看过视频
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
      try {
        actionLoading.value = true
        // 获取当前选中的步骤
        const activeStep = getActiveCardTab(account)

        // 检查当前步骤是否已完成
        const isStepDone = isStepCompleted(account, activeStep)

        // 构建路由参数
        const routeParams = {
          name: ROUTES.ACCOUNT_DETAIL,
          params: { id: getLoginForDetail(account) }
        }

        // 如果步骤已完成，添加hideTraderChallenge参数
        if (isStepDone) {
          routeParams.query = { isStepDone: 'true' }
        }

        await router.push(routeParams)
      } catch (error) {
        console.error('Navigation failed:', error)
        showToast(t('ERRORS.ACCOUNT.FETCH_FAILED'))
      } finally {
        actionLoading.value = false
      }
      break
    case 'certificate':
      try {
        actionLoading.value = true
        // 判断是否可以获取证书
        if (isCertificateEnabled(account, stepNumber)) {
          // 打开证书弹窗
          currentCertificateAccount.value = account
          currentCertificateStep.value = stepNumber
          showCertificateDialog.value = true
        } else {
          // 证书不可用，显示提示
          showToast(t('CERTIFICATE.ERRORS.NOT_AVAILABLE'))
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

  // 使用当前选中的步骤来获取登录凭证
  const activeTab = getActiveCardTab(account)
  return getLoginForTab(account, activeTab)
}

// 获取当前激活阶段的stepLogin
const getActiveStepLogin = account => {
  if (!account) return ''

  // 使用当前选中的步骤来获取登录凭证
  const activeTab = getActiveCardTab(account)
  return getLoginForTab(account, activeTab)
}

// 获取用于详情页的登录凭证
const getLoginForDetail = account => {
  if (!account) return ''

  // 使用当前选中的步骤来获取登录凭证
  const activeTab = getActiveCardTab(account)
  return getLoginForTab(account, activeTab)
}

// 问答通过后的处理
const handleQuizPassed = () => {
  // 关闭问答弹窗
  showFreeAccountQuizDialog.value = false
  // 显示凭证弹窗
  showCredentialsDialog.value = true
}

// 判断是否可以导航到指定步骤
const canNavigateToStep = (account, step) => {
  // 一步挑战没有步骤2
  if (step === 2 && account.challengeType === 1) {
    return false
  }

  if (step === 2) {
    // 需要有step2Login才可用
    return !!account.step2Login
  } else if (step === 3) {
    // 需要有step3Login才可用
    return !!account.step3Login
  }
  return true // 步骤1总是可用
}

// 判断特定账户的步骤是否已完成
const isStepCompleted = (account, stepNumber) => {
  const { taskState, step, challengeType } = account
  const isOnePhaseChallenge = challengeType === 1

  // 未挑战状态下，没有完成的步骤
  if (taskState === ACCOUNT_TASK_STATE.UNCHALLENGED) {
    if (step > 1 && stepNumber === 1) {
      return true
    }
    if (step > 2 && stepNumber === 2) {
      return true
    }
    return false
  }

  // 失败状态
  if (taskState === ACCOUNT_TASK_STATE.FAILED || taskState === ACCOUNT_TASK_STATE.CANCELED) {
    // 一步挑战
    if (isOnePhaseChallenge) {
      // step=2: 步骤1显示为Success，步骤2为Fail
      if (step === 3) {
        return stepNumber === 1
      }
    }
    // 两步/三步挑战
    else {
      // step=2: 步骤1为Success，步骤2为Fail
      if (step === 2) {
        return stepNumber === 1
      }
      // step=3: 步骤1和步骤2为Success，步骤3为Fail
      else if (step === 3) {
        return stepNumber < 3
      }
    }
  }

  // 进行中状态
  if (taskState === ACCOUNT_TASK_STATE.ONGOING) {
    // 一步挑战
    if (isOnePhaseChallenge) {
      // step=2: 步骤1为Success，步骤2为Ongoing
      if (step === 3) {
        return stepNumber === 1
      }
    }
    // 两步/三步挑战
    else {
      // step=2: 步骤1为Success，步骤2为Ongoing
      if (step === 2) {
        return stepNumber === 1
      }
      // step=3: 步骤1和步骤2为Success，步骤3为Ongoing
      else if (step === 3) {
        return stepNumber < 3
      }
    }
  }

  return false
}

// 判断特定账户的步骤是否进行中
const isStepOngoing = (account, stepNumber) => {
  const { taskState, step, challengeType } = account
  const isOnePhaseChallenge = challengeType === 1

  // 只有进行中状态才会有ongoing的步骤
  if (taskState !== ACCOUNT_TASK_STATE.ONGOING) {
    // 未挑战状态，步骤1为ongoing
    if (taskState === ACCOUNT_TASK_STATE.UNCHALLENGED && step === stepNumber) {
      return true
    }
    return false
  }

  // 一步挑战
  if (isOnePhaseChallenge) {
    // step=1: 步骤1为Ongoing，步骤2为Not Started
    if (step === 1) {
      return stepNumber === 1
    }
    // step=3: 步骤1为Success，步骤3为Ongoing
    else if (step === 3) {
      return stepNumber === 3
    }
  }
  // 两步/三步挑战
  else {
    // step=1: 步骤1为Ongoing，步骤2和步骤3为Not Started
    if (step === 1) {
      return stepNumber === 1
    }
    // step=2: 步骤1为Success，步骤2为Ongoing，步骤3为Not Started
    else if (step === 2) {
      return stepNumber === 2
    }
    // step=3: 步骤1和步骤2为Success，步骤3为Ongoing
    else if (step === 3) {
      return stepNumber === 3
    }
  }

  return false
}

// 判断特定账户的步骤是否失败
const isStepFailed = (account, stepNumber) => {
  const { taskState, step, challengeType } = account
  const isOnePhaseChallenge = challengeType === 1

  // 只有失败状态才会有失败的步骤
  if (taskState !== ACCOUNT_TASK_STATE.FAILED && taskState !== ACCOUNT_TASK_STATE.CANCELED) {
    return false
  }

  // 一步挑战
  if (isOnePhaseChallenge) {
    // step=1: 步骤1显示为Fail，步骤2为Not Started
    if (step === 1) {
      return stepNumber === 1
    }
    // step=3: 步骤1显示为Success，步骤3为Fail
    else if (step === 3) {
      return stepNumber === 3
    }
  }
  // 两步/三步挑战
  else {
    // step=1: 步骤1显示为Fail，步骤2和步骤3为Not Started
    if (step === 1) {
      return stepNumber === 1
    }
    // step=2: 步骤1显示为Success，步骤2为Fail，步骤3为Not Started
    else if (step === 2) {
      return stepNumber === 2
    }
    // step=3: 步骤1和步骤2显示为Success，步骤3为Fail
    else if (step === 3) {
      return stepNumber === 3
    }
  }

  return false
}

// 判断特定账户的步骤是否未开始
const isStepNotStarted = (account, stepNumber) => {
  return (
    !isStepCompleted(account, stepNumber) &&
    !isStepOngoing(account, stepNumber) &&
    !isStepFailed(account, stepNumber)
  )
}

// 获取当前激活步骤的目标利润
const getActiveStepTarget = account => {
  const activeStep = getActiveCardTab(account)
  if (activeStep === 1) {
    return account.step1Target
  } else if (activeStep === 2) {
    return account.step2Target
  }
  return 'N/A' // 第三阶段没有目标利润，返回N/A代替0
}

// 获取当前激活步骤的最大每日损失
const getActiveStepMaxDailyLoss = account => {
  const activeStep = getActiveCardTab(account)
  if (activeStep === 1) {
    return account.step1MaxDailyLoss
  } else if (activeStep === 2) {
    return account.step2MaxDailyLoss
  } else if (activeStep === 3) {
    return account.step3MaxDailyLoss
  }
  return 0
}

// 获取当前激活步骤的最大总损失
const getActiveStepMaxLoss = account => {
  const activeStep = getActiveCardTab(account)
  if (activeStep === 1) {
    return account.step1MaxLoss
  } else if (activeStep === 2) {
    return account.step2MaxLoss
  } else if (activeStep === 3) {
    return account.step3MaxLoss
  }
  return 0
}

// 获取当前激活步骤的最小交易天数
const getActiveStepMinTradeDays = account => {
  const activeStep = getActiveCardTab(account)
  if (activeStep === 1) {
    return account.step1MinTradeDays
  } else if (activeStep === 2) {
    return account.step2MinTradeDays
  }
  return 'N/A' // 第三阶段没有最小交易天数，返回N/A代替0
}

const noAccountListData = computed(() => {
  return !accountListLoading.value && filteredAccounts.value.length === 0
})

// 获取账户列表
onMounted(async () => {
  try {
    const data = await accountListV2Store.fetchAccountListV2()

    // 初始化每个账户的默认激活Tab
    data.forEach(account => {
      const accountKey = `${account.step1Login}_${account.step2Login}_${account.step3Login}`
      // Instant挑战时，直接显示第3步
      if (account.challengeType === 3) {
        activeCardTabs[accountKey] = 3
      } else {
        activeCardTabs[accountKey] = account.step || 1
      }
    })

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
  }
})

// 修改nextLevelLoading为Map结构，为每个账户独立保存loading状态
const nextLevelLoadingMap = reactive(new Map())
const showPayLaterBuyNowDialog = ref(false)
const challengeAmount = ref(0) // 默认值，将从API获取
const ftmoChallengeOrderId = ref(null)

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
    const login = getLoginForTab(account, getActiveCardTab(account))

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
      showToast(t('ERRORS.NEXT_LEVEL.NO_LOGIN_ID'))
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
      showToast(error.message || t('ERRORS.NEXT_LEVEL.FAILED'))
    }
  } finally {
    setNextLevelLoading(account, false)
  }
}

// 处理支付弹窗确认
const handlePayLaterBuyNowConfirm = () => {
  showPayLaterBuyNowDialog.value = false
}

// 处理支付弹窗取消
const handlePayLaterBuyNowCancel = () => {
  showPayLaterBuyNowDialog.value = false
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

const getStepTabText = (account, step) => {
  // 检查当前step是否是激活的步骤
  const isActive = getActiveCardTab(account) === step

  // 基本步骤文本
  let baseText = ''
  if (step === 1) baseText = t('ACCOUNT_LIST.TABS.STEP_1')
  else if (step === 2) baseText = t('ACCOUNT_LIST.TABS.STEP_2')
  else if (step === 3) baseText = t('ACCOUNT_LIST.TABS.FINAL')

  // 只有激活状态才添加后缀
  if (isActive) {
    if (step === 1) return baseText + ' ' + t('ACCOUNT_LIST.APPEND_TEXT.CHALLENGE')
    if (step === 2) return baseText + ' ' + t('ACCOUNT_LIST.APPEND_TEXT.EVALUATION')
    if (step === 3) return baseText + ' ' + t('ACCOUNT_LIST.APPEND_TEXT.PROP_TRADER')
  }

  // 非激活状态只显示基本文本
  return baseText
}

// 将showCertificateButton改名为isCertificateEnabled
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

// 复活相关的方法
const handleResetAccount = account => {
  currentResetAccount.value = account
  showResetDialog.value = true
}

const confirmResetAccount = async () => {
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
      name: ROUTES.PAY_ORDER,
      query: {
        from: 'reset',
        isReset: '1'
      }
    })
  } catch (error) {
    showToast(error.message)
  } finally {
    resetLoading.value = false
  }
}

const cancelResetAccount = () => {
  showResetDialog.value = false
  currentResetAccount.value = null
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
</script>

<style lang="scss" scoped>
.account-list-v2 {
  padding: 25px 20px;
  background: $bg-dark-1;
  font-family: $font-family-sf-ui-display;

  // 预加载但不重复声明字体
  &::after {
    position: absolute;
    z-index: -1;
    width: 0;
    height: 0;
    font-family: $font-family-alumnisans-bold;
    overflow: hidden;
    content: '';
  }

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .title {
      margin: 0;
      color: #fff;
      font-family: $font-family-bold;
      font-size: 18px;
    }

    .filter {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 107px;
      height: 30px;
      padding: 0 12px;
      background: rgb(255 255 255 / 5%);
      cursor: pointer;
      border-radius: 10px;
      border: 1px solid rgb(255 255 255 / 20%);

      span {
        color: #fff;
        font-size: 13px;
      }

      .van-icon {
        color: #fff;
        font-size: 12px;
        margin-left: auto;
      }
    }
  }

  .list-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .account-card {
    position: relative;
    width: 100%;
    margin: 0 auto;
    padding: 0 0 16px; /* 移除顶部padding，使TAB紧贴上边缘 */
    // background: rgb(255 255 255 / 5%);
    background: $bg-dark-3;
    border-radius: 12px;
    box-sizing: border-box;
    border: 1px solid rgb(255 255 255 / 10%);

    &::before {
      position: absolute;
      inset: 0;
      padding: 1px;
      content: '';
      mask-composite: xor;
      border-radius: 12px;
    }

    &.normal,
    &.free,
    &.pay-later {
      border: 1px solid rgb(255 255 255 / 10%);

      .value {
        font-weight: bold !important;
      }

      &::before {
        background: none;
      }

      .action-btn {
        background: rgb(255 255 255 / 10%);
      }
    }

    .step-tabs {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      width: 100%; /* 确保宽度100% */
      border-radius: 0; /* 移除圆角，使其紧贴card边缘 */
      margin-bottom: 15px;
      overflow: hidden;
      border-top-left-radius: 12px; /* 只保留顶部圆角 */
      border-top-right-radius: 12px;
      background: #1f222d;
      border-bottom: 1px solid rgb(255 255 255 / 10%);

      .tab-item {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        flex: 1; /* 默认等分空间 */
        height: 50px;
        padding: 2px 10px;
        background: transparent;
        color: rgb(255 255 255 / 60%);
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        border-right: 0.5px solid rgb(255 255 255 / 10%);

        &:first-child {
          border-top-left-radius: 12px;
        }

        &:last-child {
          border-top-right-radius: 12px;
          border-right: none; /* 最后一个标签不需要右边框 */
        }

        /* Tab内容容器 */
        .tab-content {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          width: 100%;
          height: 100%;
        }

        /* 状态标签样式 */
        .status-label {
          position: relative;
          display: flex;
          align-items: center;
          height: 20px;
          margin-bottom: 2px;
          padding: 4px 10px;
          color: #fff;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
          border-radius: 10px;

          &::before {
            content: '';
            display: inline-block;
            width: 6px;
            height: 6px;
            margin-right: 4px;
            border-radius: 50%;
            flex-shrink: 0;
            background-color: #fff;
          }
        }

        .success-label {
          background-color: #4caf50;
          color: #fff;

          // &::before {
          //   content: '✓';
          //   width: auto;
          //   height: auto;
          //   color: #fff;
          //   font-size: 10px;
          //   font-weight: bold;
          //   border-radius: 0;
          // }
        }

        .fail-label {
          background-color: #f44336;
          color: #fff;

          // background: #3b1113;
          // color: $error-color;

          // &::before {
          //   content: '✕';
          //   width: auto;
          //   height: auto;
          //   color: #fff;
          //   font-size: 10px;
          //   font-weight: bold;
          //   border-radius: 0;
          // }
        }

        .ongoing-label {
          background-color: #2196f3;
          color: #fff;

          &::before {
            background-color: #fff;
          }
        }

        /* 激活状态样式 */
        &.active {
          z-index: 2; /* 提高激活TAB的层级 */
          flex: 1.5; /* 激活状态的TAB更长 */
          background: rgb(255 255 255 / 8%);
          color: #fff;
          font-weight: bold;

          .tab-content {
            flex-direction: column !important;
            justify-content: center !important;
            align-items: flex-start !important;
          }
        }

        &.disabled {
          // opacity: 0.5;
          cursor: not-allowed;
        }

        .status-icon {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          width: 18px;
          height: 18px;
          margin-right: 6px;

          img {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }
        }

        .step-text {
          display: flex;
          align-items: center;
          height: 18px;
          color: #fff;
          font-size: 13px;
          font-weight: bold;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;

          &.active-step {
            line-height: 15px;
          }
        }

        /* 非激活状态下，使用默认垂直布局 */
        &:not(.active) {
          background: rgb(255 255 255 / 3%);

          .step-text {
            margin: 0;
            padding: 0;
          }
        }

        /* 当tab包含status-icon时，强制使用水平布局 */
        .tab-content.has-icon {
          flex-direction: row !important;
          align-items: center !important;
        }

        .tab-content .status-icon {
          margin-bottom: 0;
          margin-right: 6px;
        }

        .tab-content .status-icon + .step-text {
          margin-top: 0;
        }
      }
    }

    .account-card-content {
      padding: 0 20px; /* 添加内容部分的左右padding */
    }

    .info-row {
      position: relative;
      z-index: 1;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;

      &:not(:last-child) {
        margin-bottom: 12px;
      }

      &:first-child .info-item:first-child {
        width: 100%;
      }

      .info-item {
        display: flex;
        align-items: center;

        .label {
          color: #fff;
          font-size: 13px;
          font-weight: 800;
          line-height: normal;
        }

        .value {
          margin-left: 8px;
          color: #fff;
          font-size: 13px;
          font-weight: bold;
          line-height: normal;
        }
      }
    }

    .payment-method {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      background: rgb(255 255 255 / 10%);
      color: #fff;
      font-size: 13px;
      font-weight: 500;
      border-radius: 4px;
      margin-left: 8px;
      border: none;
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
        background: linear-gradient(180deg, #fdb739 0%, #f36d42 100%);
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

    .pay-later-method-container {
      position: relative;
      padding: 4px 10px;
      background: rgb(255 255 255 / 10%);
      color: #fff;
      font-size: 12px;
      font-weight: 500;
      text-align: center;
      border-radius: 4px;
      font-variation-settings: initial;
      background-clip: initial;
      -webkit-text-fill-color: initial;
      line-height: normal;
      text-transform: capitalize;
      letter-spacing: 0;
      overflow: initial;

      &::before {
        display: none;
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

    .trading-goals {
      position: relative;
      z-index: 1;

      .trading-goals-container {
        display: flex;
        justify-content: space-between;

        .goals-column {
          display: flex;
          flex-direction: column;
          flex: 1;
          max-width: 50%;

          &:first-child {
            margin-right: 10px;
          }
        }

        .goal-box {
          display: flex;
          flex-direction: column;
          flex: 1;

          &:nth-child(2) {
            margin-top: 12px;
          }

          .goal-header {
            display: flex;
            align-items: center;
            color: #fff;
            font-size: 13px;
            font-weight: 800;
            margin-bottom: 6px;
            white-space: nowrap;

            .goal-title {
              margin-right: 4px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }

            .info-icon {
              width: 12px;
              height: 15px;
              margin: 2px 0 0 2px;
              cursor: pointer;

              &:hover {
                opacity: 0.8;
              }

              &.disabled {
                opacity: 0.5;
                pointer-events: none;
              }
            }
          }

          .goal-value {
            color: #fff;
            font-size: 13px;
            font-weight: bold;

            &.profit {
              // color: #0ff0b3;
              color: $primary-color;
            }

            &.loss {
              // color: #fdb839;
              color: $primary-color;
            }

            &.days {
              // color: #0ff0b3;
              color: $primary-color;
            }
          }
        }
      }
    }

    .divider-line {
      width: 100%;
      border-top: 1px dashed rgb(255 255 255 / 20%);
      margin: 15px 0;
    }

    .button-group {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      width: 100%;
      padding: 0 20px;

      .action-btn-group {
        position: relative;
        z-index: 1;
        display: flex;
        justify-content: center;
        width: 100%;
        gap: 11px;
        margin-top: 15px;

        .action-btn {
          min-width: 80px;
          flex: 1;
          height: 36px;
          background: rgb(255 255 255 / 10%);
          color: #fff;
          font-family: $font-family-semibold;
          font-size: 13px;
          font-weight: 500;
          border: none;
          border-radius: 10px;
          line-height: normal;
          &.primary-btn {
            background: $primary-color;
            box-shadow: 0 0 10px 0 rgba($primary-color, 0.5);
          }
        }
      }

      .certificate-btn {
        display: flex;
        justify-content: center;
        width: 100%;
        height: 36px;
        margin: 0 auto;

        // background: transparent;
        background: #fff;
        color: $primary-color;
        font-family: $font-family-bold;
        font-size: 13px;
        font-weight: bold;
        margin-top: 15px;
        border-radius: 10px;
        border: 1px solid $primary-color;

        &:active {
          opacity: 0.9;
        }

        &.disabled {
          background: #ccc;
          color: #fff;
        }
      }

      // 添加复活按钮样式
      .reset-btn {
        display: flex;
        justify-content: center;
        width: 100%;
        height: 36px;
        margin: 0 auto;
        background: #fff;
        color: $primary-color;
        font-family: $font-family-bold;
        font-size: 13px;
        font-weight: bold;
        margin-top: 15px;
        border: none;
        border-radius: 10px;

        &:active {
          opacity: 0.9;
        }
      }

      .next-level-button {
        display: flex;
        justify-content: center;
        width: 100%;
        height: 36px;
        margin: 0 auto;
        background: #fff;
        color: $primary-color;
        font-family: $font-family-bold;
        font-size: 13px;
        font-weight: bold;
        margin-top: 15px;
        border: none;
        border-radius: 10px;

        &:active {
          opacity: 0.9;
        }

        &.disabled {
          background: #ccc;
        }
      }
    }
  }
}

.reset-dialog-content {
  .reset-info {
    text-align: center;

    p {
      margin: 10px 0;
      color: #333;
      font-size: 14px;
      line-height: 1.5;
    }

    .reset-price {
      color: #f15b44;
      font-size: 16px;
      font-weight: bold;
    }
  }
}
</style>

<style lang="scss">
// 全局样式：设置toast的z-index，防止被复活弹窗遮挡
.van-toast {
  z-index: 5000 !important;
}
</style>
