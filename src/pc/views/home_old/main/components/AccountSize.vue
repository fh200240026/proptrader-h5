<template>
  <div class="pc-account-size-container">
    <div
      v-loading="{
        show: accountSizeLoading,
        size: '10px',
        height: '100px'
      }"
      class="pc-content-wrapper"
    >
      <div class="pc-title-section">
        <h1 class="pc-main-title">
          {{ t('PC.HOME.ACCOUNT_SIZE.TITLE') }}
        </h1>
        <p class="pc-subtitle">
          {{ t('PC.HOME.ACCOUNT_SIZE.DESCRIPTION') }}
        </p>
      </div>

      <div class="pc-selectors">
        <!-- 阶段选择器 -->
        <div
          class="pc-phase-selector"
          v-option-group="{
            value: selectedPhase,
            onChange: val => (selectedPhase = val)
          }"
        >
          <div
            class="pc-phase-option"
            :class="{ active: selectedPhase === 'instant' }"
            data-option="instant"
          >
            {{ t('HOME.ACCOUNTSIZE.INSTANT') }}
          </div>
          <div
            class="pc-phase-option"
            :class="{ active: selectedPhase === 'one-phase' }"
            data-option="one-phase"
          >
            {{ t('HOME.ACCOUNTSIZE.ONE_STEP') }}
          </div>
          <div
            class="pc-phase-option"
            :class="{ active: selectedPhase === 'two-phase' }"
            data-option="two-phase"
          >
            {{ t('HOME.ACCOUNTSIZE.TWO_STEP') }}
          </div>
          <div
            class="pc-phase-option"
            :class="{ active: selectedPhase === 'climber' }"
            data-option="climber"
          >
            {{ t('HOME.ACCOUNTSIZE.CLIMBER') }}
          </div>
        </div>

        <!-- VBS类型选择器 -->
        <div
          class="pc-vbs-selector"
          :class="{ 'single-option': selectedPhase === 'instant' }"
          v-option-group="{
            value: selectedVbsType,
            onChange: val => (selectedVbsType = val)
          }"
        >
          <div
            v-if="selectedPhase !== 'instant'"
            class="pc-vbs-option"
            :class="{
              active: selectedVbsType === 'basic',
              disabled: selectedPhase === 'instant'
            }"
            :data-option="selectedPhase === 'instant' ? null : 'basic'"
          >
            {{ t('HOME.ACCOUNTSIZE.VBS_BASIC') }}
          </div>
          <div
            class="pc-vbs-option"
            :class="{ active: selectedVbsType === 'pro' }"
            data-option="pro"
          >
            {{ t('HOME.ACCOUNTSIZE.VBS_PRO') }}
          </div>
        </div>
      </div>

      <!-- 账户特性说明 -->
      <div class="pc-account-features">
        <div v-if="selectedVbsType === 'basic'" class="pc-feature-item">
          <van-icon name="success" class="success-icon" />
          {{ t('HOME.ACCOUNTSIZE.LEVERAGE_1_100') }}
        </div>
        <div v-else class="pc-pro-features">
          <div v-if="selectedPhase !== 'instant'" class="pc-feature-item">
            <van-icon name="success" class="success-icon" />
            {{ t('HOME.ACCOUNTSIZE.OVERNIGHT_WEEKEND') }}
          </div>
          <div v-if="selectedPhase !== 'instant'" class="pc-feature-item">
            <van-icon name="success" class="success-icon" />
            {{ t('HOME.ACCOUNTSIZE.DURING_NEWS_RELEASES') }}
          </div>
          <div class="pc-feature-item">
            <van-icon name="success" class="success-icon" />
            {{ t('HOME.ACCOUNTSIZE.LEVERAGE_1_30') }}
          </div>
        </div>
      </div>

      <!-- 账户金额选择 -->
      <div
        class="pc-balance-selector"
        v-option-group="{
          value: selectedBalance,
          onChange: val => (selectedBalance = val)
        }"
      >
        <div
          v-for="balance in balanceOptions"
          :key="balance"
          class="pc-balance-option"
          :class="{ active: selectedBalance === balance }"
          :data-option="balance"
        >
          ${{ balance }}
        </div>
      </div>

      <!-- 步骤卡片 -->
      <div class="pc-steps-container" :class="{ 'three-cards': currentConditionData.length === 3 }">
        <div class="pc-step-card" v-for="(data, index) in currentConditionData" :key="index">
          <!-- 当selectedPhase为instant时，只显示第一个步骤 -->
          <template v-if="!(selectedPhase === 'instant' && index > 0)">
            <div class="pc-step-header">
              <div class="pc-step-icon-wrapper">
                <div class="pc-step-title-wrapper">
                  <div class="pc-step-label-row">
                    <span class="pc-step-icon-img" :class="`step${index + 1}-icon-img`"></span>
                    <span class="pc-step-label" :class="`step${index + 1}-label`"
                      >{{ t('HOME.ACCOUNTSIZE.STEP') }} {{ index + 1 }}</span
                    >
                  </div>
                  <div class="pc-step-title">
                    {{ getStepSubtitle(index) }}
                  </div>
                </div>
              </div>
            </div>

            <div class="pc-step-content">
              <!-- 费用 -->
              <div class="pc-step-row">
                <div class="pc-row-label">
                  {{ t('HOME.ACCOUNTSIZE.FEES') }}
                  <img
                    src="@/assets/images/home/home-info-tip@2x.png"
                    class="pc-info-icon"
                    @click="showInfoDialog(tableRows[0], index)"
                  />
                </div>
                <div class="pc-step-value">
                  <template v-if="index === 0">
                    <span class="pc-price-text">{{ fees.step1 }}</span>
                    <span
                      class="pc-original-price"
                      v-if="originalPrice && selectedPhase !== 'climber'"
                      >{{ originalPrice }}</span
                    >
                  </template>
                  <template v-else-if="index === 1">{{ fees.step2 }}</template>
                  <template v-else>{{ fees.step3 }}</template>
                </div>
              </div>

              <!-- 利润目标 -->
              <div
                v-if="
                  !getCurrentValueIsNull(profitTarget, index + 1) &&
                  !(selectedPhase === 'instant' && index === 0)
                "
                class="pc-step-row"
              >
                <div class="pc-row-label">
                  {{ t('HOME.ACCOUNTSIZE.PROFIT_TARGET') }}
                  <img
                    src="@/assets/images/home/home-info-tip@2x.png"
                    class="pc-info-icon"
                    @click="showInfoDialog(tableRows[1], index)"
                  />
                </div>
                <div class="pc-step-value">
                  <template v-if="index === 0">{{ profitTarget.step1 }}</template>
                  <template v-else-if="index === 1">{{ profitTarget.step2 }}</template>
                  <template v-else>{{ profitTarget.step3 }}</template>
                </div>
              </div>

              <!-- 最大日亏损 -->
              <div v-if="!getCurrentValueIsNull(maxDailyLoss, index + 1)" class="pc-step-row">
                <div class="pc-row-label">
                  {{ t('HOME.ACCOUNTSIZE.MAX_DAILY_LOSS') }}
                  <img
                    src="@/assets/images/home/home-info-tip@2x.png"
                    class="pc-info-icon"
                    @click="showInfoDialog(tableRows[2], index)"
                  />
                </div>
                <div class="pc-step-value">
                  <template v-if="index === 0">{{ maxDailyLoss.step1 }}</template>
                  <template v-else-if="index === 1">{{ maxDailyLoss.step2 }}</template>
                  <template v-else>{{ maxDailyLoss.step3 }}</template>
                </div>
              </div>

              <!-- 最大总亏损 -->
              <div v-if="!getCurrentValueIsNull(maxTotalLoss, index + 1)" class="pc-step-row">
                <div class="pc-row-label">
                  {{ t('HOME.ACCOUNTSIZE.MAX_TOTAL_LOSS') }}
                  <img
                    src="@/assets/images/home/home-info-tip@2x.png"
                    class="pc-info-icon"
                    @click="showInfoDialog(tableRows[3], index)"
                  />
                </div>
                <div class="pc-step-value">
                  <template v-if="index === 0">{{ maxTotalLoss.step1 }}</template>
                  <template v-else-if="index === 1">{{ maxTotalLoss.step2 }}</template>
                  <template v-else>{{ maxTotalLoss.step3 }}</template>
                </div>
              </div>

              <!-- 最小交易天数 -->
              <div v-if="!getCurrentValueIsNull(minTradingDays, index + 1)" class="pc-step-row">
                <div class="pc-row-label">
                  {{ t('HOME.ACCOUNTSIZE.MIN_TRADING_DAYS') }}
                  <img
                    src="@/assets/images/home/home-info-tip@2x.png"
                    class="pc-info-icon"
                    @click="showInfoDialog(tableRows[4], index)"
                  />
                </div>
                <div class="pc-step-value">
                  <template v-if="index === 0">{{ minTradingDays.step1 }}</template>
                  <template v-else-if="index === 1">{{ minTradingDays.step2 }}</template>
                  <template v-else>{{ minTradingDays.step3 }}</template>
                </div>
              </div>

              <!-- 交易周期 -->
              <div v-if="!getCurrentValueIsNull(tradingPeriod, index + 1)" class="pc-step-row">
                <div class="pc-row-label">
                  {{ t('HOME.ACCOUNTSIZE.TOTAL_PERIOD') }}
                  <img
                    src="@/assets/images/home/home-info-tip@2x.png"
                    class="pc-info-icon"
                    @click="showInfoDialog(tableRows[5], index)"
                  />
                </div>
                <div class="pc-step-value">
                  <template v-if="index === 0">{{ tradingPeriod.step1 }}</template>
                  <template v-else-if="index === 1">{{ tradingPeriod.step2 }}</template>
                  <template v-else>{{ tradingPeriod.step3 }}</template>
                </div>
              </div>

              <!-- Instant选项的特殊参数 -->
              <!-- 一致性奖励 -->
              <div
                v-if="
                  selectedPhase === 'instant' &&
                  index === 0 &&
                  !getCurrentValueIsNull(consistencyRewards, index + 1)
                "
                class="pc-step-row"
              >
                <div class="pc-row-label">
                  {{ t('HOME.ACCOUNTSIZE.CONSISTENCY_REWARDS') }}
                  <img
                    src="@/assets/images/home/home-info-tip@2x.png"
                    class="pc-info-icon"
                    @click="showInfoDialog(tableRows[6], index)"
                  />
                </div>
                <div class="pc-step-value">
                  {{ consistencyRewards.step1 }}
                </div>
              </div>

              <!-- 奖励周期 -->
              <div
                v-if="
                  (selectedPhase === 'instant' &&
                    index === 0 &&
                    !getCurrentValueIsNull(rewardCycles, index + 1)) ||
                  ((selectedPhase === 'one-phase' || selectedPhase === 'two-phase') &&
                    isLastStep(index) &&
                    !getCurrentValueIsNull(rewardCycles, index + 1))
                "
                class="pc-step-row"
                :class="{
                  'pc-reward-cycles-highlight': selectedPhase === 'instant' && index === 0
                }"
              >
                <div class="pc-row-label">
                  {{ t('HOME.ACCOUNTSIZE.REWARD_CYCLES') }}
                </div>
                <div class="pc-step-value">
                  <template v-if="index === 0">{{ rewardCycles.step1 }}</template>
                  <template v-else-if="index === 1">{{ rewardCycles.step2 }}</template>
                  <template v-else>{{ rewardCycles.step3 }}</template>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>

      <!-- 价格和购买按钮 -->
      <div class="pc-purchase-section">
        <!-- Climber 特殊价格显示 -->
        <div v-if="selectedPhase === 'climber'" class="pc-climber-price-container">
          <div class="pc-price-step-section">
            <div class="pc-price-header">
              <div class="pc-price-title">{{ t('HOME.ACCOUNTSIZE.PRICE_DESCRIPTION') }}</div>
            </div>
            <div class="pc-price-content">
              <div class="pc-price-row">
                <div class="pc-price-step-header" @click="toggleStep1Expanded">
                  <span class="pc-price-step-label">
                    {{ t('HOME.ACCOUNTSIZE.STEP') }} 1:
                    <span class="pc-price-amount">${{ firstStepPrice }}</span>
                  </span>
                  <van-icon
                    name="arrow"
                    class="pc-price-arrow-icon"
                    :class="{ expanded: step1Expanded }"
                  />
                </div>
                <div v-show="step1Expanded" class="pc-price-step-desc">
                  {{ t('HOME.ACCOUNTSIZE.PAY_FIRST_CHALLENGE', { price: '$' + firstStepPrice }) }}
                </div>
              </div>
              <div class="pc-price-row">
                <div class="pc-price-step-header" @click="toggleStep2Expanded">
                  <span class="pc-price-step-label">
                    {{ t('HOME.ACCOUNTSIZE.STEP') }} 2:
                    <span class="pc-price-amount">${{ secondStepPrice }}</span>
                    {{ t('HOME.ACCOUNTSIZE.PAY_ONLY_AFTER_PASSING_STEP1_SHORT') }}
                  </span>
                  <van-icon
                    name="arrow"
                    class="pc-price-arrow-icon"
                    :class="{ expanded: step2Expanded }"
                  />
                </div>
                <div v-show="step2Expanded" class="pc-price-step-desc">
                  {{
                    t('HOME.ACCOUNTSIZE.PAY_AFTER_PASSING_STEP1_DETAIL', {
                      price: '$' + secondStepPrice
                    })
                  }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 其他类型的价格显示 -->
        <div v-else class="pc-price-display">
          {{ currentPrice }} {{ t('HOME.ACCOUNTSIZE.FOR_ACCOUNT', { balance: selectedBalance }) }}
        </div>

        <button class="pc-buy-button" @click="goToChallenge">
          {{ t('HOME.ACCOUNTSIZE.BUY_CHALLENGE') }}
        </button>
      </div>

      <!-- TERMS_OF_USE -->
      <div class="pc-terms-of-use" @click="handleGoTerms">
        {{ t('HOME.TERMS.PLEASE_CHECK') }}
        <span class="pc-a-btn">{{ t('HOME.TERMS.TERMS_OF_USE') }}</span>
        {{ $t('HOME.TERMS.FOR_DETAILED_INFO') }}
      </div>
    </div>

    <!-- 信息弹窗 -->
    <info-popover
      v-model:visible="dialogVisible"
      :title="currentDialog?.title"
      :content="currentDialog?.message"
      :type="dialogConfig.type"
      :video-url="dialogConfig.videoUrl"
      :trigger-el="currentTriggerEl"
      :teleported="false"
    />

    <!-- PDF预览弹窗 -->
    <PdfPreviewDialog
      v-model:visible="showPdfDialog"
      :pdf-url="currentPdfUrl"
      :title="currentPdfTitle"
      :confirm-text="t('ADD_CHALLENGE.I_UNDERSTAND')"
      @close="showPdfDialog = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAccountPriceStore } from '@/stores/account-price'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth-dialog'
import InfoPopover from './InfoPopover.vue'
import PdfPreviewDialog from '@/pc/components/common/PdfPreviewDialog.vue'
import { DIALOG_CONFIG } from '@/config/dialog-config'
import { _formatNumberWithCommas } from '@/utils'

const { checkIsLogin } = useAuthStore()
const { t } = useI18n()
const router = useRouter()
const accountPriceStore = useAccountPriceStore()

const accountSizeLoading = ref(false)
const onePhaseAllData = ref(null)
const twoPhaseAllData = ref(null)
const instantAllData = ref(null)
const climberAllData = ref(null)

const selectedPhase = ref('one-phase')
const selectedVbsType = ref('basic')
const selectedBalance = ref('')

// Climber 价格展开状态
const step1Expanded = ref(false)
const step2Expanded = ref(false)

// 切换展开状态的方法
const toggleStep1Expanded = () => {
  step1Expanded.value = !step1Expanded.value
}

const toggleStep2Expanded = () => {
  step2Expanded.value = !step2Expanded.value
}

const balanceOptions = computed(() => {
  let currentPhaseFullData = null
  if (selectedPhase.value === 'one-phase' && onePhaseAllData.value) {
    currentPhaseFullData = onePhaseAllData.value
  } else if (selectedPhase.value === 'two-phase' && twoPhaseAllData.value) {
    currentPhaseFullData = twoPhaseAllData.value
  } else if (selectedPhase.value === 'instant' && instantAllData.value) {
    currentPhaseFullData = instantAllData.value
  } else if (selectedPhase.value === 'climber' && climberAllData.value) {
    currentPhaseFullData = climberAllData.value
  }

  if (currentPhaseFullData && currentPhaseFullData.options) {
    return currentPhaseFullData.options.map(option => formatBalanceToDisplay(option.value)) || []
  }
  return []
})

const tableRows = [
  { key: 'FEES', type: 'fees' },
  { key: 'PROFIT_TARGET', type: 'profitTarget' },
  { key: 'MAX_DAILY_LOSS', type: 'maxDailyLoss' },
  { key: 'MAX_TOTAL_LOSS', type: 'maxTotalLoss' },
  { key: 'MIN_TRADING_DAYS', type: 'minTradingDays' },
  { key: 'TOTAL_PERIOD', type: 'tradingPeriod' },
  { key: 'CONSISTENCY_REWARDS', type: 'consistencyRewards' }
]

const dialogVisible = ref(false)
const currentDialog = ref(null)
const showInfoLoading = ref(false)
const currentTriggerEl = ref(null)

const dialogConfig = computed(() => {
  if (!currentDialog.value?.type) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialog.value.type] || DIALOG_CONFIG.default
})

