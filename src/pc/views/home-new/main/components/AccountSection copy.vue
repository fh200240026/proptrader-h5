<template>
  <section class="account-section">
    <div class="title-container">
      <h2 class="section-title">
        Select Your <span class="logo-in-text">V</span> Preferred Account Size
        <br />
        To Begin The Challenge !
      </h2>
      <p class="section-subtitle">
        Once You Meet The Trading Objectives
        <br />You'll Unlock A Funded Account And Start Earning Your Share Of The Profits.
      </p>
    </div>

    <!-- Selectors -->
    <div class="selectors-wrapper">
      <div
        class="phase-selector"
        v-option-group="{ value: selectedPhase, onChange: val => (selectedPhase = val) }"
      >
        <div
          class="phase-option"
          :class="{ active: selectedPhase === 'instant' }"
          data-option="instant"
        >
          Instant
        </div>
        <div
          class="phase-option"
          :class="{ active: selectedPhase === 'one-phase' }"
          data-option="one-phase"
        >
          1 Step
        </div>
        <div
          class="phase-option"
          :class="{ active: selectedPhase === 'two-phase' }"
          data-option="two-phase"
        >
          2 Step
        </div>
        <div
          class="phase-option"
          :class="{ active: selectedPhase === 'climber' }"
          data-option="climber"
        >
          Climber
        </div>
      </div>

      <div
        class="type-selector"
        v-option-group="{ value: selectedVbsType, onChange: val => (selectedVbsType = val) }"
      >
        <div
          class="type-option"
          :class="{ active: selectedVbsType === 'basic' }"
          data-option="basic"
        >
          V Basic
        </div>
        <div class="type-option" :class="{ active: selectedVbsType === 'pro' }" data-option="pro">
          V Pro
        </div>
      </div>

      <div class="feature-toggle">
        <svg
          class="checkmark-icon"
          width="12"
          height="9"
          viewBox="0 0 12 9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.0768 0.8L4.55676 7.31998L1.27676 4.03998"
            stroke="white"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        Overnight And Weekend
      </div>

      <div
        class="balance-selector"
        v-option-group="{ value: selectedBalance, onChange: val => (selectedBalance = val) }"
      >
        <div
          v-for="b in balanceOptions"
          :key="b"
          class="balance-option"
          :class="{ active: selectedBalance === b }"
          :data-option="b"
        >
          ${{ b }}
        </div>
      </div>
    </div>

    <!-- Data Table -->
    <div v-loading="{ show: accountSizeLoading }" class="table-wrapper">
      <div class="table-row table-header">
        <div class="table-cell">Account Size</div>
        <div v-for="(step, index) in currentConditionData" :key="index" class="table-cell">
          <p>{{ getStepTitle(index) }}</p>
          <span class="step-subtitle">{{ getStepSubtitle(index) }}</span>
        </div>
      </div>
      <div class="table-row">
        <div class="table-cell label">
          Fees
          <svg class="arrow-down" width="8" height="5" viewBox="0 0 8 5" fill="none">
            <path d="M1 1L4 4L7 1" stroke="#8297C0" stroke-linecap="round" />
          </svg>
        </div>
        <div class="table-cell">
          <span class="price-main">{{ fees.step1 }}</span
          ><span class="price-original">{{ originalPrice }}</span>
        </div>
        <div class="table-cell">{{ fees.step2 }}</div>
        <div class="table-cell">{{ fees.step3 }}</div>
      </div>
      <div class="table-row">
        <div class="table-cell label">
          Profit Target<svg class="arrow-down" width="8" height="5" viewBox="0 0 8 5" fill="none">
            <path d="M1 1L4 4L7 1" stroke="#8297C0" stroke-linecap="round" />
          </svg>
        </div>
        <div class="table-cell">{{ profitTarget.step1 }}</div>
        <div class="table-cell">{{ profitTarget.step2 }}</div>
        <div class="table-cell">{{ profitTarget.step3 }}</div>
      </div>
      <div class="table-row">
        <div class="table-cell label">
          Max Daily Loss<svg class="arrow-down" width="8" height="5" viewBox="0 0 8 5" fill="none">
            <path d="M1 1L4 4L7 1" stroke="#8297C0" stroke-linecap="round" />
          </svg>
        </div>
        <div class="table-cell">{{ maxDailyLoss.step1 }}</div>
        <div class="table-cell">{{ maxDailyLoss.step2 }}</div>
        <div class="table-cell">{{ maxDailyLoss.step3 }}</div>
      </div>
      <div class="table-row">
        <div class="table-cell label">
          Max Total Loss<svg class="arrow-down" width="8" height="5" viewBox="0 0 8 5" fill="none">
            <path d="M1 1L4 4L7 1" stroke="#8297C0" stroke-linecap="round" />
          </svg>
        </div>
        <div class="table-cell">{{ maxTotalLoss.step1 }}</div>
        <div class="table-cell">{{ maxTotalLoss.step2 }}</div>
        <div class="table-cell">{{ maxTotalLoss.step3 }}</div>
      </div>
      <div class="table-row">
        <div class="table-cell label">
          Minimum Trading Days<svg
            class="arrow-down"
            width="8"
            height="5"
            viewBox="0 0 8 5"
            fill="none"
          >
            <path d="M1 1L4 4L7 1" stroke="#8297C0" stroke-linecap="round" />
          </svg>
        </div>
        <div class="table-cell">{{ minTradingDays.step1 }}</div>
        <div class="table-cell">{{ minTradingDays.step2 }}</div>
        <div class="table-cell">{{ minTradingDays.step3 }}</div>
      </div>
      <div class="table-row">
        <div class="table-cell label">
          Total Period<svg class="arrow-down" width="8" height="5" viewBox="0 0 8 5" fill="none">
            <path d="M1 1L4 4L7 1" stroke="#8297C0" stroke-linecap="round" />
          </svg>
        </div>
        <div class="table-cell">{{ tradingPeriod.step1 }}</div>
        <div class="table-cell">{{ tradingPeriod.step2 }}</div>
        <div class="table-cell">{{ tradingPeriod.step3 }}</div>
      </div>
    </div>

    <!-- Purchase Section -->
    <div class="purchase-wrapper">
      <!-- Climber special price display -->
      <div v-if="selectedPhase === 'climber'" class="climber-price-container">
        <div class="price-step-section">
          <div class="price-header">
            <div class="price-title">Price Description</div>
          </div>
          <div class="price-content">
            <div class="price-row">
              <div class="price-step-header" @click="toggleStep1Expanded">
                <span class="price-step-label">
                  Step 1:
                  <span class="price-amount">${{ firstStepPrice }}</span>
                </span>
                <svg
                  class="arrow-down"
                  :class="{ expanded: step1Expanded }"
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 1.5L6 6.5L11 1.5"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div v-show="step1Expanded" class="price-step-desc">
                Pay for the first challenge ${{ firstStepPrice }}.
              </div>
            </div>
            <div class="price-row">
              <div class="price-step-header" @click="toggleStep2Expanded">
                <span class="price-step-label">
                  Step 2:
                  <span class="price-amount">${{ secondStepPrice }}</span>
                  Pay only after passing step 1
                </span>
                <svg
                  class="arrow-down"
                  :class="{ expanded: step2Expanded }"
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 1.5L6 6.5L11 1.5"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div v-show="step2Expanded" class="price-step-desc">
                Pay ${{ secondStepPrice }} for the second challenge only after you have successfully
                passed Step 1.
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Other types price display -->
      <div v-else class="price-display">{{ currentPrice }} For {{ selectedBalance }} Account</div>

      <StartChallengeButton
        text="Buy Challenge"
        min-width="3.2rem"
        min-height="0.56rem"
        :ellipse-style="1"
        @click="goToChallenge"
      />
      <div class="terms-links">
        <a href="#">
          Price Comparison
          <svg class="arrow-down" width="8" height="5" viewBox="0 0 8 5" fill="none">
            <path d="M1 1L4 4L7 1" stroke="#8297C0" stroke-linecap="round" />
          </svg>
        </a>
        <p>
          Please Check
          <a class="terms-link" href="#" @click.prevent="handleGoTerms">Terms Of Use</a> For
          Detailed Info
        </p>
      </div>
    </div>

    <PdfPreviewDialog
      v-model:visible="showPdfDialog"
      :pdf-url="currentPdfUrl"
      :title="currentPdfTitle"
      :confirm-text="t('ADD_CHALLENGE.I_UNDERSTAND')"
      @close="showPdfDialog = false"
    />
  </section>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAccountPriceStore } from '@/stores/account-price'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth-dialog'
