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
          'pay-later': account.type === ACCOUNT_TYPE_METHOD.PAY_LATER_ACCOUNT,
          'two-tabs-challenge': account.challengeType === 1,
          'single-tab-challenge': account.challengeType === 3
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
              <!-- <div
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
              </div> -->

              <!-- 未激活的步骤显示图标（仅在没有状态标签时显示） -->
              <!-- <div
                class="status-icon"
                v-if="
                  getActiveCardTab(account) !== 1 &&
                  !isStepCompleted(account, 1) &&
                  !isStepFailed(account, 1) &&
                  !isStepOngoing(account, 1)
                "
              >
                <img src="@/assets/images/step-not-started_white@2x.png" alt="not started" />
              </div> -->

              <div
                class="step-text"
                :class="{ 'active-step-text': getActiveCardTab(account) === 1 }"
              >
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
              <!-- <div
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
              </div> -->

              <!-- 未激活的步骤显示图标（仅在没有状态标签时显示） -->
              <!-- <div
                class="status-icon"
                v-if="
                  getActiveCardTab(account) !== 2 &&
                  !isStepCompleted(account, 2) &&
                  !isStepFailed(account, 2) &&
                  !isStepOngoing(account, 2)
                "
              >
                <img src="@/assets/images/step-not-started_white@2x.png" alt="not started" />
              </div> -->

              <div
                class="step-text"
                :class="{ 'active-step-text': getActiveCardTab(account) === 2 }"
              >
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
              <!-- <div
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
              </div> -->

              <!-- 未激活的步骤显示图标（仅在没有状态标签时显示） -->
              <!-- <div
                class="status-icon"
                v-if="
                  getActiveCardTab(account) !== 3 &&
                  !isStepCompleted(account, 3) &&
                  !isStepFailed(account, 3) &&
                  !isStepOngoing(account, 3)
                "
              >
                <img src="@/assets/images/step-not-started_white@2x.png" alt="not started" />
              </div> -->

              <div
                class="step-text"
                :class="{ 'active-step-text': getActiveCardTab(account) === 3 }"
              >
                {{ getStepTabText(account, 3) }}
              </div>
            </div>
          </div>
        </div>

        <!-- 账户信息 -->
        <div
          class="account-card-content-wrapper"
          :class="{ 'no-time-countdown': !getTimeLeftData(account).show }"
        >
          <!-- 重置账户标签 -->
          <div
            v-if="account.resetAccount === 1"
            class="reset-account-tag"
            :class="{
              'position-left': isLastStepActive(account) && !isSingleStepChallenge(account),
              'position-top-right': isSingleStepChallenge(account)
            }"
          >
            <div class="reset-account-bg"></div>
            <div class="reset-account-text">Reset Account</div>
          </div>

          <div class="account-card-content">
            <!-- 时间倒计时区域 -->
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
            <!-- Account Plan 和 Balance 行 -->
            <div class="info-row top-row">
              <div class="info-item">
                <span class="info-item-label">Account Plan</span>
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
              </div>
              <div class="info-item">
                <span class="info-item-label">Balance</span>
                <span class="info-item-value">${{ account.balance }}</span>
              </div>
            </div>

            <!-- Challenge State 和 Challenge Type 行 -->
            <div class="info-row">
              <div class="info-item">
                <span class="info-item-label">Challenge State</span>
                <span
                  class="info-item-value challenge-state"
                  :class="getChallengeStateClass(account)"
                >
                  {{ getChallengeStateText(account) }}
                </span>
              </div>
              <div class="info-item">
                <span class="info-item-label">Challenge Type</span>
                <span class="info-item-value">{{ getChallengeTypeText(account) }}</span>
              </div>
            </div>

            <!-- 失败原因（仅在失败状态时显示） -->
            <div v-if="isAccountFailed(account)" class="info-row">
              <div class="info-item failure-reason-item">
                <span class="info-item-label">Failure Reasons</span>
                <span class="info-item-value">
                  {{
                    account.failReason ||
                    'Challenge Period Expired Without Completing The Requirements Challenge...'
                  }}
                </span>
              </div>
            </div>

            <!-- 分隔线 -->
            <!-- <div class="divider-line"></div> -->

            <!-- 根据当前显示的步骤显示相应的目标信息 -->
            <!-- <div class="trading-goals">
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
            </div> -->
          </div>

          <div class="button-group">
            <!-- 操作按钮 -->
            <div class="action-btn-group">
              <van-button
                class="action-btn"
                :class="{ disabled: actionLoading }"
                :loading="actionLoading"
                :disabled="actionLoading"
                @click="handleAction('detail', account)"
                >{{ t('ACCOUNT_LIST.BUTTONS.DETAIL') }}</van-button
              >

              <van-button
                class="action-btn white-btn"
                :class="{ disabled: getCredentialsLoading(account) }"
                :loading="getCredentialsLoading(account)"
                :disabled="getCredentialsLoading(account)"
                @click="handleAction('credentials', account)"
                >{{ t('ACCOUNT_LIST.BUTTONS.LOGIN_INFO') }}</van-button
              >
            </div>

            <!-- 证书按钮 -->
            <van-button
              v-if="
                account.challengeType !== 3 &&
                getActiveCardTab(account) !== 3 &&
                isCertificateEnabled(account, getActiveCardTab(account))
              "
              class="action-btn white-btn"
              @click="handleAction('certificate', account, getActiveCardTab(account))"
            >
              {{ t('ACCOUNT_LIST.BUTTONS.CERTIFICATE') }}
            </van-button>

            <!-- Trading 按钮 -->
            <FlowButton
              v-if="
                account.isCanReset !== 1 &&
                (account.taskState === ACCOUNT_TASK_STATE.ONGOING ||
                  account.taskState === ACCOUNT_TASK_STATE.UNCHALLENGED)
              "
              :text="t('ACCOUNT_LIST.BUTTONS.TRADING')"
              :loading="getTradingLoading(account)"
              :disabled="getTradingLoading(account)"
              wrapperColor="#5062ca"
              minHeight="40px"
              :enableWhileHover="false"
              class="action-flow-btn"
              @click="handleAction('trading', account)"
            />

            <!-- Reset按钮容器 -->
            <!-- v-if="account.isCanReset === 1 && account.taskState === ACCOUNT_TASK_STATE.FAILED" -->
            <div
              v-if="account.isCanReset === 1 && account.taskState === ACCOUNT_TASK_STATE.FAILED"
              class="reset-button-container"
            >
              <FlowButton
                :text="t('RESET_ACCOUNT.RESET')"
                :loading="false"
                :disabled="false"
                wrapperColor="#5062ca"
                minHeight="40px"
                :enableWhileHover="false"
                class="action-flow-btn"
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
                    fill="url(#paint0_linear_mobile_reset)"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_mobile_reset"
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
              :text="getNextLevelButtonText(account)"
              :loading="getNextLevelLoading(account)"
              :disabled="getNextLevelLoading(account)"
              wrapperColor="#5062ca"
              minHeight="40px"
              :enableWhileHover="false"
              class="action-flow-btn"
              @click="handleNextLevel(account)"
            />
          </div>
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

    <!-- 复活确认弹窗 - 统一弹窗管理器 -->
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
import { ref, computed, onMounted, onUnmounted, reactive } from 'vue'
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
import ResetAccountDialog from '@/components/common/ResetDialog/index.vue'
// import ResetAccountDialog from './FreeAccountResetDialog.vue'
// import ResetAccountDialog from '@/components/common/ResetAccountDialog.vue'
import { DIALOG_CONFIG } from '@/config/dialog-config'
import VideoDialog from '@/components/common/VideoDialog.vue'
import { getPasswordApi } from '@/server/api/get-password'
import { trackType6 } from '@/server/api/save-event-tracking-log'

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
  let data
  if (option.value === 'all') {
    data = await accountListV2Store.fetchAccountListV2()
  } else {
    data = await accountListV2Store.fetchAccountListV2(option.value)
  }

  // 重新初始化倒计时
  if (data) {
    initializeCountdowns(data)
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
      // 添加用户中心>Accounts Overview>Detail埋点
      trackType6._trackAccountsDetail()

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
              showToast(t('ERRORS.TRADING.URL_NOT_AVAILABLE'))
            }
          } catch (error) {
            console.error('Failed to fetch trading URL:', error)
            showToast(t('ERRORS.TRADING.FETCH_FAILED'))
          }
        } else {
          showToast(t('ERRORS.TRADING.LOGIN_REQUIRED'))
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
  }
})