const showInfoDialog = async (row, stepIndexOrEvent = null) => {
  if (showInfoLoading.value) return
  try {
    showInfoLoading.value = true

    // 检查是否是 Climber 的特殊弹窗类型
    const isClimberMaxDailyLoss = selectedPhase.value === 'climber' && row.type === 'maxDailyLoss'
    const isClimberMaxTotalLoss = selectedPhase.value === 'climber' && row.type === 'maxTotalLoss'
    const isClimberMinTradingDays =
      selectedPhase.value === 'climber' && row.type === 'minTradingDays'

    if (isClimberMaxDailyLoss) {
      // 处理 Climber 的 Max Daily Loss（所有步骤）
      const currentOption = getCurrentOption.value
      if (currentOption) {
        // 步骤到数据字段的映射
        const maxDailyLossFieldMap = {
          0: 'stepOneMaxDailyLoss', // 第1步
          1: 'stepTwoMaxDailyLoss', // 第2步
          2: 'stepThreeMaxDailyLoss' // 第3步
        }

        const balance = currentBalanceValue.value
        const fieldName = maxDailyLossFieldMap[stepIndexOrEvent]
        const maxDailyLoss = Math.abs(currentOption[fieldName] || 0)
        const dailyLossRate = ((maxDailyLoss / balance) * 100).toFixed(0)

        // 计算示例数值
        const lossExample1 = _formatNumberWithCommas(maxDailyLoss * 0.8)
        const lossExample2 = _formatNumberWithCommas(maxDailyLoss * 0.2)
        const profitExample1 = _formatNumberWithCommas(maxDailyLoss * 0.2)
        const lossAffordable = _formatNumberWithCommas(maxDailyLoss * 1.2)
        const lossExample3 = _formatNumberWithCommas(maxDailyLoss * 0.4)
        const floatingLoss = _formatNumberWithCommas(maxDailyLoss * 1.6)
        const totalLoss = _formatNumberWithCommas(maxDailyLoss * 1.2)
        const dayProfit = _formatNumberWithCommas(maxDailyLoss * 0.8)
        const openLoss = _formatNumberWithCommas(maxDailyLoss * 1.4)
        const currentLoss = _formatNumberWithCommas(maxDailyLoss * 0.6)
        const midnightLoss = _formatNumberWithCommas(maxDailyLoss * 1.2)

        const dialogContent = {
          title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
          message: t(`TRADING_CONDITIONS_INFO.${row.type}.message_climber`, {
            dailyLossRate,
            balance: _formatNumberWithCommas(balance),
            maxDailyLoss: _formatNumberWithCommas(maxDailyLoss),
            lossExample1,
            lossExample2,
            profitExample1,
            lossAffordable,
            lossExample3,
            floatingLoss,
            totalLoss,
            dayProfit,
            openLoss,
            currentLoss,
            midnightLoss
          })
        }
        currentDialog.value = { ...dialogContent, type: row.type }
      }
    } else if (isClimberMaxTotalLoss) {
      // 处理 Climber 的 Max Total Loss（所有步骤）
      const currentOption = getCurrentOption.value
      if (currentOption) {
        // 步骤到数据字段的映射
        const maxLossFieldMap = {
          0: 'stepOneMaxLoss', // 第1步
          1: 'stepTwoMaxLoss', // 第2步
          2: 'stepThreeMaxLoss' // 第3步
        }

        const balance = currentBalanceValue.value
        const fieldName = maxLossFieldMap[stepIndexOrEvent]
        const maxTotalLoss = Math.abs(currentOption[fieldName] || 0)

        // 计算动态数值
        const maxLossRate = ((maxTotalLoss / balance) * 100).toFixed(0)
        const remainPercent = (((balance - maxTotalLoss) / balance) * 100).toFixed(0)
        const remainAmount = _formatNumberWithCommas(balance - maxTotalLoss)

        const dialogContent = {
          title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
          message: t(`TRADING_CONDITIONS_INFO.${row.type}.message_climber`, {
            remainPercent,
            balance: _formatNumberWithCommas(balance),
            remainAmount,
            maxLossRate
          })
        }
        currentDialog.value = { ...dialogContent, type: row.type }
      }
    } else if (isClimberMinTradingDays) {
      // 处理 Climber 的 Min Trading Days（第1步和第2步）
      const currentOption = getCurrentOption.value
      if (currentOption) {
        // 步骤到数据字段的映射（第3步不需要最小交易日要求）
        const tradingDaysFieldMap = {
          0: 'stepOneTradeDays', // 第1步
          1: 'stepTwoTradeDays' // 第2步
        }
        const fieldName = tradingDaysFieldMap[stepIndexOrEvent]
        const tradingDays = currentOption[fieldName] || 0

        const dialogContent = {
          title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
          message: t(`TRADING_CONDITIONS_INFO.${row.type}.message_climber`, {
            tradingDays
          })
        }
        currentDialog.value = { ...dialogContent, type: row.type }
      }
    } else {
      // 使用原有逻辑
      const isTwo = selectedPhase.value === 'two-phase' ? '_two' : ''
      const isInstant = selectedPhase.value === 'instant' ? '_instant' : ''
      const isClimber = selectedPhase.value === 'climber' ? '_climber' : ''
      const dialogContent = {
        title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
        message: t(`TRADING_CONDITIONS_INFO.${row.type}.message${isTwo}${isInstant}${isClimber}`)
      }
      currentDialog.value = { ...dialogContent, type: row.type }
    }

    // 设置触发元素为当前点击的元素
    if (stepIndexOrEvent && stepIndexOrEvent.target) {
      currentTriggerEl.value = stepIndexOrEvent.target
    }

    // 如果当前已经有弹窗显示，先关闭再打开，以确保位置正确计算
    if (dialogVisible.value) {
      dialogVisible.value = false
      // 使用setTimeout确保DOM已更新后再显示新弹窗
      setTimeout(() => {
        dialogVisible.value = true
      }, 50)
    } else {
      // 直接显示弹窗
      nextTick(() => {
        dialogVisible.value = true
      })
    }
  } finally {
    showInfoLoading.value = false
  }
}

