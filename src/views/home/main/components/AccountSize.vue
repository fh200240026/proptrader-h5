<template>
  <div
    v-loading="{
      show: accountSizeLoading,
      height: '100px'
    }"
    class="account-size-container"
  >
    <div class="account-size-title">
      {{ t('HOME.ACCOUNTSIZE.CHOOSE_YOUR_ACCOUNT_SIZE') }}
    </div>

    <div
      class="phase-selector"
      v-option-group="{
        value: selectedPhase,
        onChange: val => (selectedPhase = val)
      }"
    >
      <div
        class="phase-option"
        :class="{ active: selectedPhase === 'instant' }"
        data-option="instant"
      >
        {{ t('HOME.ACCOUNTSIZE.INSTANT') }}
      </div>
      <div
        class="phase-option"
        :class="{ active: selectedPhase === 'one-phase' }"
        data-option="one-phase"
      >
        <!-- <div class="popular-tag">
          <img src="@/assets/images/home/home-popular@2x.png" alt="popular" class="popular-icon" />
        </div> -->
        {{ t('HOME.ACCOUNTSIZE.ONE_STEP') }}
      </div>
      <div
        class="phase-option"
        :class="{ active: selectedPhase === 'two-phase' }"
        data-option="two-phase"
      >
        {{ t('HOME.ACCOUNTSIZE.TWO_STEP') }}
      </div>
    </div>

    <div
      class="vbs-selector"
      :class="{ 'single-option': selectedPhase === 'instant' }"
      v-option-group="{
        value: selectedVbsType,
        onChange: val => (selectedVbsType = val)
      }"
    >
      <div
        v-if="selectedPhase !== 'instant'"
        class="vbs-option"
        :class="{
          active: selectedVbsType === 'basic',
          disabled: selectedPhase === 'instant'
        }"
        :data-option="selectedPhase === 'instant' ? null : 'basic'"
      >
        {{ t('HOME.ACCOUNTSIZE.VBS_BASIC') }}
      </div>
      <div class="vbs-option" :class="{ active: selectedVbsType === 'pro' }" data-option="pro">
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
      :class="{ 'needs-scroll': needsScroll }"
      ref="balanceSelectorRef"
      v-option-group="{
        value: selectedBalance,
        onChange: val => (selectedBalance = val)
      }"
    >
      <div
        v-for="balance in balanceOptions"
        :key="balance"
        class="balance-option"
        :class="{ active: selectedBalance === balance }"
        :data-option="balance"
      >
        ${{ balance }}
      </div>
    </div>

    <!-- 简化的步骤信息展示 -->
    <div class="steps-comparison">
      <!-- 动态生成步骤卡片 -->
      <div class="step-section" v-for="(data, index) in currentConditionData" :key="index">
        <!-- 当selectedPhase为instant时，只显示第一个步骤 -->
        <template v-if="!(selectedPhase === 'instant' && index > 0)">
          <div class="step-header">
            <div class="header-top">
              <div class="step-icon" :class="`step${index + 1}-icon`"></div>
              <div class="step-title" :class="`step${index + 1}-title`">
                {{ t('HOME.ACCOUNTSIZE.STEP') }} {{ index + 1 }}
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
                  <span class="original-price" v-if="originalPrice">{{ originalPrice }}</span>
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
                  @click="showInfoDialog(tableRows[2])"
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
                  @click="showInfoDialog(tableRows[3])"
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
                  @click="showInfoDialog(tableRows[4])"
                />
              </div>
              <div class="step-values">
                <template v-if="index === 0">{{ minTradingDays.step1 }}</template>
                <template v-else-if="index === 1">{{ minTradingDays.step2 }}</template>
                <template v-else>{{ minTradingDays.step3 }}</template>
              </div>
            </div>

            <!-- 交易周期 -->
            <div v-if="!getCurrentValueIsNull(tradingPeriod, index + 1)" class="step-row">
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

    <!-- 价格按钮 -->
    <div class="price-button-container">
      <div class="price-display">
        {{ currentPrice }} {{ t('HOME.ACCOUNTSIZE.FOR_ACCOUNT', { balance: selectedBalance }) }}
      </div>
      <van-button class="buy-challenge-button" type="primary" @click="goToChallenge">
        {{ t('HOME.ACCOUNTSIZE.BUY_CHALLENGE') }}
      </van-button>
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
    >
      <div v-html="currentDialog?.message"></div>
    </info-dialog-type2>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAccountPriceStore } from '@/stores/account-price'
import { ROUTES } from '@/constants/routes'
import InfoDialogType2 from '@/components/common/InfoDialogType2.vue'
import { useAuthStore } from '@/stores/auth-dialog'

const { checkIsLogin } = useAuthStore()
const { t } = useI18n()
const router = useRouter()
const accountPriceStore = useAccountPriceStore()
const accountSizeLoading = ref(false)
const onePhaseAllData = ref(null)
const twoPhaseAllData = ref(null)
const instantAllData = ref(null)

