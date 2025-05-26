<template>
  <div class="pc-account-size-container">
    <div class="pc-content-wrapper">
      <div class="pc-title-section">
        <h1 class="pc-main-title">
          {{ t('HOME.ACCOUNTSIZE.CHOOSE_YOUR_ACCOUNT_SIZE') }}
        </h1>
        <p class="pc-subtitle">
          {{ t('HOME.ACCOUNTSIZE.SUBTITLE_TEXT') }}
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
            :class="{ active: selectedPhase === 'one-phase' }"
            data-option="one-phase"
          >
            <div class="pc-popular-tag">Most Popular</div>
            {{ t('HOME.ACCOUNTSIZE.ONE_PHASE') }}
          </div>
          <div
            class="pc-phase-option"
            :class="{ active: selectedPhase === 'two-phase' }"
            data-option="two-phase"
          >
            {{ t('HOME.ACCOUNTSIZE.TWO_PHASE') }}
          </div>
        </div>

        <!-- VBS类型选择器 -->
        <div
          class="pc-vbs-selector"
          v-option-group="{
            value: selectedVbsType,
            onChange: val => (selectedVbsType = val)
          }"
        >
          <div
            class="pc-vbs-option"
            :class="{ active: selectedVbsType === 'basic' }"
            data-option="basic"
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
          <div class="pc-feature-item">
            <van-icon name="success" class="success-icon" />
            {{ t('HOME.ACCOUNTSIZE.OVERNIGHT_WEEKEND') }}
          </div>
          <div class="pc-feature-item">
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
      <div class="pc-steps-container">
        <div class="pc-step-card" v-for="(data, index) in currentConditionData" :key="index">
          <div class="pc-step-header">
            <div class="pc-step-icon-wrapper">
              <div class="pc-step-icon" :class="`pc-step${index + 1}-icon`"></div>
              <div class="pc-step-title-wrapper">
                <div class="pc-step-label">{{ t('HOME.ACCOUNTSIZE.STEP') }} {{ index + 1 }}</div>
                <div class="pc-step-title">
                  <template v-if="index === 0">{{
                    t('HOME.ACCOUNTSIZE.CHALLENGE_PHASE')
                  }}</template>
                  <template v-else-if="index === 1 && selectedPhase === 'two-phase'">{{
                    t('HOME.ACCOUNTSIZE.EVALUATION_PHASE')
                  }}</template>
                  <template v-else-if="index === 1 && selectedPhase === 'one-phase'">{{
                    t('HOME.ACCOUNTSIZE.PROP_TRADER')
                  }}</template>
                  <template v-else>{{ t('HOME.ACCOUNTSIZE.PROP_TRADER') }}</template>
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
                  @click="showInfoDialog(tableRows[0])"
                />
              </div>
              <div class="pc-step-value">
                <template v-if="index === 0">
                  <span class="pc-price-text">{{ fees.step1 }}</span>
                  <span class="pc-original-price" v-if="originalPrice">{{ originalPrice }}</span>
                </template>
                <template v-else-if="index === 1">{{ fees.step2 }}</template>
                <template v-else>{{ fees.step3 }}</template>
              </div>
            </div>

            <!-- 利润目标 -->
            <div v-if="!getCurrentValueIsNull(profitTarget, index + 1)" class="pc-step-row">
              <div class="pc-row-label">
                {{ t('HOME.ACCOUNTSIZE.PROFIT_TARGET') }}
                <img
                  src="@/assets/images/home/home-info-tip@2x.png"
                  class="pc-info-icon"
                  @click="showInfoDialog(tableRows[1])"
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
                  @click="showInfoDialog(tableRows[2])"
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
                  @click="showInfoDialog(tableRows[3])"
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
                  @click="showInfoDialog(tableRows[4])"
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
                  @click="showInfoDialog(tableRows[5])"
                />
              </div>
              <div class="pc-step-value">
                <template v-if="index === 0">{{ tradingPeriod.step1 }}</template>
                <template v-else-if="index === 1">{{ tradingPeriod.step2 }}</template>
                <template v-else>{{ tradingPeriod.step3 }}</template>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 价格和购买按钮 -->
      <div class="pc-purchase-section">
        <div class="pc-price-display">
          {{ currentPrice }} {{ t('HOME.ACCOUNTSIZE.FOR_ACCOUNT', { balance: selectedBalance }) }}
        </div>
        <button class="pc-buy-button" @click="goToChallenge">
          {{ t('HOME.ACCOUNTSIZE.BUY_CHALLENGE') }}
        </button>
      </div>
    </div>

    <!-- 信息弹窗 -->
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