const formatDisplayToBalance = display => {
  const hasK = String(display).includes('K')
  const num = parseInt(String(display).replace('K', ''))
  return hasK ? num * 1000 : num
}
const formatBalanceToDisplay = balance => {
  const num = parseInt(String(balance).toString().replace(/\D/g, ''))
  return num >= 1000 ? `${num / 1000}K` : num.toString()
}

const currentBalanceValue = computed(() => formatDisplayToBalance(selectedBalance.value))

const fetchAllPhaseData = async () => {
  accountSizeLoading.value = true
  try {
    // 并行获取所有挑战类型的数据
    const [onePhaseData, twoPhaseData, instantData, climberData] = await Promise.all([
      accountPriceStore.refreshAccountPriceData({ challengeType: 1 }), // one-phase
      accountPriceStore.refreshAccountPriceData({ challengeType: 0 }), // two-phase
      accountPriceStore.refreshAccountPriceData({ challengeType: 3 }), // instant
      accountPriceStore.refreshAccountPriceData({ challengeType: 4 }) // climber
    ])

    // 分别保存数据
    onePhaseAllData.value = JSON.parse(JSON.stringify(onePhaseData))
    twoPhaseAllData.value = JSON.parse(JSON.stringify(twoPhaseData))
    instantAllData.value = JSON.parse(JSON.stringify(instantData))
    climberAllData.value = JSON.parse(JSON.stringify(climberData))

    // 设置当前选中阶段的数据到 store
    const initialChallengeType =
      selectedPhase.value === 'one-phase'
        ? 1
        : selectedPhase.value === 'two-phase'
          ? 0
          : selectedPhase.value === 'climber'
            ? 4
            : 3

    await accountPriceStore.refreshAccountPriceData({ challengeType: initialChallengeType })
  } catch (error) {
    console.error('Error fetching phase data:', error)
    // 确保数据有默认值
    twoPhaseAllData.value = twoPhaseAllData.value || { options: [], homeData: {} }
    onePhaseAllData.value = onePhaseAllData.value || { options: [], homeData: {} }
    instantAllData.value = instantAllData.value || { options: [], homeData: {} }
    climberAllData.value = climberAllData.value || { options: [], homeData: {} }
  } finally {
    accountSizeLoading.value = false
  }
}

