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

      <div class="line-divider"></div>

      <div class="type-and-feature-group">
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

        <div class="features-container">
          <div v-if="selectedVbsType === 'basic'" class="feature-toggle">
            <svg
              class="checkmark-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M4.5 9.45455L7.83333 12L14.5 5"
                stroke="#516DA7"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
            Leverage 1:100
          </div>
          <template v-else>
            <div v-if="selectedPhase !== 'instant'" class="feature-toggle">
              <svg
                class="checkmark-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M4.5 9.45455L7.83333 12L14.5 5"
                  stroke="#516DA7"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
              Overnight And Weekend
            </div>
            <div v-if="selectedPhase !== 'instant'" class="feature-toggle">
              <svg
                class="checkmark-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M4.5 9.45455L7.83333 12L14.5 5"
                  stroke="#516DA7"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
              During news releases
            </div>
            <div class="feature-toggle">
              <svg
                class="checkmark-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M4.5 9.45455L7.83333 12L14.5 5"
                  stroke="#516DA7"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
              Leverage 1:30
            </div>
          </template>
        </div>
      </div>

      <div class="line-divider"></div>

      <div class="balance-selector-wrapper">
        <div class="balance-selector">
          <div
            v-for="b in balanceOptions"
            :key="b"
            class="balance-option"
            :class="{ active: selectedBalance === b }"
            @click="selectedBalance = b"
          >
            ${{ b }}
          </div>
        </div>
      </div>
      <div class="line-divider"></div>
    </div>

    <!-- Quick Comparison Toggle -->
    <div class="quick-comparison-switch">
      <el-switch v-model="quickComparison" size="large"></el-switch>
      <span style="margin-left: 10px">Quick Overview</span>
    </div>

    <!-- Normal Table -->
    <div
      v-if="!quickComparison"
      v-el-loading="{ show: accountSizeLoading }"
      class="table-container"
    >
      <div class="ellipse"></div>

      <!-- Vertical Lines -->
      <div
        v-for="(style, index) in verticalLineStyles"
        :key="`v-line-${index}`"
        class="vertical-line"
        :style="style"
      ></div>

      <div class="table-row table-header" :style="tableGridStyle">
        <div class="table-cell">Account Size</div>
        <div v-for="(step, index) in currentConditionData" :key="index" class="table-cell">
          <p>{{ getStepTitle(index) }}</p>
          <span class="step-subtitle">{{ getStepSubtitle(index) }}</span>
        </div>
      </div>

      <template v-for="row in tableRowsData" :key="row.id">
        <div class="table-row" :style="tableGridStyle" @click="toggleRowExpansion(row.id)">
          <div class="table-cell label">
            {{ row.title }}
            <svg
              v-if="row.expandable"
              class="arrow-down"
              :class="{ expanded: isRowExpanded(row.id) }"
              width="8"
              height="5"
              viewBox="0 0 8 5"
              fill="none"
            >
              <path d="M1 1L4 4L7 1" stroke="#8297C0" stroke-linecap="round" />
            </svg>
          </div>
          <div v-for="(item, index) in row.values" :key="index" class="table-cell">
            <template v-if="row.id === 'fees'">
              <span class="price-main">{{ item.value }}</span>
              <span v-if="item.originalPrice" class="price-original">{{ item.originalPrice }}</span>
            </template>
            <template v-else>
              {{ item }}
            </template>
          </div>
        </div>
        <div
          v-if="row.expandable && isRowExpanded(row.id)"
          class="expanded-content-row"
          :style="{ gridColumn: `1 / ${currentConditionData.length + 2}` }"
        >
          <div class="expanded-content-cell">
            <div class="expand-content" v-html="getExpandContent(row.id)"></div>
            <div
              v-if="row.videoKey && DIALOG_CONFIG[row.videoKey]?.videoUrl"
              class="video-container"
            >
              <iframe
                width="560"
                height="315"
                :src="getEmbedVideoUrl(DIALOG_CONFIG[row.videoKey]?.videoUrl)"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
          </div>
        </div>
      </template>
    </div>

    <!-- Quick Comparison Table -->
    <div v-else v-loading="{ show: accountSizeLoading }" class="quick-comparison-container">
      <!-- <div class="quick-table-header">{{ getStepTitle(0) }} - {{ getStepSubtitle(0) }}</div> -->
      <div class="quick-table">
        <div class="quick-table-row quick-table-header-row">
          <div class="quick-table-cell header">Account Details</div>
          <div v-for="balance in balanceOptions" :key="balance" class="quick-table-cell header">
            ${{ balance }}
          </div>
        </div>
        <div v-for="(row, rowIndex) in quickComparisonData" :key="rowIndex" class="quick-table-row">
          <div class="quick-table-cell label">{{ row.title }}</div>
          <div v-for="balance in balanceOptions" :key="balance" class="quick-table-cell">
            <template v-if="rowIndex === 1">
              <!-- Fees row with original price -->
              <span class="price-main">{{ row[balance] }}</span>
              <span v-if="row[`${balance}_originalPrice`]" class="price-original">
                ${{ row[`${balance}_originalPrice`] }}
              </span>
            </template>
            <template v-else>
              {{ row[balance] }}
            </template>
          </div>
        </div>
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
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAccountPriceStore } from '@/stores/account-price'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth-dialog'
import StartChallengeButton from './StartChallengeButton.vue'
import PdfPreviewDialog from '@/pc/components/common/PdfPreviewDialog.vue'
import { DIALOG_CONFIG } from '@/config/dialog-config'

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
const quickComparison = ref(false)

