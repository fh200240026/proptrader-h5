<template>
  <div
    v-loading="{
      show: accountSizeLoading,
      height: '100px'
    }"
    class="account-size-container"
  >
    <div class="account-size-title">
      Select Your <img :src="logoVText" alt="V" class="logo-in-text" /> Preferred Account Size
      <!-- <br /> -->
      <!-- <span class="challenge-text">To Begin The Challenge !</span> -->
    </div>

    <div class="phase-selector">
      <div
        class="phase-option"
        :class="{ active: selectedPhase === 'instant' }"
        @click="handlePhaseClick('instant')"
      >
        {{ t('HOME.ACCOUNTSIZE.INSTANT') }}
      </div>
      <div
        class="phase-option"
        :class="{ active: selectedPhase === 'one-phase' }"
        @click="handlePhaseClick('one-phase')"
      >
        <!-- <div class="popular-tag">
          <img src="@/assets/images/home/home-popular@2x.png" alt="popular" class="popular-icon" />
        </div> -->
        {{ t('HOME.ACCOUNTSIZE.ONE_STEP') }}
      </div>
      <div
        class="phase-option"
        :class="{ active: selectedPhase === 'two-phase' }"
        @click="handlePhaseClick('two-phase')"
      >
        {{ t('HOME.ACCOUNTSIZE.TWO_STEP') }}
      </div>
      <div
        class="phase-option"
        :class="{ active: selectedPhase === 'climber' }"
        @click="handlePhaseClick('climber')"
      >
        {{ t('HOME.ACCOUNTSIZE.CLIMBER') }}
      </div>
    </div>

    <div class="vbs-selector" :class="{ 'single-option': selectedPhase === 'instant' }">
      <div
        v-if="selectedPhase !== 'instant'"
        class="vbs-option"
        :class="{
          active: selectedVbsType === 'basic',
          disabled: selectedPhase === 'instant'
        }"
        @click="handleVbsTypeClick('basic')"
      >
        {{ t('HOME.ACCOUNTSIZE.VBS_BASIC') }}
      </div>
      <div
        v-if="selectedPhase !== 'two-phase' || selectedBalance !== '1K'"
        class="vbs-option"
        :class="{ active: selectedVbsType === 'pro' }"
        @click="handleVbsTypeClick('pro')"
      >
        {{ t('HOME.ACCOUNTSIZE.VBS_PRO') }}
      </div>
    </div>

    <!-- 账户特性说明 -->
    <div v-if="selectedVbsType === 'basic'" class="account-features">
      <van-icon name="success" class="success-icon" /> {{ t('HOME.ACCOUNTSIZE.LEVERAGE_1_100') }}
    </div>
    <div v-else class="account-features pro-features">
      <div v-if="selectedPhase !== 'instant'" class="feature-item">
        <van-icon name="success" class="success-icon" />
        {{ t('HOME.ACCOUNTSIZE.OVERNIGHT_WEEKEND') }}
      </div>
      <div v-if="selectedPhase !== 'instant'" class="feature-item">
        <van-icon name="success" class="success-icon" />
        {{ t('HOME.ACCOUNTSIZE.DURING_NEWS_RELEASES') }}
      </div>
      <div class="feature-item">
        <van-icon name="success" class="success-icon" /> {{ t('HOME.ACCOUNTSIZE.LEVERAGE_1_30') }}
      </div>
    </div>

    <!-- 账户金额选择 -->
    <div
      class="balance-selector"
      :class="{ 'needs-scroll': needsScroll, 'few-options-centered': hasFewOptions }"
      ref="balanceSelectorRef"
    >
      <div
        v-for="balance in balanceOptions"
        :key="balance"
        class="balance-option-wrapper"
        :class="{ 'has-tag': shouldShowPromotionTag(balance) }"
      >
        <div
          class="balance-option"
          :class="{ active: selectedBalance === balance }"
          @click="handleBalanceClick(balance)"
        >
          ${{ balance }}
        </div>
        <PromotionTag v-if="shouldShowPromotionTag(balance)" />
      </div>
    </div>

    <!-- 价格按钮（上移到步骤内容之前） -->
    <div class="price-button-container">
      <!-- Climber 特殊价格显示 -->
      <div v-if="selectedPhase === 'climber'" class="climber-price-container">
        <div class="step-section price-step-section">
          <div class="price-header">
            <!-- <div class="price-icon"></div> -->
            <div class="price-title">{{ t('HOME.ACCOUNTSIZE.PRICE_DESCRIPTION') }}</div>
          </div>
          <div class="price-content">
            <div class="price-row">
              <div class="price-step-header" @click="toggleStep1Expanded">
                <span class="price-step-label">
                  {{ t('HOME.ACCOUNTSIZE.STEP') }} 1:
                  <span class="price-amount">${{ firstStepPrice }}</span>
                </span>
                <van-icon
                  name="arrow"
                  class="price-arrow-icon"
                  :class="{ expanded: step1Expanded }"
                />
              </div>
              <div v-show="step1Expanded" class="price-step-desc">
                {{ t('HOME.ACCOUNTSIZE.PAY_FIRST_CHALLENGE', { price: firstStepPrice }) }}
              </div>
            </div>
            <div class="price-row">
              <div class="price-step-header" @click="toggleStep2Expanded">
                <span class="price-step-label">
                  {{ t('HOME.ACCOUNTSIZE.STEP') }} 2:
                  <span class="price-amount">${{ secondStepPrice }}</span>
                  {{ t('HOME.ACCOUNTSIZE.PAY_ONLY_AFTER_PASSING_STEP1_SHORT') }}
                </span>
                <van-icon
                  name="arrow"
                  class="price-arrow-icon"
                  :class="{ expanded: step2Expanded }"
                />
              </div>
              <div v-show="step2Expanded" class="price-step-desc">
                {{
                  t('HOME.ACCOUNTSIZE.PAY_AFTER_PASSING_STEP1_DETAIL', { price: secondStepPrice })
                }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 其他类型的价格显示 -->
      <div v-else class="price-display">
        <div class="price-amount">{{ currentPrice }}</div>
        <div class="price-subtitle">
          {{ t('HOME.ACCOUNTSIZE.FOR_ACCOUNT', { balance: selectedBalance }) }}
        </div>
      </div>

      <van-button class="buy-challenge-button" type="primary" @click="goToChallenge">
        {{ purchaseButtonText }}
      </van-button>
    </div>

    <!-- 简化的步骤信息展示 -->
    <div class="steps-comparison">
      <!-- 动态生成步骤卡片 -->
      <div class="step-section" v-for="(data, index) in currentConditionData" :key="index">
        <!-- 当selectedPhase为instant时，只显示第一个步骤 -->
        <template v-if="!(selectedPhase === 'instant' && index > 0)">
          <div class="step-header">
            <div v-if="getStepTitle(index)" class="header-top">
              <div class="step-icon" :class="`step${index + 1}-icon`"></div>
              <div class="step-title" :class="`step${index + 1}-title`">
                {{ getStepTitle(index) }}
              </div>
            </div>
            <div class="step-subtitle">
              {{ getStepSubtitle(index) }}
            </div>
          </div>

          <div class="steps-content">
            <!-- 费用 -->
            <div class="step-row">
              <div class="row-label">
                {{ t('HOME.ACCOUNTSIZE.FEES') }}
                <img
                  src="@/assets/images/home/home-info-tip@2x.png"
                  class="info-icon"
                  @click="showInfoDialog(tableRows[0])"
                />
              </div>
              <div class="step-values">
                <template v-if="index === 0">
                  <span class="price-text">{{ fees.step1 }}</span>
                  <span
                    class="original-price"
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
              class="step-row"
            >
              <div class="row-label">
                {{ t('HOME.ACCOUNTSIZE.PROFIT_TARGET') }}
                <img
                  src="@/assets/images/home/home-info-tip@2x.png"
                  class="info-icon"
                  @click="showInfoDialog(tableRows[1])"
                />
              </div>
              <div class="step-values">
                <template v-if="index === 0">{{ profitTarget.step1 }}</template>
                <template v-else-if="index === 1">{{ profitTarget.step2 }}</template>
                <template v-else>{{ profitTarget.step3 }}</template>
              </div>
            </div>

            <!-- 最大日亏损 -->
            <div v-if="!getCurrentValueIsNull(maxDailyLoss, index + 1)" class="step-row">
              <div class="row-label">
                {{ t('HOME.ACCOUNTSIZE.MAX_DAILY_LOSS') }}
                <img
                  src="@/assets/images/home/home-info-tip@2x.png"
                  class="info-icon"
                  @click="showInfoDialog(tableRows[2], index)"
                />
              </div>
              <div class="step-values">
                <template v-if="index === 0">{{ maxDailyLoss.step1 }}</template>
                <template v-else-if="index === 1">{{ maxDailyLoss.step2 }}</template>
                <template v-else>{{ maxDailyLoss.step3 }}</template>
              </div>
            </div>

            <!-- 最大总亏损 -->
            <div v-if="!getCurrentValueIsNull(maxTotalLoss, index + 1)" class="step-row">
              <div class="row-label">
                {{ t('HOME.ACCOUNTSIZE.MAX_TOTAL_LOSS') }}
                <img
                  src="@/assets/images/home/home-info-tip@2x.png"
                  class="info-icon"
                  @click="showInfoDialog(tableRows[3], index)"
                />
              </div>
              <div class="step-values">
                <template v-if="index === 0">{{ maxTotalLoss.step1 }}</template>
                <template v-else-if="index === 1">{{ maxTotalLoss.step2 }}</template>
                <template v-else>{{ maxTotalLoss.step3 }}</template>
              </div>
            </div>

            <!-- 最小交易天数 -->
            <div v-if="!getCurrentValueIsNull(minTradingDays, index + 1)" class="step-row">
              <div class="row-label">
                {{ t('HOME.ACCOUNTSIZE.MIN_TRADING_DAYS') }}
                <img
                  src="@/assets/images/home/home-info-tip@2x.png"
                  class="info-icon"
                  @click="showInfoDialog(tableRows[4], index)"
                />
              </div>
              <div class="step-values">
                <template v-if="index === 0">{{ minTradingDays.step1 }}</template>
                <template v-else-if="index === 1">{{ minTradingDays.step2 }}</template>
                <template v-else>{{ minTradingDays.step3 }}</template>
              </div>
            </div>

            <!-- 交易周期 -->
            <div
              v-if="
                !getCurrentValueIsNull(tradingPeriod, index + 1) &&
                (selectedPhase !== 'two-phase' || selectedBalance !== '1K')
              "
              class="step-row"
            >
              <div class="row-label">
                {{ t('HOME.ACCOUNTSIZE.TOTAL_PERIOD') }}
                <img
                  src="@/assets/images/home/home-info-tip@2x.png"
                  class="info-icon"
                  @click="showInfoDialog(tableRows[5])"
                />
              </div>
              <div class="step-values">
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
              class="step-row"
            >
              <div class="row-label">
                {{ t('HOME.ACCOUNTSIZE.CONSISTENCY_REWARDS') }}
                <img
                  src="@/assets/images/home/home-info-tip@2x.png"
                  class="info-icon"
                  @click="showInfoDialog(tableRows[6])"
                />
              </div>
              <div class="step-values">
                {{ consistencyRewards.step1 }}
              </div>
            </div>

            <!-- Floating loss -->
            <div v-if="selectedPhase === 'instant'" class="step-row">
              <div class="row-label">Floating loss</div>
              <div class="step-values">1%</div>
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
              class="step-row"
              :class="{
                'reward-cycles-highlight': selectedPhase === 'instant' && index === 0
              }"
            >
              <div class="row-label">
                {{ t('HOME.ACCOUNTSIZE.REWARD_CYCLES') }}
              </div>
              <div class="step-values">
                <template v-if="index === 0">{{ rewardCycles.step1 }}</template>
                <template v-else-if="index === 1">{{ rewardCycles.step2 }}</template>
                <template v-else>{{ rewardCycles.step3 }}</template>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- TERMS_OF_USE -->
    <div class="terms-of-use" @click="handleGoTerms">
      {{ t('HOME.TERMS.PLEASE_CHECK') }}
      <span class="a-btn">{{ t('HOME.TERMS.TERMS_OF_USE') }}</span>
      {{ $t('HOME.TERMS.FOR_DETAILED_INFO') }}
    </div>

    <!-- 添加信息弹窗组件 -->
    <info-dialog-type2
      v-model="dialogVisible"
      :title="currentDialog?.title"
      :message="currentDialog?.message"
      :type="dialogConfig.type"
      :height="dialogConfig.height"
      :video-url="dialogConfig.videoUrl"
    >
      <div v-html="currentDialog?.message"></div>
    </info-dialog-type2>

    <!-- Markdown 信息弹窗 -->
    <markdown-info-dialog
      v-model="showMarkdownDialog"
      :title="t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.TITLE')"
      :content="markdownContent"
    />

    <!-- PDF预览弹窗组件 -->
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
import InfoDialogType2 from '@/components/common/InfoDialogType2.vue'
import MarkdownInfoDialog from '@/components/common/MarkdownInfoDialog.vue'
import { useAuthStore } from '@/stores/auth-dialog'
import PdfPreviewDialog from '@/components/common/PdfPreviewDialog.vue'
import PromotionTag from '@/components/common/PromotionTag.vue'
import { DIALOG_CONFIG } from '@/config/dialog-config'
import { _formatNumberWithCommas } from '@/utils'
import logoVText from '@/assets/images/logo/logo-v-text.png'
import { trackType3 } from '@/server/api/save-event-tracking-log'