onMounted(async () => {
  selectedPhase.value = 'two-phase'
  selectedVbsType.value = 'basic'

  await fetchAllPhaseData()

  const initialPhaseFullData =
    selectedPhase.value === 'one-phase'
      ? onePhaseAllData.value
      : selectedPhase.value === 'two-phase'
        ? twoPhaseAllData.value
        : selectedPhase.value === 'climber'
          ? climberAllData.value
          : instantAllData.value

  if (initialPhaseFullData && initialPhaseFullData.options) {
    let defaultOptionValue = null
    // 优先选择2K余额，如果不存在则选择第一个可用选项
    const preferredOption = initialPhaseFullData.options.find(opt => parseInt(opt.value) === 2000)
    const fallbackOption =
      initialPhaseFullData.options.length > 0 ? initialPhaseFullData.options[0] : null

    if (preferredOption) {
      defaultOptionValue = preferredOption.value
    } else if (fallbackOption) {
      defaultOptionValue = fallbackOption.value
    }

    if (defaultOptionValue) {
      const formattedBalance = formatBalanceToDisplay(defaultOptionValue)
      if (balanceOptions.value.includes(formattedBalance)) {
        selectedBalance.value = formattedBalance
      } else if (balanceOptions.value.length > 0) {
        selectedBalance.value = balanceOptions.value[0]
      }
    } else if (balanceOptions.value.length > 0) {
      selectedBalance.value = balanceOptions.value[0]
    } else {
      selectedBalance.value = '2K'
    }
  } else {
    selectedBalance.value = '2K'
  }
})