import StartChallengeButton from './StartChallengeButton.vue'
import PdfPreviewDialog from '@/pc/components/common/PdfPreviewDialog.vue'

defineOptions({ name: 'AccountSection' })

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
const selectedBalance = ref('10K')

const step1Expanded = ref(false)
const step2Expanded = ref(false)
const toggleStep1Expanded = () => {
  step1Expanded.value = !step1Expanded.value
}
const toggleStep2Expanded = () => {
  step2Expanded.value = !step2Expanded.value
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
  return ['2K', '5K', '10K', '25K', '50K', '100K']
})

const currentBalanceValue = computed(() => formatDisplayToBalance(selectedBalance.value))

const fetchAllPhaseData = async () => {
  accountSizeLoading.value = true
  try {
    const [onePhaseData, twoPhaseData, instantData, climberData] = await Promise.all([
      accountPriceStore.refreshAccountPriceData({ challengeType: 1 }), // one-phase
      accountPriceStore.refreshAccountPriceData({ challengeType: 0 }), // two-phase
      accountPriceStore.refreshAccountPriceData({ challengeType: 3 }), // instant
      accountPriceStore.refreshAccountPriceData({ challengeType: 4 }) // climber
    ])

    onePhaseAllData.value = JSON.parse(JSON.stringify(onePhaseData))
    twoPhaseAllData.value = JSON.parse(JSON.stringify(twoPhaseData))
    instantAllData.value = JSON.parse(JSON.stringify(instantData))
    climberAllData.value = JSON.parse(JSON.stringify(climberData))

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
    twoPhaseAllData.value = twoPhaseAllData.value || { options: [], homeData: {} }
    onePhaseAllData.value = onePhaseAllData.value || { options: [], homeData: {} }
    instantAllData.value = instantAllData.value || { options: [], homeData: {} }
    climberAllData.value = climberAllData.value || { options: [], homeData: {} }
  } finally {
    accountSizeLoading.value = false
  }
}