const expandedRows = ref([])

const toggleRowExpansion = rowId => {
  if (expandedRows.value.includes(rowId)) {
    expandedRows.value = expandedRows.value.filter(id => id !== rowId)
  } else {
    expandedRows.value.push(rowId)
  }
}

const isRowExpanded = rowId => expandedRows.value.includes(rowId)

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

const tableGridStyle = computed(() => {
  const numCols = currentConditionData.value.length
  if (!numCols) return { gridTemplateColumns: '2fr' }
  return {
    gridTemplateColumns: `2fr repeat(${numCols}, 1fr)`
  }
})

const feesData = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const feeItem = stepData.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    return {
      value: feeItem?.value || '-',
      originalPrice: feeItem?.originalPrice || ''
    }
  })
})

const currentPrice = computed(() => feesData.value[0]?.value || '-')

const profitTarget = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const item = stepData.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'))
    return item?.value || '-'
  })
})

const maxDailyLoss = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const item = stepData.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS')
    )
    return item?.value || '-'
  })
})

const maxTotalLoss = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const item = stepData.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS')
    )
    return item?.value || '-'
  })
})

const minTradingDays = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const item = stepData.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS')
    )
    return item?.value || '-'
  })
})

const tradingPeriod = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const item = stepData.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD')
    )
    return item?.value || 'Unlimited'
  })
})

const tableRowsData = computed(() => [
  {
    id: 'fees',
    title: t('ACCOUNT_PRICE.TITLES.FEES'),
    values: feesData.value,
    expandable: true,
    videoKey: 'fees'
  },
  {
    id: 'profitTarget',
    title: t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'),
    values: profitTarget.value,
    expandable: true,
    videoKey: 'profitTarget'
  },
  {
    id: 'maxDailyLoss',
    title: t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'),
    values: maxDailyLoss.value,
    expandable: true,
    videoKey: 'maxDailyLoss'
  },
  {
    id: 'maxTotalLoss',
    title: t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'),
    values: maxTotalLoss.value,
    expandable: true,
    videoKey: 'maxTotalLoss'
  },
  {
    id: 'minTradingDays',
    title: t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'),
    values: minTradingDays.value,
    expandable: true,
    videoKey: 'minTradingDays'
  },
  {
    id: 'tradingPeriod',
    title: t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'),
    values: tradingPeriod.value,
    expandable: false
  }
])

const getI18nSuffix = () => {
  switch (selectedPhase.value) {
    case 'two-phase':
      return '_two'
    case 'instant':
      return '_instant'
    case 'climber':
      return '_climber'
    case 'one-phase':
    default:
      return ''
  }
}