const currentConditionData = computed(() => {
  const balanceKey = currentBalanceValue.value.toString()
  let dataToUse = null
  if (selectedPhase.value === 'one-phase') {
    dataToUse = onePhaseAllData.value?.homeData
  } else if (selectedPhase.value === 'two-phase') {
    dataToUse = twoPhaseAllData.value?.homeData
  } else if (selectedPhase.value === 'instant') {
    dataToUse = instantAllData.value?.homeData
  } else if (selectedPhase.value === 'climber') {
    dataToUse = climberAllData.value?.homeData
  }
  return dataToUse ? dataToUse[balanceKey] || [] : []
})

const fees = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    const step2 = data[1]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    const step3 = data[2]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    return {
      step1: step1?.value || '/',
      step2: step2?.value || '/',
      step3: step3?.value || '/'
    }
  } catch (e) {
    return { step1: 'N/A', step2: 'N/A', step3: 'N/A' }
  }
})

const originalPrice = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    return step1?.originalPrice || ''
  } catch (e) {
    return ''
  }
})

const currentPrice = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    return step1?.value || '/'
  } catch (e) {
    return 'N/A'
  }
})

const profitTarget = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET')
    )
    const step2 = data[1]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET')
    )
    const step3 = data[2]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET')
    )
    return {
      step1: step1?.value || '/',
      step2: step2?.value || '/',
      step3: step3?.value || '/'
    }
  } catch (e) {
    return { step1: 'N/A', step2: 'N/A', step3: 'N/A' }
  }
})

const maxDailyLoss = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS')
    )
    const step2 = data[1]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS')
    )
    const step3 = data[2]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS')
    )
    return {
      step1: step1?.value || '/',
      step2: step2?.value || '/',
      step3: step3?.value || '/'
    }
  } catch (e) {
    return { step1: 'N/A', step2: 'N/A', step3: 'N/A' }
  }
})