const onePhaseAllData = ref(null)
const twoPhaseAllData = ref(null)

const selectedPhase = ref('one-phase')
const selectedVbsType = ref('basic')
const selectedBalance = ref('')

const balanceOptions = computed(() => {
  let currentPhaseFullData = null
  if (selectedPhase.value === 'one-phase' && onePhaseAllData.value) {
    currentPhaseFullData = onePhaseAllData.value
  } else if (selectedPhase.value === 'two-phase' && twoPhaseAllData.value) {
    currentPhaseFullData = twoPhaseAllData.value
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
  { key: 'TOTAL_PERIOD', type: 'tradingPeriod' }
]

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
    const dialogContent = {
      title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
      message: t(`TRADING_CONDITIONS_INFO.${row.type}.message${isTwo}`)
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
  try {
    console.log('Fetching data for one-phase...')
    await accountPriceStore.refreshAccountPriceData({ challengeType: 1 })
    onePhaseAllData.value = JSON.parse(JSON.stringify(accountPriceStore.accountPriceData))
    console.log('One-phase data fetched:', onePhaseAllData.value)

    console.log('Fetching data for two-phase...')
    await accountPriceStore.refreshAccountPriceData({ challengeType: 0 })
    twoPhaseAllData.value = JSON.parse(JSON.stringify(accountPriceStore.accountPriceData))
    console.log('Two-phase data fetched:', twoPhaseAllData.value)

    const initialChallengeType = selectedPhase.value === 'one-phase' ? 1 : 0
    console.log(
      `Restoring store to initial phase: ${selectedPhase.value} (type: ${initialChallengeType})`
    )
    await accountPriceStore.refreshAccountPriceData({ challengeType: initialChallengeType })
  } catch (error) {
    console.error('Error fetching all account price data:', error)
    twoPhaseAllData.value = twoPhaseAllData.value || { options: [], homeData: {} }
  }
}

onMounted(async () => {
  console.log('AccountSize component mounted')
  selectedPhase.value = 'one-phase'
  selectedVbsType.value = 'basic'

  await fetchAllPhaseData()

  const initialPhaseFullData =
    selectedPhase.value === 'one-phase' ? onePhaseAllData.value : twoPhaseAllData.value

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
})

const currentConditionData = computed(() => {
  console.log('currentBalanceValue.value: ', currentBalanceValue.value)
  const balanceKey = currentBalanceValue.value.toString()
  console.log('balanceKey: ', balanceKey)
  let dataToUse = null
  if (selectedPhase.value === 'one-phase') {
    dataToUse = onePhaseAllData.value?.homeData
  } else {
    dataToUse = twoPhaseAllData.value?.homeData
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

    const newPhaseFullData =
      newValue === 'one-phase' ? onePhaseAllData.value : twoPhaseAllData.value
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
    challengeType: selectedPhase.value === 'one-phase' ? 1 : 0,
    accountType: selectedVbsType.value,
    balance: currentBalanceValue.value
  }
  router.push({ name: ROUTES.ADD_CHALLENGE, query: params })
}

const getCurrentValueIsNull = (item, index) => {
  return !item[`step${index}`] || ['/', 'N/A'].includes(item[`step${index}`])
}
</script>

<style lang="scss" scoped>
.pc-account-size-container {
  position: relative;
  width: 100%;
  padding: 60px 0;
  background: transparent;
  color: #fff;
}

.pc-content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
}

.pc-title-section {
  text-align: center;
  margin-bottom: 40px;

  .pc-main-title {
    color: #fff;
    font-size: 48px;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 16px;
  }

  .pc-subtitle {
    margin: 0 auto;
    color: rgb(255 255 255 / 80%);
    font-size: 18px;
    font-weight: 400;
    line-height: 1.4;
    max-width: 600px;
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
  width: 280px;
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
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 500;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;

    &.active {
      background: #e25728;
      color: #fff;
    }

    .pc-popular-tag {
      position: absolute;
      top: -8px;
      left: 50%;
      padding: 2px 8px;
      background: #e25728;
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

  .pc-vbs-option {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 500;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;

    &.active {
      background: #e25728;
      color: #fff;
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
    font-size: 14px;

    .success-icon {
      margin-right: 6px;
      font-size: 14px;
    }
  }

  .pc-pro-features {
    display: flex;
    gap: 24px;
  }
}

.pc-balance-selector {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 48px;
  padding: 8px;
  background: rgb(25 74 83 / 80%);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;

  .pc-balance-option {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 12px 20px;
    font-size: 16px;
    font-weight: 500;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    min-width: 80px;

    &.active {
      background: #e25728;
      color: #fff;
    }

    &:hover:not(.active) {
      background: rgb(255 255 255 / 10%);
    }
  }
}

.pc-steps-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 48px;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
}

.pc-step-card {
  padding: 24px;
  background: rgb(255 255 255 / 8%);
  border-radius: 16px;
  backdrop-filter: blur(20px);
  border: 1px solid rgb(255 255 255 / 10%);
}

.pc-step-header {
  margin-bottom: 20px;

  .pc-step-icon-wrapper {
    display: flex;
    align-items: center;
    gap: 12px;

    .pc-step-icon {
      width: 32px;
      height: 32px;
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
    }

    .pc-step-title-wrapper {
      .pc-step-label {
        color: rgb(255 255 255 / 70%);
        font-size: 14px;
        font-weight: 500;
        margin-bottom: 4px;
      }

      .pc-step-title {
        color: #fff;
        font-size: 20px;
        font-weight: 600;
      }
    }
  }
}

.pc-step1-icon {
  background-image: url('@/assets/images/home/home-step1-icon@2x.png');
}

.pc-step2-icon {
  background-image: url('@/assets/images/home/home-step2-icon@2x.png');
}

.pc-step3-icon {
  background-image: url('@/assets/images/home/home-step3-icon@2x.png');
}

.pc-step-content {
  .pc-step-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid rgb(255 255 255 / 5%);

    &:last-child {
      border-bottom: none;
    }

    .pc-row-label {
      display: flex;
      align-items: center;
      color: rgb(255 255 255 / 80%);
      font-size: 14px;

      .pc-info-icon {
        width: 14px;
        height: 14px;
        margin-left: 8px;
        cursor: pointer;
        opacity: 0.6;
        transition: opacity 0.3s ease;

        &:hover {
          opacity: 1;
        }
      }
    }

    .pc-step-value {
      color: #fff;
      font-size: 16px;
      font-weight: 600;
      text-align: right;

      .pc-price-text {
        color: #e25728;
      }

      .pc-original-price {
        color: rgb(255 255 255 / 50%);
        text-decoration: line-through;
        margin-left: 8px;
        font-size: 14px;
      }
    }
  }
}

.pc-purchase-section {
  text-align: center;

  .pc-price-display {
    color: #fff;
    font-size: 36px;
    font-weight: 700;
    margin-bottom: 24px;
  }

  .pc-buy-button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    padding: 16px 32px;
    background: #e25728;
    color: #fff;
    font-size: 18px;
    font-weight: 600;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: #c64620;
      transform: translateY(-2px);
    }

    &:active {
      transform: translateY(0);
    }
  }
}

// 响应式设计
@media (width <= 1200px) {
  .pc-content-wrapper {
    padding: 0 20px;
  }

  .pc-main-title {
    font-size: 36px;
  }
}

@media (width <= 900px) {
  .pc-steps-container {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
}

@media (width <= 768px) {
  .pc-selectors {
    gap: 16px;
  }

  .pc-phase-selector,
  .pc-vbs-selector {
    width: 100%;
    max-width: 320px;
  }

  .pc-balance-selector {
    flex-wrap: wrap;
    gap: 6px;

    .pc-balance-option {
      min-width: 60px;
      padding: 10px 16px;
      font-size: 14px;
    }
  }

  .pc-purchase-section .pc-price-display {
    font-size: 28px;
  }

  .pc-main-title {
    font-size: 32px;
  }

  .pc-subtitle {
    font-size: 16px;
  }
}
</style>