const selectedPhase = ref('one-phase')
const selectedVbsType = ref('basic')
const selectedBalance = ref('')

const balanceOptions = computed(() => {
  let currentPhaseFullData = null
  if (selectedPhase.value === 'one-phase' && onePhaseAllData.value) {
    currentPhaseFullData = onePhaseAllData.value
  } else if (selectedPhase.value === 'two-phase' && twoPhaseAllData.value) {
    currentPhaseFullData = twoPhaseAllData.value
  } else if (selectedPhase.value === 'instant' && instantAllData.value) {
    currentPhaseFullData = instantAllData.value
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
const DIALOG_CONFIG = {
  fees: { type: 'short' },
  profitTarget: { type: 'long' },
  maxDailyLoss: { type: 'long' },
  maxTotalLoss: { type: 'long' },
  minTradingDays: { type: 'long' },
  tradingPeriod: { type: 'long' },
  default: { type: 'long' }
}
const dialogConfig = computed(() => {
  if (!currentDialog.value?.type) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialog.value.type] || DIALOG_CONFIG.default
})

const showInfoDialog = async row => {
  if (showInfoLoading.value) return
  try {
    showInfoLoading.value = true
    const isTwo = selectedPhase.value === 'two-phase' ? '_two' : ''
    const isInstant = selectedPhase.value === 'instant' ? '_instant' : ''
    const dialogContent = {
      title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
      message: t(`TRADING_CONDITIONS_INFO.${row.type}.message${isTwo}${isInstant}`)
    }
    currentDialog.value = { ...dialogContent, type: row.type }
    dialogVisible.value = true
  } finally {
    showInfoLoading.value = false
  }
}

const formatDisplayToBalance = display => {
  console.log('display: ', display)
  const hasK = String(display).includes('K')
  const num = parseInt(String(display).replace('K', ''))
  console.log('num: ', num)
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
    console.log('Fetching data for one-phase...')
    await accountPriceStore.refreshAccountPriceData({ challengeType: 1 })
    onePhaseAllData.value = JSON.parse(JSON.stringify(accountPriceStore.accountPriceData))
    console.log('One-phase data fetched:', onePhaseAllData.value)

    console.log('Fetching data for two-phase...')
    await accountPriceStore.refreshAccountPriceData({ challengeType: 0 })
    twoPhaseAllData.value = JSON.parse(JSON.stringify(accountPriceStore.accountPriceData))
    console.log('Two-phase data fetched:', twoPhaseAllData.value)

    console.log('Fetching data for instant...')
    await accountPriceStore.refreshAccountPriceData({ challengeType: 3 })
    instantAllData.value = JSON.parse(JSON.stringify(accountPriceStore.accountPriceData))
    console.log('Instant data fetched:', instantAllData.value)

    const initialChallengeType =
      selectedPhase.value === 'one-phase' ? 1 : selectedPhase.value === 'two-phase' ? 0 : 3
    console.log(
      `Restoring store to initial phase: ${selectedPhase.value} (type: ${initialChallengeType})`
    )
    await accountPriceStore.refreshAccountPriceData({ challengeType: initialChallengeType })
  } catch (error) {
    console.error('Error fetching all account price data:', error)
    twoPhaseAllData.value = twoPhaseAllData.value || { options: [], homeData: {} }
    onePhaseAllData.value = onePhaseAllData.value || { options: [], homeData: {} }
    instantAllData.value = instantAllData.value || { options: [], homeData: {} }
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
  console.log('AccountSize component mounted')
  selectedPhase.value = 'one-phase'
  selectedVbsType.value = 'basic'

  await fetchAllPhaseData()

  const initialPhaseFullData =
    selectedPhase.value === 'one-phase'
      ? onePhaseAllData.value
      : selectedPhase.value === 'two-phase'
        ? twoPhaseAllData.value
        : instantAllData.value

  if (initialPhaseFullData && initialPhaseFullData.options) {
    let defaultOptionValue = null
    const suitableOption =
      initialPhaseFullData.options.find(opt => parseInt(opt.value) >= 5000) ||
      (initialPhaseFullData.options.length > 0 ? initialPhaseFullData.options[0] : null)
    if (suitableOption) {
      defaultOptionValue = suitableOption.value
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
      selectedBalance.value = '5K'
    }
  } else {
    selectedBalance.value = '5K'
  }
  console.log('Initial selectedBalance:', selectedBalance.value)

  // 在组件挂载后检查是否需要滑动
  nextTick(() => {
    checkNeedsScroll()
  })
})

const currentConditionData = computed(() => {
  console.log('currentBalanceValue.value: ', currentBalanceValue.value)
  const balanceKey = currentBalanceValue.value.toString()
  console.log('balanceKey: ', balanceKey)
  let dataToUse = null
  if (selectedPhase.value === 'one-phase') {
    dataToUse = onePhaseAllData.value?.homeData
  } else if (selectedPhase.value === 'two-phase') {
    dataToUse = twoPhaseAllData.value?.homeData
  } else if (selectedPhase.value === 'instant') {
    dataToUse = instantAllData.value?.homeData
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
    console.log(`Phase changed from ${oldValue} to ${newValue}`)

    // 当切换到instant时，自动设置为pro类型
    if (newValue === 'instant') {
      selectedVbsType.value = 'pro'
    }

    const newPhaseFullData =
      newValue === 'one-phase'
        ? onePhaseAllData.value
        : newValue === 'two-phase'
          ? twoPhaseAllData.value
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
      selectedPhase.value === 'one-phase' ? 1 : selectedPhase.value === 'two-phase' ? 0 : 3,
    accountType: selectedVbsType.value,
    balance: currentBalanceValue.value
  }
  router.push({ name: ROUTES.ADD_CHALLENGE, query: params })
}

const handleGoTerms = () => {
  router.push({ name: ROUTES.TERMS })
}

// 获取是否当前的值是否是null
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
</script>

<style lang="scss" scoped>
.account-size-container {
  position: relative;
  padding: 40px 16px 0;
  color: #fff;
  overflow: hidden;
}

.account-size-title {
  font-family: $font-family-sf-ui-display;

  // font-size: 22px;
  // font-weight: 800;
  font-size: 30px;
  font-weight: bold;
  line-height: 36px;
  margin-bottom: 24px;
  text-align: center;
}

// 阶段选择器
.phase-selector {
  position: relative;
  display: flex;
  justify-content: center;
  width: 300px;
  height: 44px;
  margin: 0 auto 16px;
  padding: 2px;
  background: rgba(#fff, 10%);
  border-radius: 12px;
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
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    height: 40px;
    font-family: $font-family-sf-ui-display;
    font-size: 15px;
    font-weight: 500;
    border-radius: 12px;

    &:active {
      opacity: 0.8;
    }

    &.active {
      background: #e25728;
    }
  }
}

// VBS类型选择器
.vbs-selector {
  display: flex;
  justify-content: center;
  width: 240px;
  height: 44px;
  margin: 0 auto 16px;
  padding: 2px;
  overflow: hidden;
  background: rgba(#fff, 10%);
  border-radius: 12px;

  &.single-option {
    width: 120px;
  }

  .vbs-option {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    height: 40px;
    font-family: $font-family-sf-ui-display;
    font-size: 15px;
    font-weight: 500;
    border-radius: 12px;

    &:active {
      opacity: 0.8;
    }

    &.active {
      background: #e25728;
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
  color: #07b67a;
  font-size: 12px;
  text-align: center;
  margin-bottom: 16px;

  .success-icon {
    margin-right: 4px;
    font-size: 12px;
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
    font-size: 12px;

    .success-icon {
      margin-right: 4px;
      font-size: 12px;
    }
  }
}

// 余额选择器
.balance-selector {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  margin-bottom: 24px;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  // background-color: #0a2234;
  background: #194a53;
  border-radius: 12px;

  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }

  &.needs-scroll {
    margin-right: -15px;
    border-radius: 12px 0 0 12px;
  }

  .balance-option {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 60px;
    height: 40px;
    margin: 2px 3px 2px 2px;
    padding: 8px 16px;

    // background: #174155;
    color: #fff;
    font-family: $font-family-sf-ui-display;
    font-size: 15px;

    // font-weight: 500;
    font-weight: normal;
    line-height: normal;
    text-align: center;
    min-width: 54px;
    flex-shrink: 0;
    transition: all 0.2s ease;
    border-radius: 12px;

    &:first-child {
      // margin-left: 8px;
    }

    &:last-child {
      // margin-right: 8px;
    }

    &:active {
      opacity: 0.8;
    }

    &.active {
      background: #e25728;
      color: #fff;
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
  background: rgb(255 255 255 / 10%);
  border-radius: 12px;

  &:last-child {
    margin-bottom: 0;
  }
}

.step-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 12px 16px;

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

  .step-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;

    // border-bottom: 1px solid rgb(255 255 255 / 5%);

    &:last-child {
      border-bottom: none;
    }

    // 奖励周期高亮样式 - 背景色方案
    &.reward-cycles-highlight {
      margin: 0 -16px;
      padding: 10px 16px;
      background: #e25728;
      border-radius: 8px;
    }

    // 奖励周期高亮样式 - 字体颜色方案（备选）
    // &.reward-cycles-highlight {
    //   .row-label {
    //     color: #e25728;
    //   }
    //   .step-values {
    //     color: #e25728;
    //     font-weight: 600;
    //   }
    // }

    .row-label {
      display: flex;
      align-items: center;
      color: rgb(255 255 255 / 80%);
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
        color: #e25728;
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

  .price-display {
    margin: 32px 0 24px;
    color: #fff;
    font-family: $font-family-sf-ui-display;
    font-size: 28px;
    font-weight: bold;
    line-height: 24px;
    text-align: center;
  }

  .buy-challenge-button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 134px;
    height: 42px;
    padding: 0;
    background: #e25728;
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