const maxTotalLoss = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS')
    )
    const step2 = data[1]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS')
    )
    const step3 = data[2]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS')
    )
    return {
      step1: step1?.value || '/',
      step2: step2?.value || '/',
      step3: step3?.value || '/'
    }
  } catch (e) {
    return { step1: 'N/A', step2: 'N/A', step3: 'N/A' }
  }
})

const minTradingDays = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS')
    )
    const step2 = data[1]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS')
    )
    const step3 = data[2]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS')
    )
    return {
      step1: step1?.value || '/',
      step2: step2?.value || '/',
      step3: step3?.value || '/'
    }
  } catch (e) {
    return { step1: 'N/A', step2: 'N/A', step3: 'N/A' }
  }
})

const tradingPeriod = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD')
    )
    const step2 = data[1]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD')
    )
    const step3 = data[2]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD')
    )
    return {
      step1: step1?.value || 'Unlimited',
      step2: step2?.value || 'Unlimited',
      step3: step3?.value || 'Unlimited'
    }
  } catch (e) {
    return { step1: 'N/A', step2: 'N/A', step3: 'N/A' }
  }
})

const currentPhaseOptionsList = computed(() => {
  if (selectedPhase.value === 'one-phase' && onePhaseAllData.value) {
    return onePhaseAllData.value.options || []
  } else if (selectedPhase.value === 'two-phase' && twoPhaseAllData.value) {
    return twoPhaseAllData.value.options || []
  } else if (selectedPhase.value === 'instant' && instantAllData.value) {
    return instantAllData.value.options || []
  } else if (selectedPhase.value === 'climber' && climberAllData.value) {
    return climberAllData.value.options || []
  }
  return []
})

const getCurrentOption = computed(() => {
  if (!selectedBalance.value || currentPhaseOptionsList.value.length === 0) return null
  return currentPhaseOptionsList.value.find(
    option => formatBalanceToDisplay(option.value) === selectedBalance.value
  )
})

watch(selectedPhase, (newValue, oldValue) => {
  if (newValue && newValue !== oldValue) {
    // 当切换到instant时，自动设置为pro类型
    if (newValue === 'instant') {
      selectedVbsType.value = 'pro'
    }

    const newPhaseFullData =
      newValue === 'one-phase'
        ? onePhaseAllData.value
        : newValue === 'two-phase'
          ? twoPhaseAllData.value
          : newValue === 'climber'
            ? climberAllData.value
            : instantAllData.value

    if (newPhaseFullData && newPhaseFullData.options) {
      const currentBalanceIsValidForNewPhase = newPhaseFullData.options.some(
        opt => formatBalanceToDisplay(opt.value) === selectedBalance.value
      )

      if (!currentBalanceIsValidForNewPhase) {
        let defaultBalanceForNewPhase = null
        const suitableOption =
          newPhaseFullData.options.find(opt => parseInt(opt.value) >= 5000) ||
          (newPhaseFullData.options.length > 0 ? newPhaseFullData.options[0] : null)
        if (suitableOption) {
          defaultBalanceForNewPhase = suitableOption.value
        }

        if (defaultBalanceForNewPhase) {
          selectedBalance.value = formatBalanceToDisplay(defaultBalanceForNewPhase)
        } else if (newPhaseFullData.options.length > 0) {
          selectedBalance.value = formatBalanceToDisplay(newPhaseFullData.options[0].value)
        }
      }
    }
  }
})

const goToChallenge = () => {
  if (!checkIsLogin()) return
  const params = {
    challengeType:
      selectedPhase.value === 'one-phase'
        ? 1
        : selectedPhase.value === 'two-phase'
          ? 0
          : selectedPhase.value === 'climber'
            ? 4
            : 3,
    accountType: selectedVbsType.value,
    balance: currentBalanceValue.value
  }
  router.push({ name: ROUTES.PC.ADD_CHALLENGE, query: params })
}

// PDF预览弹窗状态
const showPdfDialog = ref(false)
const currentPdfUrl = ref('')
const currentPdfTitle = ref('')

// 挑战类型对应的PDF文件映射
const challengeTypePdfMap = {
  0: '/Vprop Trader 2-Step Account PTC (Updated 21072025).pdf',
  1: '/Vprop Trader 1-Step Account PTC (Updated 21072025).pdf',
  3: '/Vprop Trader Instant Account PTC (Updated 21072025).pdf',
  4: '/Vprop Trader Climber Account PTC (Updated 21072025).pdf'
}

// 计算当前选中的挑战类型
const currentChallengeType = computed(() => {
  return selectedPhase.value === 'one-phase'
    ? 1
    : selectedPhase.value === 'two-phase'
      ? 0
      : selectedPhase.value === 'climber'
        ? 4
        : 3
})

const handleGoTerms = () => {
  // 根据当前选中的挑战类型选择对应的PDF文件
  const pdfFileName =
    challengeTypePdfMap[currentChallengeType.value] ||
    '/VProp Trader Terms and Conditions (Updated 21072025).pdf'

  currentPdfUrl.value = pdfFileName
  currentPdfTitle.value = t('HOME.TERMS.TERMS_OF_USE')
  showPdfDialog.value = true
}

const getCurrentValueIsNull = (item, index) => {
  return !item[`step${index}`] || ['/', 'N/A'].includes(item[`step${index}`])
}

const stepSubtitleMap = computed(() => {
  return {
    instant: {
      0: t('HOME.ACCOUNTSIZE.PROP_TRADER'),
      1: '',
      2: ''
    },
    'one-phase': {
      0: t('HOME.ACCOUNTSIZE.CHALLENGE_PHASE'),
      1: t('HOME.ACCOUNTSIZE.PROP_TRADER'),
      2: t('HOME.ACCOUNTSIZE.PROP_TRADER')
    },
    'two-phase': {
      0: t('HOME.ACCOUNTSIZE.CHALLENGE_PHASE'),
      1: t('HOME.ACCOUNTSIZE.EVALUATION_PHASE'),
      2: t('HOME.ACCOUNTSIZE.PROP_TRADER')
    },
    climber: {
      0: t('HOME.ACCOUNTSIZE.CHALLENGE_PHASE'),
      1: t('HOME.ACCOUNTSIZE.EVALUATION_PHASE'),
      2: t('HOME.ACCOUNTSIZE.PROP_TRADER')
    }
  }
})