const { checkIsLogin } = useAuthStore()
const { t } = useI18n()
const router = useRouter()
const accountPriceStore = useAccountPriceStore()
const accountSizeLoading = ref(false)
const onePhaseAllData = ref(null)
const twoPhaseAllData = ref(null)
const instantAllData = ref(null)
const climberAllData = ref(null)

const selectedPhase = ref('two-phase')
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

const termsDialogVisible = ref(false)
const dialogVisible = ref(false)
const currentDialog = ref(null)
const showInfoLoading = ref(false)

// Markdown 弹窗相关
const showMarkdownDialog = ref(false)
const markdownContent = ref('')

// 加载 markdown 文件内容
const loadMarkdownContent = async () => {
  try {
    const response = await fetch('/files/consistency-score.md')
    if (!response.ok) {
      throw new Error('Failed to load markdown content')
    }
    markdownContent.value = await response.text()
  } catch (error) {
    console.error('Error loading markdown content:', error)
    markdownContent.value = ''
  }
}
const dialogConfig = computed(() => {
  if (!currentDialog.value?.type) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialog.value.type] || DIALOG_CONFIG.default
})

const showInfoDialog = async (row, stepIndex = null) => {
  if (showInfoLoading.value) return
  try {
    showInfoLoading.value = true

    // 检查是否是 consistency rewards 类型
    if (row.type === 'consistencyRewards') {
      await loadMarkdownContent()
      showMarkdownDialog.value = true
      return
    }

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
        const fieldName = maxDailyLossFieldMap[stepIndex]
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
        const fieldName = maxLossFieldMap[stepIndex]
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
        const fieldName = tradingDaysFieldMap[stepIndex]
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

    dialogVisible.value = true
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

// 添加滑动检测相关的引用
const balanceSelectorRef = ref(null)
const needsScroll = ref(false)

// 检查是否需要滑动
const checkNeedsScroll = () => {
  if (!balanceSelectorRef.value) return
  const container = balanceSelectorRef.value
  needsScroll.value = container.scrollWidth > container.clientWidth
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
    const formattedBalance = balanceOptions.value[0] || '2K'
    if (balanceOptions.value.includes(formattedBalance)) {
      selectedBalance.value = formattedBalance
    } else if (balanceOptions.value.length > 0) {
      selectedBalance.value = balanceOptions.value[0]
    }
  } else {
    selectedBalance.value = balanceOptions.value[0] || '2K'
  }

  // 在组件挂载后检查是否需要滑动
  nextTick(() => {
    checkNeedsScroll()
  })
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
    return step1?.originalPrice || '' // Return empty string if not found for cleaner UI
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

// 判断是否显示PromotionTag标签
const shouldShowPromotionTag = computed(() => {
  return balance => {
    const isPromotionBalance = balance === '5K' || balance === '10K'
    const isNotClimberPhase = selectedPhase.value !== 'climber'
    return isPromotionBalance && isNotClimberPhase
  }
})

// 购买按钮文案：当原生价格为0时显示“免费挑战”
const purchaseButtonText = computed(() => {
  const raw = Number(
    String(currentPrice.value)
      .toString()
      .replace(/[^\d.]/g, '')
  )
  return raw === 0 ? t('ADD_CHALLENGE.BUTTON.FREE_CHALLENGE') : t('HOME.ACCOUNTSIZE.BUY_CHALLENGE')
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

// 处理挑战步数选择的点击事件
const handlePhaseClick = phaseValue => {
  if (phaseValue === selectedPhase.value) return // 如果选择的是当前已选中的，不执行操作

  // 添加挑战步数埋点 - 传递实际的challengeType数值
  const challengeTypeId =
    phaseValue === 'one-phase'
      ? 1
      : phaseValue === 'two-phase'
        ? 0
        : phaseValue === 'climber'
          ? 4
          : 3
  trackType3._trackChallengeSteps(challengeTypeId.toString())

  // 更新选中的阶段
  selectedPhase.value = phaseValue
}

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

  // 添加购买挑战埋点
  trackType3._trackBuyChallenge()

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
  router.push({ name: ROUTES.ADD_CHALLENGE, query: params })
}

// PDF预览弹窗状态
const showPdfDialog = ref(false)
const currentPdfUrl = ref('')
const currentPdfTitle = ref('')

// 挑战类型对应的PDF文件映射
const challengeTypePdfMap = {
  0: '/Vprop Trader 2-Step Account PTC (Updated 18082025).pdf',
  1: '/Vprop Trader 1-Step Account PTC (Updated 18082025).pdf',
  3: '/Vprop Trader Instant Account PTC (Updated 14082025).pdf',
  4: '/Vprop Trader Climber Account PTC (Updated 14082025).pdf'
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

// 获取是否当前的值是否是null
const getCurrentValueIsNull = (item, index) => {
  return !item[`step${index}`] || ['/', 'N/A'].includes(item[`step${index}`])
}

const stepSubtitleMap = computed(() => {
  return {
    instant: {
      0: 'Funded Account',
      1: '',
      2: ''
    },
    'one-phase': {
      0: 'Evaluation',
      1: 'Funded Account',
      2: t('HOME.ACCOUNTSIZE.PROP_TRADER')
    },
    'two-phase': {
      0: 'Challenge',
      1: 'Evaluation',
      2: 'Funded Account'
    },
    climber: {
      0: 'Warm up',
      1: 'Step up',
      2: 'Funded Account'
    }
  }
})

const getStepSubtitle = index => {
  return stepSubtitleMap.value[selectedPhase.value]?.[index] || ''
}

const getStepTitle = index => {
  // 如果是最后一步（Funded Account步骤），不显示Step标题
  if (index === currentConditionData.value.length - 1) {
    return ''
  }
  return `${t('HOME.ACCOUNTSIZE.STEP')} ${index + 1}`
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

// 判断是否为选项较少的情况，需要居中显示
const hasFewOptions = computed(() => {
  return balanceOptions.value.length <= 4
})

// Climber 价格参数
const firstStepPrice = computed(() => {
  if (selectedPhase.value !== 'climber') return ''
  const currentOption = getCurrentOption.value
  return currentOption?.firstStepPrice || '$2.99'
})

const secondStepPrice = computed(() => {
  if (selectedPhase.value !== 'climber') return ''
  const currentOption = getCurrentOption.value
  return currentOption?.secondStepPrice || '$26.99'
})

watch(selectedPhase, () => {
  selectedBalance.value = balanceOptions.value[0]
  if (selectedPhase.value === 'two-phase' && selectedBalance.value === '1K') {
    selectedVbsType.value = 'basic'
  }
  // 重置 Climber 价格展开状态
  step1Expanded.value = false
  step2Expanded.value = false
  // 切换phase后重新检查是否需要滚动
  nextTick(() => {
    checkNeedsScroll()
  })
})

// 处理VBS类型选择的点击事件
const handleVbsTypeClick = vbsValue => {
  if (vbsValue === selectedVbsType.value) return // 如果选择的是当前已选中的，不执行操作

  // 添加挑战类型选择埋点 - 传递实际的accountType值
  trackType3._trackChallengeType(vbsValue)

  // 更新选中的VBS类型
  selectedVbsType.value = vbsValue
}

// 处理余额选择的点击事件
const handleBalanceClick = balanceValue => {
  if (balanceValue === selectedBalance.value) return // 如果选择的是当前已选中的，不执行操作

  // 添加账户余额选择埋点 - 传递实际的余额数值
  const balanceNumValue = formatDisplayToBalance(balanceValue)
  trackType3._trackChallengePrice(balanceNumValue.toString())

  // 更新选中的余额
  selectedBalance.value = balanceValue
}

watch(selectedBalance, (newValue, oldValue) => {
  if (newValue && newValue !== oldValue) {
    if (selectedPhase.value === 'two-phase' && selectedBalance.value === '1K') {
      selectedVbsType.value = 'basic'
    }
  }
})
</script>

<style lang="scss" scoped>
.account-size-container {
  position: relative;
  padding: 0 16px;
  color: #fff;
  overflow: hidden;
}

.account-size-title {
  background: linear-gradient(91deg, #fff 0%, #93b7ff 51.88%, #fff 80.47%);
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-family: $font-family-sf-ui-display;
  font-size: 30px;
  font-weight: bold;
  line-height: 36px;
  margin-bottom: 24px;
  text-align: center;

  .logo-in-text {
    display: inline-block;
    width: auto;
    height: 24px;
    margin: 0 5px;
    vertical-align: middle;
  }

  .challenge-text {
    background: #fff;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

// 阶段选择器
.phase-selector {
  position: relative;
  display: flex;
  justify-content: center;
  gap: 16px;
  margin: 0 auto 16px;
  background: transparent;
  overflow: visible;

  .popular-tag {
    position: absolute;
    top: -10px;
    left: -2px;
    z-index: 1;

    .popular-icon {
      width: 55px;
      height: 18px;
      object-fit: contain;
    }
  }

  .phase-option {
    position: relative;
    padding: 3px 0;
    color: $primary-light-blue;
    font-family: $font-family-sf-ui-display;
    font-size: 15px;
    font-weight: 500;
    text-align: center;
    border-radius: 60px;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 1px solid transparent;

    &:active {
      opacity: 0.8;
    }

    &.active {
      padding: 3px 16px;
      background: rgb(59 118 236 / 10%);
      color: #fff;
      font-weight: 600;
      border: 1px solid rgb(59 118 236 / 20%);
    }
  }
}

// VBS类型选择器
.vbs-selector {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin: 0 auto 16px;
  background: transparent;

  &.single-option {
    width: auto;
  }

  .vbs-option {
    position: relative;
    padding: 3px 0;
    color: $primary-light-blue;
    font-family: $font-family-sf-ui-display;
    font-size: 15px;
    font-weight: 500;
    text-align: center;
    border-radius: 60px;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 1px solid transparent;

    &:active {
      opacity: 0.8;
    }

    &.active {
      padding: 3px 16px;
      background: rgb(59 118 236 / 10%);
      color: #fff;
      font-weight: 600;
      border: 1px solid rgb(59 118 236 / 20%);
    }

    &.disabled {
      opacity: 0.5;
      pointer-events: none;
    }
  }
}

// 账户特性说明
.account-features {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #516da7;
  font-size: 12px;
  text-align: center;
  margin-bottom: 16px;

  .success-icon {
    color: #516da7;
    font-size: 12px;
    margin-right: 4px;
  }
}

// Pro特性
.pro-features {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  text-align: left;

  .feature-item {
    display: flex;
    align-items: center;
    color: #516da7;
    font-size: 12px;

    .success-icon {
      color: #516da7;
      font-size: 12px;
      margin-right: 4px;
    }
  }
}

// 余额选择器
.balance-selector {
  display: flex;
  flex-wrap: nowrap;
  overflow: auto hidden;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  gap: 16px;
  background: transparent;
  border-radius: 12px;

  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }

  &.needs-scroll {
    margin-right: -15px;
    border-radius: 12px 0 0 12px;
  }

  &.few-options-centered {
    justify-content: center;
    width: fit-content;
    margin: 0 auto 24px;
  }

  .balance-option-wrapper {
    position: relative;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;

    &.has-tag {
      height: 50px;
    }

    .promotion-tag-wrapper {
      margin: -30px 0 0 -25px;
      transform: scale(0.7);
    }
  }

  .balance-option {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 3px 16px;
    color: $primary-light-blue;
    font-family: $font-family-sf-ui-display;
    font-size: 15px;
    font-weight: normal;
    line-height: normal;
    text-align: center;
    flex-shrink: 0;
    transition: all 0.2s ease;
    border-radius: 60px;
    border: 1px solid transparent;

    &:active {
      opacity: 0.8;
    }

    &.active {
      background: rgb(59 118 236 / 10%);
      color: #fff;
      font-weight: 600;
      border: 1px solid rgb(59 118 236 / 20%);
    }
  }
}

// 步骤比较
.steps-comparison {
  margin-top: 0;
  position: relative;
  overflow: hidden;
}

.step-section {
  margin-bottom: 16px;

  // 玻璃透明效果
  // background: rgb(255 255 255 / 8%);
  backdrop-filter: blur(10px);
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 12px;
  box-shadow: 0 8px 32px rgb(0 0 0 / 30%);
  background: rgba($bg-dark-4, 0.6);

  &:last-child {
    margin-bottom: 0;
  }
}

.step-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 12px 16px;
  background: transparent;

  .header-top {
    display: flex;
    align-items: center;
    margin-bottom: 4px;

    .step-icon {
      width: 20px;
      height: 20px;
      margin-right: 8px;
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
    }

    .step-title {
      font-size: 15px;
      font-weight: 500;
    }

    .step1-title {
      color: #d3d4ea;
    }

    .step2-title {
      color: #fdec52;
    }

    .step3-title {
      color: #f7cdb5;
    }
  }

  .step-subtitle {
    color: #fff;
    font-size: 17px;
    font-weight: 500;
  }
}

.step1-title {
  color: #d3d4ea;
}

.step2-title {
  color: #fdec52;
}

.step3-title {
  color: #f7cdb5;
}

.step1-icon {
  background-image: url('@/assets/images/home/home-step1-icon@2x.png');
}

.step2-icon {
  background-image: url('@/assets/images/home/home-step2-icon@2x.png');
}

.step3-icon {
  background-image: url('@/assets/images/home/home-step3-icon@2x.png');
}

// 步骤内容
.steps-content {
  padding: 0 16px;
  background: transparent;

  .step-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    border-top: 1px solid;
    border-image-slice: 1;
    border-image-source: linear-gradient(
      to right,
      transparent 0%,
      rgb(255 255 255 / 50%) 15%,
      rgb(255 255 255 / 50%) 85%,
      transparent 100%
    );

    &:first-child {
      border-top: none;
    }

    // 奖励周期高亮样式 - 背景色方案
    &.reward-cycles-highlight {
      margin: 0 -16px;
      padding: 10px 16px;
      background: $primary-color;
      border-radius: 8px;
    }

    // 奖励周期高亮样式 - 字体颜色方案（备选）
    // &.reward-cycles-highlight {
    //   .row-label {
    //     color: $primary-color;
    //   }
    //   .step-values {
    //     color: $primary-color;
    //     font-weight: 600;
    //   }
    // }

    .row-label {
      display: flex;
      align-items: center;

      // color: $text-gray-3;
      color: rgb(255 255 255 / 70%);
      font-size: 15px;
      font-weight: normal;
      line-height: 15px;

      .info-icon {
        width: 12px;
        height: 14px;
        margin: 4px 0 0 5px;
        cursor: pointer;
      }
    }

    .step-values {
      color: #fff;
      font-size: 15px;
      font-weight: 500;
      text-align: right;

      .price-text {
        color: $primary-color;
        font-weight: 600;
      }

      .original-price {
        color: rgb(255 255 255 / 60%);
        text-decoration: line-through;
        margin-left: 4px;
      }
    }
  }
}

// 价格按钮
.price-button-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 24px;

  .price-display {
    margin: 20px 0 12px;
    text-align: center;

    .price-amount {
      color: #fff;
      font-family: $font-family-sf-ui-display;
      font-size: 34px;
      font-weight: 700;
      line-height: 40px;
    }

    .price-subtitle {
      margin-top: 4px;
      color: rgb(255 255 255 / 80%);
      font-size: 14px;
    }
  }

  // Climber 价格显示样式
  .climber-price-container {
    width: 100%;
    margin: 0 0 24px;

    .price-step-section {
      margin-bottom: 0;
      background: rgb(255 255 255 / 10%);
      border-radius: 12px;
    }

    .price-header {
      display: flex;
      align-items: center;
      padding: 12px 16px;

      .price-icon {
        width: 20px;
        height: 20px;
        margin-right: 8px;

        // background-image: url('@/assets/images/home/home-star-icon@2x.png');
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center;
      }

      .price-title {
        width: 100%;
        font-size: 15px;
        font-weight: 700;
        text-align: center;
      }
    }

    .price-content {
      padding: 0 16px 12px;

      .price-row {
        margin-bottom: 8px;

        &:last-child {
          margin-bottom: 0;
        }

        .price-step-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          padding: 4px 0;

          .price-arrow-icon {
            color: rgb(255 255 255 / 60%);
            font-size: 12px;
            transform: rotate(90deg);
            transition: transform 0.2s ease;

            &.expanded {
              transform: rotate(270deg);
            }
          }
        }

        .price-step-label {
          flex: 1;
          color: #fff;
          font-size: 13px;
          font-weight: 700;

          .price-amount {
            color: $primary-color;
            font-weight: 700;
          }
        }

        .price-step-desc {
          color: rgb(255 255 255 / 80%);
          font-size: 12px;
          font-weight: normal;
          line-height: 1.3;
          margin-top: 8px;
          padding-left: 8px;
          border-left: 2px solid rgb(255 255 255 / 20%);
        }
      }
    }
  }

  .buy-challenge-button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 42px;
    padding: 0;
    background: $primary-color;
    border: none;
    color: #fff;
    border-radius: 10px;

    :deep(.van-button__text) {
      font-family: $font-family-sf-ui-display;
      font-size: 16px;
      font-weight: 500;
      text-align: center;
      vertical-align: middle;
    }

    &:active {
      transform: scale(0.98);
      opacity: 0.9;
    }
  }
}

.terms-of-use {
  font-size: 12px;
  text-align: center;
  opacity: 0.8;
  margin-top: 30px;
  cursor: pointer;

  .a-btn {
    text-decoration: underline;
  }

  &:active {
    opacity: 1;
  }
}
</style>