// 组件卸载时清理定时器
onUnmounted(() => {
  stopCountdownTimer()
})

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
      const data = await accountListV2Store.fetchAccountListV2()
      // 重新初始化倒计时
      if (data) {
        initializeCountdowns(data)
      }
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
  // if (isActive) {
  //   if (step === 1) return baseText + ' ' + t('ACCOUNT_LIST.APPEND_TEXT.CHALLENGE')
  //   if (step === 2) return baseText + ' ' + t('ACCOUNT_LIST.APPEND_TEXT.EVALUATION')
  //   if (step === 3) return baseText + ' ' + t('ACCOUNT_LIST.APPEND_TEXT.PROP_TRADER')
  // }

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
  console.log('account:handleResetAccount ', account)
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

// 获取Challenge Type的文本
const getChallengeTypeText = account => {
  const { challengeType } = account
  const typeNumber = Number(challengeType)

  switch (typeNumber) {
    case 1:
      return '1 Step'
    case 3:
      return 'Instant'
    case 4:
      return 'Climber'
    case 0:
    default:
      return '2 Step'
  }
}

// 获取Challenge State的文本
const getChallengeStateText = account => {
  // 获取当前激活的步骤
  const activeStep = getActiveCardTab(account)

  // 使用更精细的状态判断
  if (isStepCompleted(account, activeStep)) {
    return 'Success'
  } else if (isStepFailed(account, activeStep)) {
    return 'Failed'
  } else if (isStepOngoing(account, activeStep)) {
    return 'Ongoing'
  } else if (isStepNotStarted(account, activeStep)) {
    return 'Not Started'
  }

  // 兜底逻辑，基于整体任务状态
  const { taskState } = account
  switch (taskState) {
    case ACCOUNT_TASK_STATE.UNCHALLENGED:
      return 'Unchallenged'
    case ACCOUNT_TASK_STATE.ONGOING:
      return 'Ongoing'
    case ACCOUNT_TASK_STATE.FAILED:
    case ACCOUNT_TASK_STATE.CANCELED:
      return 'Failed'
    default:
      return 'Unknown'
  }
}