const getFeesExpandContent = () => {
  return t(`TRADING_CONDITIONS_INFO.fees.message${getI18nSuffix()}`)
}

const getProfitTargetExpandContent = () => {
  return t(`TRADING_CONDITIONS_INFO.profitTarget.message${getI18nSuffix()}`)
}

const getMaxDailyLossExpandContent = () => {
  const suffix = getI18nSuffix()
  if (selectedPhase.value === 'climber') {
    const currentOption = getCurrentOption.value
    if (!currentOption) return ''

    const balance = currentOption.balance || 10000
    const maxDailyLoss = Math.abs(currentOption.stepOneMaxDailyLoss || 0)
    const dailyLossRate = ((maxDailyLoss / balance) * 100).toFixed(0)
    const lossExample1 = (maxDailyLoss * 0.8).toLocaleString()
    const lossExample2 = (maxDailyLoss * 0.2).toLocaleString()
    const profitExample1 = (maxDailyLoss * 0.2).toLocaleString()
    const lossAffordable = (maxDailyLoss * 1.2).toLocaleString()
    const lossExample3 = (maxDailyLoss * 0.4).toLocaleString()
    const floatingLoss = (maxDailyLoss * 1.6).toLocaleString()
    const totalLoss = (maxDailyLoss * 1.2).toLocaleString()
    const dayProfit = (maxDailyLoss * 0.8).toLocaleString()
    const openLoss = (maxDailyLoss * 1.4).toLocaleString()
    const currentLoss = (maxDailyLoss * 0.6).toLocaleString()
    const midnightLoss = (maxDailyLoss * 1.2).toLocaleString()

    return t(`TRADING_CONDITIONS_INFO.maxDailyLoss.message_climber`, {
      dailyLossRate,
      balance: balance.toLocaleString(),
      maxDailyLoss: maxDailyLoss.toLocaleString(),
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
  return t(`TRADING_CONDITIONS_INFO.maxDailyLoss.message${suffix}`)
}

const getMaxTotalLossExpandContent = () => {
  const suffix = getI18nSuffix()
  if (selectedPhase.value === 'climber') {
    const currentOption = getCurrentOption.value
    if (!currentOption) return ''
    const balance = currentOption.balance || 10000
    const maxTotalLoss = Math.abs(currentOption.stepOneMaxLoss || 0)
    const maxLossRate = ((maxTotalLoss / balance) * 100).toFixed(0)
    const remainPercent = (((balance - maxTotalLoss) / balance) * 100).toFixed(0)
    const remainAmount = (balance - maxTotalLoss).toLocaleString()

    return t(`TRADING_CONDITIONS_INFO.maxTotalLoss.message_climber`, {
      remainPercent,
      balance: balance.toLocaleString(),
      remainAmount,
      maxLossRate
    })
  }
  return t(`TRADING_CONDITIONS_INFO.maxTotalLoss.message${suffix}`)
}

const getMinTradingDaysExpandContent = () => {
  const suffix = getI18nSuffix()
  if (selectedPhase.value === 'climber') {
    const currentOption = getCurrentOption.value
    if (!currentOption) return ''
    const tradingDays = currentOption.stepOneTradeDays || 0
    return t(`TRADING_CONDITIONS_INFO.minTradingDays.message_climber`, {
      tradingDays
    })
  }
  return t(`TRADING_CONDITIONS_INFO.minTradingDays.message${suffix}`)
}

const getExpandContent = rowId => {
  switch (rowId) {
    case 'fees':
      return getFeesExpandContent()
    case 'profitTarget':
      return getProfitTargetExpandContent()
    case 'maxDailyLoss':
      return getMaxDailyLossExpandContent()
    case 'maxTotalLoss':
      return getMaxTotalLossExpandContent()
    case 'minTradingDays':
      return getMinTradingDaysExpandContent()
    default:
      return ''
  }
}

const getEmbedVideoUrl = videoUrl => {
  if (!videoUrl) return ''
  try {
    const url = new URL(videoUrl)
    if (url.hostname === 'www.youtube.com' || url.hostname === 'youtube.com') {
      const videoId = url.searchParams.get('v')
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`
      }
    }
  } catch (e) {
    console.error('Invalid video URL', e)
  }
  return ''
}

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

const quickComparisonData = computed(() => {
  const rows = [
    { title: 'Account Size' },
    { title: 'Fees' },
    { title: 'Profit Target' },
    { title: 'Max Daily Loss' },
    { title: 'Max Total Loss' },
    { title: 'Minimum Trading Days' },
    { title: 'Total Period' }
  ]

  // Get all available balances for current phase
  const availableBalances = balanceOptions.value

  availableBalances.forEach(balanceDisplay => {
    const balanceValue = formatDisplayToBalance(balanceDisplay)
    const balanceKey = balanceValue.toString()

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

    const conditionData = dataToUse ? dataToUse[balanceKey] || [] : []

    // Account Size
    rows[0][balanceDisplay] = `$${balanceDisplay}`

    // Fees - take first step fee
    const feeItem = conditionData[0]?.items?.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.FEES')
    )
    rows[1][balanceDisplay] = feeItem?.value || '-'
    rows[1][`${balanceDisplay}_originalPrice`] = feeItem?.originalPrice || ''

    // Profit Target - take first step
    const profitItem = conditionData[0]?.items?.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET')
    )
    rows[2][balanceDisplay] = profitItem?.value || '-'

    // Max Daily Loss - take first step
    const dailyLossItem = conditionData[0]?.items?.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS')
    )
    rows[3][balanceDisplay] = dailyLossItem?.value || '-'

    // Max Total Loss - take first step
    const totalLossItem = conditionData[0]?.items?.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS')
    )
    rows[4][balanceDisplay] = totalLossItem?.value || '-'

    // Min Trading Days - take first step
    const tradingDaysItem = conditionData[0]?.items?.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS')
    )
    rows[5][balanceDisplay] = tradingDaysItem?.value || '-'

    // Trading Period - take first step
    const periodItem = conditionData[0]?.items?.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD')
    )
    rows[6][balanceDisplay] = periodItem?.value || 'Unlimited'
  })

  return rows
})

const quickTableGridStyle = computed(() => {
  const numCols = balanceOptions.value.length
  if (!numCols) return { gridTemplateColumns: '2fr' }
  return {
    gridTemplateColumns: `2fr repeat(${numCols}, 1fr)`
  }
})

const verticalLineStyles = computed(() => {
  const numCols = currentConditionData.value.length
  if (numCols === 0) return []

  const lines = []
  const totalFr = 2 + numCols

  // Line after 'Account Size' column
  lines.push({
    left: `${(2 / totalFr) * 100}%`
  })

  // Lines between step columns
  for (let i = 1; i < numCols; i++) {
    const frBefore = 2 + i
    lines.push({
      left: `${(frBefore / totalFr) * 100}%`
    })
  }

  return lines
})
</script>
<style lang="scss" scoped>
.account-section {
  position: relative;
  margin: 1rem auto;
  color: #fff;
  text-align: center;
  max-width: 11.6rem;

  &::before {
    position: absolute;
    bottom: 2.5rem;
    left: -6.02rem;
    width: 6.02rem;
    height: 6.01rem;
    background: #4b87ff;
    content: '';
    border-radius: 6.02rem;
    filter: blur(3.32rem);
  }

  &::after {
    position: absolute;
    right: -6.02rem;
    bottom: 2.5rem;
    width: 6.02rem;
    height: 6.01rem;
    background: #4b87ff;
    content: '';
    border-radius: 6.02rem;
    filter: blur(3.32rem);
  }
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
  gap: 0.3rem;
  margin-bottom: 0.6rem;
}

.line-divider {
  width: 100%;
  height: 1px;
  margin: 0 auto;
  background: linear-gradient(
    90deg,
    rgb(40 48 100 / 0%) 0%,
    #5062ca 22.05%,
    #5062ca 81.69%,
    rgb(40 48 100 / 0%) 100%
  );
  max-width: 6rem;
  will-change: transform;
  backface-visibility: hidden;
}

.type-and-feature-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
}

.phase-selector,
.type-selector,
.balance-selector {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.32rem;
  padding: 0;
  background: transparent;
}

.phase-option,
.type-option,
.balance-option {
  position: relative;
  padding: 0.06rem 0;
  background: transparent;
  color: #8297c0;
  font-size: 0.16rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 0.01rem solid transparent;

  &.active {
    padding: 0.06rem 0.32rem;
    background: rgb(59 118 236 / 10%);
    color: #fff;
    font-weight: 600;
    border-radius: 13.3rem;
    border: 0.01rem solid rgb(59 118 236 / 20%);
  }
}

.balance-selector-wrapper {
  position: relative;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;

  &::before,
  &::after {
    position: absolute;
    top: 0;
    bottom: 0;
    z-index: 2;
    width: 0.35rem;
    content: '';
    pointer-events: none;
  }

  &::before {
    left: 0;
    background: linear-gradient(to right, rgb(3 6 12 / 80%) 5%, transparent);
  }

  &::after {
    right: 0;
    background: linear-gradient(to left, rgb(3 6 12 / 80%) 5%, transparent);
  }
}

.balance-selector {
  display: flex;
  justify-content: center;
  gap: 0.32rem;
}

.features-container {
  display: flex;
  justify-content: center;
  gap: 0.24rem;
}

.feature-toggle {
  display: flex;
  align-items: center;
  color: #516da7;
  font-size: 0.12rem;
  font-weight: 400;
  text-align: center;
  gap: 0.08rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;

  .checkmark-icon {
    color: #516da7;
  }
}

.table-container {
  position: relative;
  margin: 0 auto;
  max-width: 11.6rem;
  overflow: hidden;
  border-radius: 0.2rem;
  border: 0.01rem solid rgb(255 255 255 / 0%);
  background: linear-gradient(
    180deg,
    rgb(147 157 255 / 8%) 0%,
    rgb(204 228 255 / 2%) 59.38%,
    rgb(147 157 255 / 8%) 100%
  );

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 1rem;
    width: 2.92rem;
    rotate: 180deg;
    height: 2px;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0.1rem;
    width: 2.92rem;
    height: 2px;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
    box-shadow: 0 0 12.8px 0 rgb(115 99 255 / 50%);
  }

  .ellipse {
    position: absolute;
    bottom: -0.24rem;
    left: -0.4167rem;
    width: 1.29rem;
    height: 1.29rem;
    background: #6daaff;
    filter: blur(0.74rem);
  }
}

.table-row {
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  border-top: 1px solid;
  border-image-slice: 1;
  border-image-source: linear-gradient(
    to right,
    transparent 0%,
    rgb(255 255 255 / 50%) 15%,
    rgb(255 255 255 / 50%) 85%,
    transparent 100%
  );
}

.table-header {
  border-top: none !important;
}

.table-cell {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0.14rem 0.3rem;
  align-self: stretch;
  min-height: 0.85rem;

  &.label {
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    color: #fff;
    font-size: 0.18rem;
    font-weight: 500;
    text-align: center;
    gap: 0.08rem;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;

    .arrow-down {
      width: 0.1rem;
      height: 0.1rem;
      transition: transform 0.3s;

      &.expanded {
        transform: rotate(180deg);
      }
    }
  }
}

.table-header .table-cell {
  padding: 0.4rem 0.3rem;
  color: #fff;

  &:first-child {
    justify-content: flex-start;
    align-items: flex-start;
    font-size: 0.32rem;
    font-weight: 600;
    text-align: left;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  p {
    font-size: 0.32rem;
    font-weight: 600;
    text-align: center;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .step-subtitle {
    color: #8297c0;
    font-size: 0.18rem;
    font-weight: 300;
    text-align: center;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }
}

.expanded-content-row {
  grid-column: 1 / -1;
  background-color: #1a264a;
}

.expanded-content-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.2rem;
  color: #becffb;
  font-size: 0.14rem;
  background-color: rgb(255 255 255 / 5%);
  box-shadow: inset 0 1px 12px -5px rgb(0 0 0 / 50%);
  text-align: left;

  .expand-content {
    width: 100%;
    white-space: pre-wrap;
    line-height: 1.6;

    :deep(p) {
      margin: 0;
    }

    :deep(ul) {
      padding-inline-start: 0.2rem;
    }

    :deep(b) {
      color: #fff;
      font-weight: 600;
    }
  }

  .video-container {
    position: relative;
    overflow: hidden;
    width: 50%;
    max-width: 6rem;
    margin: 0.3rem auto;
    border-radius: 0.08rem;
    background-color: #000;
    aspect-ratio: 16/9;

    iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: none;
      border-radius: 0.08rem;
    }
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

    // background: rgb(255 255 255 / 8%);
    border-radius: 0.16rem;

    // backdrop-filter: blur(20px);
    background: linear-gradient(
      180deg,
      rgb(147 157 255 / 8%) 0%,
      rgb(204 228 255 / 2%) 59.38%,
      rgb(147 157 255 / 8%) 100%
    );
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

.vertical-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgb(255 255 255 / 50%) 15%,
    rgb(255 255 255 / 50%) 85%,
    transparent 100%
  );
  transform: translateX(-50%);
  will-change: transform;
  backface-visibility: hidden;
}

.quick-comparison-switch {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #8297c0;
  font-size: 0.16rem;
  font-weight: 400;
  text-align: center;
  margin-bottom: 0.2rem;
  gap: 0.1rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.quick-comparison-container {
  position: relative;
  margin: 0 auto;
  max-width: 11.6rem;
  overflow: hidden;
  border-radius: 0.2rem;
  border: 0.01rem solid rgb(255 255 255 / 0%);
  background: linear-gradient(
    180deg,
    rgb(147 157 255 / 8%) 0%,
    rgb(204 228 255 / 2%) 59.38%,
    rgb(147 157 255 / 8%) 100%
  );

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 1rem;
    width: 2.92rem;
    rotate: 180deg;
    height: 2px;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0.1rem;
    width: 2.92rem;
    height: 2px;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
    box-shadow: 0 0 12.8px 0 rgb(115 99 255 / 50%);
  }

  .ellipse {
    position: absolute;
    bottom: -0.24rem;
    left: -0.4167rem;
    width: 1.29rem;
    height: 1.29rem;
    background: #6daaff;
    filter: blur(0.74rem);
  }

  .quick-table {
    padding: 0 0.24rem 0.2rem;
  }

  .quick-table-row {
    display: flex;
    border-top: 1px solid;
    border-image-slice: 1;
    border-image-source: linear-gradient(
      to right,
      transparent 0%,
      rgb(255 255 255 / 50%) 15%,
      rgb(255 255 255 / 50%) 85%,
      transparent 100%
    );
  }

  .quick-table-header-row {
    border-top: none !important;
  }

  .quick-table-cell {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    flex: 0 0 auto;
    padding: 0.14rem 0.16rem;
    align-self: stretch;
    min-height: 0.85rem;

    &:first-child {
      width: 2rem;
      min-width: 2rem;
      max-width: 2rem;
      font-weight: 500;
    }

    &:not(:first-child) {
      width: 1.2rem;
      min-width: 1.2rem;
      max-width: 1.2rem;
    }

    &.header {
      flex-direction: row;
      justify-content: flex-start;
      align-items: center;
      color: #fff;
      font-size: 0.18rem;
      font-weight: 500;
      text-align: left;
      gap: 0.08rem;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;

      .arrow-down {
        width: 0.1rem;
        height: 0.1rem;
      }
    }

    &.label {
      color: #fff;
      font-size: 0.18rem;
      font-weight: 500;
      text-align: left;
    }
  }

  .quick-table-header-row .quick-table-cell {
    padding: 0.4rem 0.16rem;
    color: #fff;

    &:first-child {
      font-size: 0.18rem;
      font-weight: 600;
      text-align: left;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
    }
  }
}
</style>