const getStepSubtitle = index => {
  return stepSubtitleMap.value[selectedPhase.value]?.[index] || ''
}

const consistencyRewards = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.CONSISTENCY_REWARDS')
    )
    return {
      step1: step1?.value || '/'
    }
  } catch (e) {
    return { step1: 'N/A' }
  }
})

const rewardCycles = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.REWARD_CYCLES')
    )
    const step2 = data[1]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.REWARD_CYCLES')
    )
    const step3 = data[2]?.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.REWARD_CYCLES')
    )
    return {
      step1: step1?.value || '/',
      step2: step2?.value || '/',
      step3: step3?.value || '/'
    }
  } catch (e) {
    return { step1: 'N/A', step2: 'N/A', step3: 'N/A' }
  }
})

const isLastStep = index => {
  const data = currentConditionData.value
  return index === data.length - 1
}

// Climber 价格参数
const firstStepPrice = computed(() => {
  if (selectedPhase.value !== 'climber') return ''
  const currentOption = getCurrentOption.value
  return currentOption?.firstStepPrice || '2.99'
})

const secondStepPrice = computed(() => {
  if (selectedPhase.value !== 'climber') return ''
  const currentOption = getCurrentOption.value
  return currentOption?.secondStepPrice || '26.99'
})

watch(selectedPhase, () => {
  // 重置 Climber 价格展开状态
  step1Expanded.value = false
  step2Expanded.value = false
})
</script>

<style lang="scss" scoped>
// .pc-button {
//   width: 100px;
//   height: 40px;
//   background: $primary-color;
//   color: #fff;
//   font-size: 16px;
// }

.pc-account-size-container {
  position: relative;
  width: 100%;
  padding: 60px 0;
  background: transparent;
  color: #fff;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }
}

.pc-content-wrapper {
  margin: 0 auto;
  padding: 0 40px;
  text-align: center;
}

.pc-title-section {
  text-align: center;
  margin-bottom: 40px;

  .pc-main-title {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    max-width: 1025px;
    color: #fff;
    font-size: 64px;
    font-weight: 700;
    font-weight: bold;
    line-height: 72px;
    text-align: center;
    margin-bottom: 20px;
  }

  .pc-subtitle {
    margin: 0 auto;
    color: rgb(255 255 255 / 80%);
    font-size: 16px;
    font-weight: 400;
    font-weight: normal;
    line-height: 36px;
    text-align: center;
  }
}

.pc-selectors {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
}

.pc-phase-selector {
  position: relative;
  display: flex;
  width: 360px;
  padding: 4px;
  background: rgb(255 255 255 / 10%);
  border-radius: 12px;
  backdrop-filter: blur(10px);

  .pc-phase-option {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    padding: 12px 16px;
    font-size: 18px;
    font-weight: normal;
    border-radius: 8px;
    line-height: normal;
    cursor: pointer;
    transition: all 0.3s ease;

    &.active {
      background: $primary-color;
      color: #fff;
      font-weight: 600;
    }

    .pc-popular-tag {
      position: absolute;
      top: -8px;
      left: 50%;
      padding: 2px 8px;
      background: $primary-color;
      color: #fff;
      font-size: 10px;
      transform: translateX(-50%);
      border-radius: 4px;
      white-space: nowrap;
    }
  }
}

.pc-vbs-selector {
  display: flex;
  width: 280px;
  padding: 4px;
  background: rgb(255 255 255 / 10%);
  border-radius: 12px;
  backdrop-filter: blur(10px);

  &.single-option {
    width: 140px;
  }

  .pc-vbs-option {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: normal;
    line-height: normal;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;

    &.active {
      background: $primary-color;
      color: #fff;
      font-weight: 600;
    }

    &.disabled {
      opacity: 0.5;
      pointer-events: none;
    }
  }
}

.pc-account-features {
  display: flex;
  justify-content: center;
  margin-bottom: 32px;

  .pc-feature-item {
    display: flex;
    align-items: center;
    margin: 0 12px;
    color: #07b67a;
    font-size: 16px;
    font-weight: normal;
    line-height: 18px;

    .success-icon {
      margin-right: 6px;
      font-size: 18px;
    }
  }

  .pc-pro-features {
    display: flex;
    gap: 24px;
  }
}

.pc-balance-selector {
  display: inline-flex;
  justify-content: center;
  gap: 8px;
  margin: 0 auto 48px;
  padding: 8px;
  background: rgb(25 74 83 / 80%);
  border-radius: 12px;
  backdrop-filter: blur(10px);

  .pc-balance-option {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 12px 20px;
    font-size: 18px;
    font-weight: normal;
    line-height: normal;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    min-width: 80px;

    &.active {
      background: $primary-color;
      color: #fff;
      font-weight: 600;
    }

    &:hover:not(.active) {
      background: rgb(255 255 255 / 10%);
    }
  }
}

.pc-steps-container {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 48px;
  margin: 0 auto;
  overflow-x: auto;
  padding: 0 20px;

  &::-webkit-scrollbar {
    display: none;
  }

  -ms-overflow-style: none;
  scrollbar-width: none;
}

.pc-steps-container.three-cards .pc-step-card {
  width: 540px;
}

.pc-step-card {
  padding: 24px;
  background: rgb(255 255 255 / 8%);
  border-radius: 16px;
  backdrop-filter: blur(20px);
  flex-shrink: 0;
  min-width: 540px;
}