// 获取Challenge State的CSS类
const getChallengeStateClass = account => {
  // 获取当前激活的步骤
  const activeStep = getActiveCardTab(account)

  // 使用更精细的状态判断
  if (isStepCompleted(account, activeStep)) {
    return 'state-success'
  } else if (isStepFailed(account, activeStep)) {
    return 'state-failed'
  } else if (isStepOngoing(account, activeStep)) {
    return 'state-ongoing'
  } else if (isStepNotStarted(account, activeStep)) {
    return 'state-not-started'
  }

  // 兜底逻辑，基于整体任务状态
  const { taskState } = account
  switch (taskState) {
    case ACCOUNT_TASK_STATE.UNCHALLENGED:
      return 'state-unchallenged'
    case ACCOUNT_TASK_STATE.ONGOING:
      return 'state-ongoing'
    case ACCOUNT_TASK_STATE.FAILED:
    case ACCOUNT_TASK_STATE.CANCELED:
      return 'state-failed'
    default:
      return ''
  }
}

// 判断账户是否失败
const isAccountFailed = account => {
  const { taskState } = account
  // 只有taskState=0时显示失败原因
  return taskState === ACCOUNT_TASK_STATE.FAILED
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

// 判断是否是最后一个步骤标签栏激活
const isLastStepActive = account => {
  if (!account) return false

  const activeTab = getActiveCardTab(account)

  // 对于一步挑战（challengeType === 1），只有step 1和step 3(Final)
  if (account.challengeType === 1) {
    return activeTab === 3 // 最后一个是Final
  }
  // 对于Instant挑战（challengeType === 3），只有Final
  else if (account.challengeType === 3) {
    return true // 只有一个Final标签
  }
  // 对于两步挑战（challengeType === 2），有step 1, step 2, Final
  else {
    return activeTab === 3 // 最后一个是Final
  }
}

// 判断是否是单步骤挑战（只有一个步骤栏）
const isSingleStepChallenge = account => {
  if (!account) return false

  // Instant挑战只有一个Final步骤栏
  return account.challengeType === 3
}
</script>

<style lang="scss" scoped>
.account-list-v2 {
  padding: 0 14px 25px;
  background: $primary-color-background;
  font-family: Poppins;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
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

    // background: rgb(255 255 255 / 5%);
    box-sizing: border-box;

    // border: 1px solid rgb(255 255 255 / 10%);
    border-radius: 8px;

    // background: #212631;
    background: #141a24;

    // &::before {
    //   position: absolute;
    //   inset: 0;
    //   padding: 1px;
    //   content: '';
    //   mask-composite: xor;
    //   border-radius: 12px;
    // }

    &.normal,
    &.free,
    &.pay-later {
      // border: 1px solid rgb(255 255 255 / 10%);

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

    // 时间倒计时区域样式
    .time-left-container {
      position: absolute;
      top: 0; /* 调整位置到step-tabs下方 */
      left: 0;
      z-index: 5;
      width: 251px;
      height: 24px;
      border-radius: 6px;
      background-position: center;
      background-size: cover;
      background-repeat: no-repeat;

      &.time-left-blue {
        background-image: url('@/assets/images/account/challenge-time-left_blue.png');

        .time-number-box {
          background: #3b76ec !important; /* 蓝色方块 */
        }
      }

      &.time-left-orange {
        background-image: url('@/assets/images/account/challenge-time-left_orange.png');

        .time-number-box {
          background: #ed9727 !important; /* 橙色方块 */
        }
      }

      &.time-left-red {
        background-image: url('@/assets/images/account/challenge-time-left_red.png');

        .time-number-box {
          background: #f44335 !important; /* 红色方块 */
        }
      }

      .time-left-content {
        display: flex;
        align-items: center;
        width: 251px;
        height: 100%;
        padding: 0 8px;
        color: #fff;
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
        text-transform: capitalize;

        .time-left-label {
          margin-right: 4px;
        }

        .time-display {
          display: flex;
          align-items: center;
          gap: 2px;

          .time-number-box {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            width: 20px;
            height: 18px;
            padding: 0 2px;
            border-radius: 2px;
            background: #3b76ec;
            color: #fff;
            font-size: 12px;
            font-weight: 500;
            line-height: normal;
          }

          .time-unit {
            // margin: 0 2px;
            color: #fff;
            font-size: 12px;
            font-weight: 400;
          }
        }
      }
    }

    .step-tabs {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 0;
      display: flex;
      justify-content: flex-start;
      align-items: flex-end;
      width: 100%;
      height: 35px;
      padding: 0;
      border-radius: 6px 6px 0 0;

      // height: 30px;
      // background: transparent;

      background: #141a24;

      .tab-item {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        flex: 1;

        // width: 33.3%;
        height: 100%;
        background: #141a24;
        color: rgb(255 255 255 / 60%);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        border: none; /* 移除边框 */

        &:nth-child(1) {
          // width: 145px;
        }

        &:nth-child(2) {
          // width: 145px;
        }

        &:nth-child(3) {
          // width: 145px;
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

        /* 激活状态样式 - 使用SVG形状 */
        &.active {
          position: relative;
          z-index: 10; /* 提高激活TAB的层级 */
          justify-content: flex-start;

          // background: #212631;

          // flex: 1; /* 不参与flex布局 */

          // height: 51px; /* SVG高度 */
          // background: transparent; /* 清除默认背景 */
          color: #fff;
          font-weight: bold;
          border: none; /* 移除边框 */

          .step-text {
            color: #fff;
            font-size: 16px;
            font-weight: 600;
            font-style: normal;
            line-height: normal;
            text-transform: capitalize;
          }

          // /* 默认SVG背景 - 右侧阴影 (第一个tab) */
          &:nth-child(1)::before {
            position: absolute;
            top: -10px;
            left: -1px;
            z-index: -1;
            width: 145px;
            height: 51px;
            content: '';

            // background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='145' height='51' viewBox='0 0 145 51' fill='none'%3E%3Cg filter='url(%23filter0_d_2882_25352)'%3E%3Cpath d='M111.872 6C115.487 6 118.652 8.48986 119.595 11.979L126.399 39.0004C127.342 42.4896 130.531 45.0041 134.145 45.0042H1.02344L1 14.0664C1 9.64813 4.58172 6 9 6H111.872Z' fill='%23212631'/%3E%3C/g%3E%3Cdefs%3E%3Cfilter id='filter0_d_2882_25352' x='0.9' y='0.9' width='143.345' height='49.2039' filterUnits='userSpaceOnUse' color-interpolation-filters='sRGB'%3E%3CfeFlood flood-opacity='0' result='BackgroundImageFix'/%3E%3CfeColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' result='hardAlpha'/%3E%3CfeOffset dx='5'/%3E%3CfeGaussianBlur stdDeviation='2.55'/%3E%3CfeComposite in2='hardAlpha' operator='out'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.44 0'/%3E%3CfeBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow_2882_25352'/%3E%3CfeBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow_2882_25352' result='shape'/%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E");

            background-image: url('@/assets/images/account/step-tabs-3-1.png');
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;

            // filter: drop-shadow(5px 0 5.1px rgb(0 0 0 / 44%));
          }

          /* 中间tab - 双侧阴影 */
          &:nth-child(2)::before {
            content: '';
            position: absolute;
            top: -10px;
            left: 50%;
            transform: translateX(-50%);
            z-index: -1;
            width: 172px;
            height: 51px;

            // background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='172' height='51' viewBox='0 0 172 51' fill='none'%3E%3Cg filter='url(%23filter0_dd_2995_25341)'%3E%3Cpath d='M138.873 6C142.487 6 145.653 8.49033 146.596 11.9795L153.399 39C154.342 42.4892 157.532 45.0038 161.146 45.0039H11C14.6143 45.0038 17.8041 42.4892 18.7471 39L25.5508 11.9795C26.4939 8.49033 29.6591 6 33.2734 6H138.873Z' fill='%23212631'/%3E%3C/g%3E%3Cdefs%3E%3Cfilter id='filter0_dd_2995_25341' x='0.9' y='0.9' width='170.346' height='49.2039' filterUnits='userSpaceOnUse' color-interpolation-filters='sRGB'%3E%3CfeFlood flood-opacity='0' result='BackgroundImageFix'/%3E%3CfeColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' result='hardAlpha'/%3E%3CfeOffset dx='-5'/%3E%3CfeGaussianBlur stdDeviation='2.55'/%3E%3CfeComposite in2='hardAlpha' operator='out'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.44 0'/%3E%3CfeBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow_2995_25341'/%3E%3CfeColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' result='hardAlpha'/%3E%3CfeOffset dx='5'/%3E%3CfeGaussianBlur stdDeviation='2.55'/%3E%3CfeComposite in2='hardAlpha' operator='out'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.44 0'/%3E%3CfeBlend mode='normal' in2='effect1_dropShadow_2995_25341' result='effect2_dropShadow_2995_25341'/%3E%3CfeBlend mode='normal' in='SourceGraphic' in2='effect2_dropShadow_2995_25341' result='shape'/%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E");

            background-image: url('@/assets/images/account/step-tabs-3-2.png');
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;

            // filter: drop-shadow(-5px 0 5.1px rgb(0 0 0 / 44%))
            //   drop-shadow(5px 0 5.1px rgb(0 0 0 / 44%));
          }

          /* 最后一个tab - 左侧阴影 */
          &:nth-child(3)::before {
            position: absolute;
            top: -10px;
            right: 0;
            z-index: -1;
            width: 145px;
            height: 51px;
            content: '';

            // background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='145' height='51' viewBox='0 0 145 51' fill='none'%3E%3Cg filter='url(%23filter0_d_2990_25229)'%3E%3Cpath d='M33.2722 6C29.6579 6 26.4924 8.48986 25.5494 11.979L18.746 39.0004C17.803 42.4896 14.6134 45.0041 10.9991 45.0042H144.121L144.145 14.0664C144.145 9.64813 140.563 6 136.145 6H33.2722Z' fill='%23212631'/%3E%3C/g%3E%3Cdefs%3E%3Cfilter id='filter0_d_2990_25229' x='0.9' y='0.9' width='143.345' height='49.2039' filterUnits='userSpaceOnUse' color-interpolation-filters='sRGB'%3E%3CfeFlood flood-opacity='0' result='BackgroundImageFix'/%3E%3CfeColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' result='hardAlpha'/%3E%3CfeOffset dx='-5'/%3E%3CfeGaussianBlur stdDeviation='2.55'/%3E%3CfeComposite in2='hardAlpha' operator='out'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.44 0'/%3E%3CfeBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow_2990_25229'/%3E%3CfeBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow_2990_25229' result='shape'/%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E");
            background-image: url('@/assets/images/account/step-tabs-3-3.png');
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;

            // filter: drop-shadow(-5px 0 5.1px rgb(0 0 0 / 44%));
          }

          /* 调整宽度 */
          &:nth-child(1) {
            .step-text {
              margin-left: 5px;
            }
          }

          &:nth-child(2) {
            width: 172px;
          }

          &:nth-child(3) {
            width: 145px;

            .step-text {
              margin-right: 5px;
            }
          }

          .tab-content {
            position: relative;
            z-index: 1;
            flex-direction: column !important;
            justify-content: center !important;
            align-items: center !important;
            height: 100%;

            // padding: 8px 16px;
          }
        }

        &.disabled {
          // opacity: 0.5;
          cursor: not-allowed;

          .step-text {
            color: rgba($primary-light-blue, 0.3);
          }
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
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 100%;
          color: $primary-light-blue;
          font-size: 16px;
          font-weight: 400;
          text-align: center;

          // font-weight: bold;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;

          &.active-step-text {
            line-height: 15px;
          }
        }

        /* 非激活状态下，使用默认垂直布局 */
        &:not(.active) {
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

    .account-card-content-wrapper {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 100%;
      margin: 34px 0 0; /* 增加上边距为时间倒计时留空间 */
      padding: 24px 12px 16px; /* 添加内容部分的左右padding */
      background: #212631;
      border-radius: 8px;
      gap: 16px;

      &.no-time-countdown {
        .account-card-content {
          padding: 14px 16px;
        }
      }

      // 重置账户标签样式
      .reset-account-tag {
        position: absolute;
        top: 0;
        right: 0; // 默认右上角位置
        z-index: 10;
        display: inline-flex;
        width: 100px;
        height: 20px;

        &.position-left {
          right: auto;
          left: 0; // 最后一个步骤标签栏激活时显示在左上角
          .reset-account-bg {
            background-image: url('@/assets/images/account/tag-reset-account-left_mobile.png');
            background-size: contain;
            background-repeat: no-repeat;
            background-position: left center;
          }
        }

        &.position-top-right {
          top: -35px;
          right: 0; // 单步骤挑战时显示在步骤栏右上角的位置
        }

        .reset-account-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 20px;
          background-image: url('@/assets/images/account/tag-reset-account-right_mobile.png');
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
          font-size: 10px;
          font-weight: 500;
          font-style: italic;
          line-height: normal;
          text-transform: capitalize;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      }
    }

    .account-card-content {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      width: 100%;
      padding: 28px 16px 14px; /* 添加内容部分的左右padding */
      background: #2c313c;
      border-radius: 8px;
      gap: 16px;
    }

    &.two-tabs-challenge {
      .step-tabs .tab-item.active {
        &:nth-child(1) {
          width: 187.5px;

          &::before {
            width: 187.5px;
            background-image: url('@/assets/images/account/step-tabs-2-1.png');
          }

          .step-text {
            margin-left: -10px;
          }
        }

        &:nth-child(2) {
          width: 187.5px;

          &::before {
            right: 0;
            left: auto;
            width: 187.5px;
            background-image: url('@/assets/images/account/step-tabs-2-2.png');
            transform: none;
          }

          .step-text {
            margin-right: -10px;
          }
        }
      }
    }

    &.single-tab-challenge {
      .step-tabs .tab-item.active {
        &::before {
          display: none;
        }

        &:nth-child(1) {
          .step-text {
            justify-content: flex-start;
            text-align: left;
            margin-left: 30px;
          }
        }
      }
    }

    .info-row {
      position: relative;
      z-index: 1;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;

      &.top-row {
      }

      &.bottom-row {
      }

      .info-item {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        width: 48%; // 确保两列布局

        .info-item-label {
          color: $primary-light-blue;
          font-size: 14px;
          font-weight: 400;
          margin-right: 8px;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;
        }

        .info-item-value {
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;

          &.challenge-state {
            &.state-success {
              color: #16ad25; // 绿色表示成功
            }

            &.state-failed {
              color: #d00e0e; // 红色表示失败
            }

            &.state-ongoing {
              color: $primary-color; // 蓝色表示进行中
            }

            &.state-not-started {
              color: #9e9e9e; // 灰色表示未开始
            }

            &.state-unchallenged {
              color: #f88d00; // 橙色表示未挑战
            }
          }
        }

        // 失败原因特殊样式
        &.failure-reason-item {
          width: 100%; // 占满整行

          .info-item-value {
            margin-top: 4px;
            line-height: 1.4;
            word-wrap: break-word;
            word-break: break-all;
            white-space: normal; // 允许换行
            display: -webkit-box;
            -webkit-line-clamp: 2; // 限制显示2行
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }
      }
    }

    .payment-method-container {
      position: relative;
      display: inline-flex;
      height: 20.5px;
      margin: -2px 0 0;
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
        width: 98px;
        background-image: url('@/assets/images/account/tag-climber-account.png');
      }

      &.standard-bg {
        width: 105px;
        background-image: url('@/assets/images/account/tag-standard-account.png');
      }

      &.withdrawable-trial-bg {
        width: 145px;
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
      padding: 6px 0 0 14px;
      font-size: 10px;
      font-weight: 500;
      text-align: center;
      font-style: italic;
      line-height: 1;
      letter-spacing: -0.5px;
      text-transform: capitalize;
      white-space: nowrap;

      &.climber-text {
        padding: 6px 0 0 14px;
        background: linear-gradient(238deg, #1f120b 4.4%, #9f5f3b 30.44%, #341809 52.28%);
        background-clip: text;
        -webkit-text-fill-color: transparent;
        color: transparent;
      }

      &.standard-text {
        padding: 5px 0 0 14px;
        background: linear-gradient(269deg, #20496a -11.57%, #4cafff 61.89%, #20496a 81.6%);
        background-clip: text;
        -webkit-text-fill-color: transparent;
        color: transparent;
      }

      &.withdrawable-trial-text {
        padding: 6px 0 0 14px;
        background: linear-gradient(269deg, #34206a -11.57%, #7c4cff 61.89%, #34206a 81.6%);
        background-clip: text;
        -webkit-text-fill-color: transparent;
        color: transparent;
      }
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
      gap: 12px;
      color: #fff;
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: normal;
      text-transform: capitalize;

      .action-btn-group {
        position: relative;
        z-index: 1;
        display: flex;
        justify-content: center;
        width: 100%;
        gap: 11px;

        .action-btn {
          flex: 1;
          height: 40px;
          background: transparent;
          min-width: 80px;
          color: #fff;
          border-radius: 8px;
          border: 1px solid #fff;

          &:hover,
          &:focus,
          &:active {
            opacity: 0.8 !important;
          }

          &.primary-btn {
            background: $primary-color;
            box-shadow: 0 0 10px 0 rgba($primary-color, 0.5);

            &:hover,
            &:focus,
            &:active {
              opacity: 0.8 !important;
            }
          }

          &.white-btn {
            background: #fff;
            color: $primary-color;

            &:hover,
            &:focus,
            &:active {
              opacity: 0.8 !important;
            }
          }
        }
      }

      .white-btn {
        display: flex;
        justify-content: center;
        width: 100%;
        height: 40px;
        border-radius: 8px;
        background: #fff;
        color: $primary-color;

        &:hover,
        &:focus,
        &:active {
          opacity: 0.8 !important;
        }

        &.disabled {
        }
      }

      .action-flow-btn {
        width: 100%;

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
        display: block;
        width: 100%;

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