onMounted(async () => {
  await fetchAllPhaseData()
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
  if (!data || data.length === 0) return { step1: '-', step2: '-', step3: '-' }
  const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
  const step2 = data[1]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
  const step3 = data[2]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
  return {
    step1: step1?.value || '-',
    step2: step2?.value || '-',
    step3: step3?.value || '-'
  }
})

const originalPrice = computed(() => {
  const data = currentConditionData.value
  if (!data || data.length === 0) return ''
  const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
  return step1?.originalPrice || ''
})

const currentPrice = computed(() => fees.value.step1)

const profitTarget = computed(() => {
  const data = currentConditionData.value
  if (!data || data.length === 0) return { step1: '-', step2: '-', step3: '-' }
  const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'))
  const step2 = data[1]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'))
  const step3 = data[2]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'))
  return {
    step1: step1?.value || '-',
    step2: step2?.value || '-',
    step3: step3?.value || '-'
  }
})

const maxDailyLoss = computed(() => {
  const data = currentConditionData.value
  if (!data || data.length === 0) return { step1: '-', step2: '-', step3: '-' }
  const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'))
  const step2 = data[1]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'))
  const step3 = data[2]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'))
  return {
    step1: step1?.value || '-',
    step2: step2?.value || '-',
    step3: step3?.value || '-'
  }
})