.pc-step-header {
  margin-bottom: 20px;

  .pc-step-icon-wrapper {
    display: flex;
    align-items: center;
    gap: 12px;

    .pc-step-title-wrapper {
      .pc-step-label-row {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 4px;
      }

      .pc-step-icon-img {
        display: inline-block;
        width: 32px;
        height: 32px;
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center;
      }

      .step1-icon-img {
        background-image: url('@/assets/images/home/home-step1-icon@2x.png');
      }

      .step2-icon-img {
        background-image: url('@/assets/images/home/home-step2-icon@2x.png');
      }

      .step3-icon-img {
        background-image: url('@/assets/images/home/home-step3-icon@2x.png');
      }

      .pc-step-title {
        color: #fff;
        font-size: 30px;
        font-weight: 500;
        line-height: normal;
      }

      .pc-step-label {
        color: rgb(255 255 255 / 70%);
        font-size: 18px;
        font-weight: 500;
        line-height: normal;
      }

      .step1-label {
        color: #d3d4ea;
      }

      .step2-label {
        color: #fdec52;
      }

      .step3-label {
        color: #f7cdb5;
      }
    }
  }
}

.pc-step-content {
  .pc-step-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;

    // border-bottom: 1px solid rgb(255 255 255 / 5%);

    &:last-child {
      border-bottom: none;
    }

    // 奖励周期高亮样式
    &.pc-reward-cycles-highlight {
      margin: 0 -24px;
      padding: 12px 24px;
      background: $primary-color;
      border-radius: 8px;
    }

    .pc-row-label {
      display: flex;
      align-items: center;
      color: rgb(255 255 255 / 80%);
      font-size: 18px;
      font-weight: normal;
      line-height: normal;

      .pc-info-icon {
        width: 20px;
        height: 24px;
        margin: 4px 0 0 8px;
        cursor: pointer;
        opacity: 1;
      }
    }

    .pc-step-value {
      color: #fff;
      font-size: 18px;
      font-weight: 500;
      text-align: right;
      line-height: normal;

      .pc-price-text {
        color: $primary-color;
        font-weight: 600;
        line-height: normal;
      }

      .pc-original-price {
        color: rgb(255 255 255 / 50%);
        text-decoration: line-through;
        margin-left: 8px;
        font-size: 18px;
      }
    }
  }
}

.pc-purchase-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  .pc-price-display {
    margin: 76px 0;
    color: #fff;
    font-size: 72px;
    font-weight: bold;
    text-align: center;
    line-height: 24px;
  }

  // PC端 Climber 价格显示样式
  .pc-climber-price-container {
    width: 100%;
    max-width: 540px;
    margin: 48px auto;

    .pc-price-step-section {
      width: 540px;
      background: rgb(255 255 255 / 8%);
      border-radius: 16px;
      backdrop-filter: blur(20px);
    }

    .pc-price-header {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px 24px;

      .pc-price-title {
        color: #fff;
        font-size: 20px;
        font-weight: 700;
        text-align: center;
      }
    }

    .pc-price-content {
      padding: 0 24px 20px;

      .pc-price-row {
        margin-bottom: 12px;

        &:last-child {
          margin-bottom: 0;
        }

        .pc-price-step-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          padding: 8px 0;
          transition: all 0.2s ease;

          &:hover {
            opacity: 0.8;
          }

          .pc-price-arrow-icon {
            color: rgb(255 255 255 / 60%);
            font-size: 16px;
            transform: rotate(90deg);
            transition: transform 0.3s ease;

            &.expanded {
              transform: rotate(270deg);
            }
          }
        }

        .pc-price-step-label {
          flex: 1;
          color: #fff;
          font-size: 18px;
          font-weight: 600;
          text-align: left;

          .pc-price-amount {
            margin: 0 4px;
            color: $primary-color;
            font-weight: 700;
          }
        }

        .pc-price-step-desc {
          color: rgb(255 255 255 / 80%);
          font-size: 16px;
          font-weight: normal;
          line-height: 1.4;
          margin-top: 12px;
          padding-left: 12px;
          border-left: 3px solid rgb(255 255 255 / 20%);
          text-align: left;
        }
      }
    }
  }

  .pc-buy-button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 180px;
    height: 58px;
    padding: 16px 32px;
    background: $primary-color;
    color: #fff;
    font-size: 18px;
    font-weight: 500;
    line-height: 18px;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover,
    &:active {
      transform: scale(0.98);
      opacity: 0.8;
    }
  }
}

.pc-terms-of-use {
  font-size: 16px;
  font-weight: normal;
  text-align: center;
  opacity: 0.8;
  margin-top: 50px;
  cursor: pointer;

  .pc-a-btn {
    text-decoration: underline;
  }

  &:active {
    opacity: 1;
  }
}

// 响应式设计
// @media (width <= 1200px) {
//   .pc-content-wrapper {
//     padding: 0 20px;
//   }

//   .pc-main-title {
//     font-size: 36px;
//   }

//   .pc-steps-container {
//     padding: 0 10px;
//   }

//   .pc-step-card {
//     min-width: 280px;
//     max-width: 320px;
//   }
// }

// @media (width <= 900px) {
//   .pc-steps-container {
//     justify-content: flex-start;
//     padding: 0 20px;
//   }

//   .pc-step-card {
//     min-width: 260px;
//     max-width: 300px;
//   }
// }

// @media (width <= 768px) {
//   .pc-selectors {
//     gap: 16px;
//   }

//   .pc-phase-selector,
//   .pc-vbs-selector {
//     width: 100%;
//     max-width: 360px;
//   }

//   .pc-balance-selector {
//     flex-wrap: wrap;
//     gap: 6px;

//     .pc-balance-option {
//       min-width: 60px;
//       padding: 10px 16px;
//       font-size: 14px;
//     }
//   }

//   .pc-purchase-section .pc-price-display {
//     font-size: 28px;
//   }

//   .pc-main-title {
//     font-size: 32px;
//   }

//   .pc-subtitle {
//     font-size: 16px;
//   }

//   .pc-steps-container {
//     padding: 0 16px;
//   }

//   .pc-step-card {
//     min-width: 240px;
//     max-width: 280px;
//     padding: 20px;
//   }
// }
</style>