const maxTotalLoss = computed(() => {
  const data = currentConditionData.value
  if (!data || data.length === 0) return { step1: '-', step2: '-', step3: '-' }
  const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'))
  const step2 = data[1]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'))
  const step3 = data[2]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'))
  return {
    step1: step1?.value || '-',
    step2: step2?.value || '-',
    step3: step3?.value || '-'
  }
})

const minTradingDays = computed(() => {
  const data = currentConditionData.value
  if (!data || data.length === 0) return { step1: '-', step2: '-', step3: '-' }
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
    step1: step1?.value || '-',
    step2: step2?.value || '-',
    step3: step3?.value || '-'
  }
})

const tradingPeriod = computed(() => {
  const data = currentConditionData.value
  if (!data || data.length === 0) return { step1: '-', step2: '-', step3: '-' }
  const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'))
  const step2 = data[1]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'))
  const step3 = data[2]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'))
  return {
    step1: step1?.value || 'Unlimited',
    step2: step2?.value || 'Unlimited',
    step3: step3?.value || 'Unlimited'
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

const firstStepPrice = computed(() => {
  if (selectedPhase.value !== 'climber') return ''
  const currentOption = getCurrentOption.value
  return currentOption?.firstStepPrice || '...'
})

const secondStepPrice = computed(() => {
  if (selectedPhase.value !== 'climber') return ''
  const currentOption = getCurrentOption.value
  return currentOption?.secondStepPrice || '...'
})

watch(selectedPhase, (newValue, oldValue) => {
  if (newValue && newValue !== oldValue) {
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
      const currentBalanceIsValid = newPhaseFullData.options.some(
        opt => formatBalanceToDisplay(opt.value) === selectedBalance.value
      )
      if (!currentBalanceIsValid && newPhaseFullData.options.length > 0) {
        selectedBalance.value = formatBalanceToDisplay(newPhaseFullData.options[0].value)
      }
    }
    // reset climber price expansion
    step1Expanded.value = false
    step2Expanded.value = false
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

const showPdfDialog = ref(false)
const currentPdfUrl = ref('')
const currentPdfTitle = ref('')
const challengeTypePdfMap = {
  0: '/Vprop Trader 2-Step Account PTC (Updated 04072025).pdf',
  1: '/Vprop Trader 1-Step Account PTC (Updated 04072025).pdf',
  3: '/Vprop Trader Instant Account PTC (Updated 07072025).pdf',
  4: '/Vprop Trader Climber Account PTC (Updated 01072025).pdf'
}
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
  const pdfFileName =
    challengeTypePdfMap[currentChallengeType.value] || '/VProp Trader Terms and Conditions.pdf'
  currentPdfUrl.value = pdfFileName
  currentPdfTitle.value = t('HOME.TERMS.TERMS_OF_USE')
  showPdfDialog.value = true
}

const stepSubtitleMap = computed(() => ({
  instant: { 0: 'Prop Trader' },
  'one-phase': { 0: 'Challenge Phase', 1: 'Prop Trader' },
  'two-phase': { 0: 'Challenge Phase', 1: 'Evaluation Phase', 2: 'Prop Trader' },
  climber: { 0: 'Challenge Phase', 1: 'Evaluation Phase', 2: 'Prop Trader' }
}))

const getStepTitle = index => `Step ${index + 1}`
const getStepSubtitle = index => stepSubtitleMap.value[selectedPhase.value]?.[index] || ''
</script>

<style lang="scss" scoped>
.account-section {
  margin: 1rem auto;
  background: #060811;
  color: #fff;
  text-align: center;
}

.title-container {
  margin-bottom: 0.8rem;

  .section-title {
    margin-bottom: 0.2rem;

    .logo-in-text {
      color: #3b82f6;
      font-family: 'Times New Roman', Times, serif;
      font-style: italic;
    }
  }

  .section-subtitle {
    margin: 0 auto;
    max-width: 9.6rem;
  }
}

.selectors-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  margin-bottom: 0.4rem;
}

.phase-selector,
.type-selector,
.balance-selector {
  display: flex;
  padding: 0.04rem;
  background: rgb(255 255 255 / 8%);
  border-radius: 0.1rem;
}

.phase-option,
.type-option,
.balance-option {
  padding: 0.1rem 0.2rem;
  border-radius: 0.08rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.16rem;

  &.active {
    background: #3b76ec;
    font-weight: 600;
  }
}

.balance-selector {
  gap: 0.08rem;
}

.feature-toggle {
  display: flex;
  align-items: center;
  font-size: 0.14rem;
  gap: 0.08rem;

  .checkmark-icon {
    color: #fff;
  }
}

.table-wrapper {
  max-width: 12rem;
  margin: 0 auto;
  border-radius: 0.2rem;
  background: linear-gradient(180deg, rgb(30 41 59 / 40%), rgb(15 23 42 / 40%));
  border: 1px solid rgb(255 255 255 / 10%);
  overflow: hidden;
}

.table-row {
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  border-bottom: 1px solid rgb(255 255 255 / 10%);

  &:last-child {
    border-bottom: none;
  }
}

.table-cell {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0.2rem;
  border-right: 1px solid rgb(255 255 255 / 10%);

  &:last-child {
    border-right: none;
  }

  &.label {
    flex-direction: row;
    justify-content: flex-start;
    color: #8297c0;
    font-size: 0.16rem;
    gap: 0.08rem;

    .arrow-down {
      width: 0.1rem;
      height: 0.1rem;
    }
  }
}

.table-header .table-cell {
  font-size: 0.2rem;
  font-weight: 600;

  .step-subtitle {
    color: #8297c0;
    font-size: 0.14rem;
    font-weight: 400;
    margin-top: 0.04rem;
  }
}

.price-main {
  color: #3b82f6;
  font-size: 0.18rem;
  font-weight: 600;
}

.price-original {
  text-decoration: line-through;
  color: #8297c0;
  font-size: 0.14rem;
  margin-left: 0.08rem;
}

.purchase-wrapper {
  margin-top: 0.6rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
}

.climber-price-container {
  width: 100%;
  max-width: 5.4rem;
  margin: 0 auto 0.2rem;

  .price-step-section {
    width: 100%;
    background: rgb(255 255 255 / 8%);
    border-radius: 0.16rem;
    backdrop-filter: blur(20px);
  }

  .price-header {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0.2rem 0.24rem;

    .price-title {
      color: #fff;
      font-size: 0.2rem;
      font-weight: 700;
      text-align: center;
    }
  }

  .price-content {
    padding: 0 0.24rem 0.2rem;

    .price-row {
      margin-bottom: 0.12rem;

      &:last-child {
        margin-bottom: 0;
      }

      .price-step-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        padding: 0.08rem 0;
        transition: all 0.2s ease;

        &:hover {
          opacity: 0.8;
        }

        .arrow-down {
          width: 0.16rem;
          height: 0.16rem;
          color: rgb(255 255 255 / 60%);
          font-size: 0.16rem;
          transform: rotate(0deg);
          transition: transform 0.3s ease;

          &.expanded {
            transform: rotate(180deg);
          }
        }
      }

      .price-step-label {
        flex: 1;
        color: #fff;
        font-size: 0.18rem;
        font-weight: 600;
        text-align: left;

        .price-amount {
          margin: 0 0.04rem;
          color: #3b82f6;
          font-weight: 700;
        }
      }

      .price-step-desc {
        color: rgb(255 255 255 / 80%);
        font-size: 0.14rem;
        font-weight: normal;
        line-height: 1.4;
        margin-top: 0.12rem;
        padding-left: 0.12rem;
        border-left: 3px solid rgb(255 255 255 / 20%);
        text-align: left;
      }
    }
  }
}

.price-display {
  color: #3b82f6;
  font-size: 0.36rem;
  font-weight: 700;
}

.terms-links {
  display: flex;
  flex-direction: column;
  color: #8297c0;
  font-size: 0.14rem;
  gap: 0.1rem;

  a {
    color: #8297c0;
    text-decoration: none;

    .arrow-down {
      margin-left: 0.04rem;
    }

    &.terms-link {
      text-decoration: underline;
    }
  }
}
</style>
