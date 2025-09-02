<template>
  <div class="buy1get1-detail-page">
    <div class="banner-section">
      <div class="banner-content">
        <div class="banner-text">
          <div class="main-title">
            BUY 1 FREE 1
            <div class="title-star-icon"></div>
          </div>
          <div class="subtitle">
            <span class="subtitle-normal">instant · 1-step · 2-step</span>
            <span class="subtitle-highlight"> / 5K · 10K</span>
          </div>
          <div class="activity-time">
            <span>Time: {{ activityTimeDisplay }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 主内容区域 -->
    <div class="main-content-wrapper" :style="{ minHeight: containerHeight }">
      <!-- 侧边导航栏 -->
      <PromotionDetailSidebar @item-click="handleNavItemClick" @toggle="handleNavToggle" />

      <main class="content-area" ref="contentRef">
        <!-- Instructions 模块 -->
        <section class="instructions-section">
          <h2 class="section-title">
            <span class="title-icon-left"></span>
            <span class="section-title-text">Instructions</span>
            <span class="title-icon-right"></span>
          </h2>
          <p class="instructions-subtitle">
            After Completing The 5K/10K Challenge, You'll Receive A 10-Day Coupon For The Same
            Account In My Coupons.
          </p>

          <div class="instructions-container">
            <div class="instructions-background"></div>
          </div>
        </section>

        <!-- How To Use 模块 -->
        <section class="how-to-use-section">
          <h2 class="section-title">
            <span class="title-icon-left"></span>
            <span class="section-title-text">How To Use</span>
            <span class="title-icon-right"></span>
          </h2>

          <div class="steps-container">
            <div class="step-item">
              <div class="step-image">
                <img src="@/assets/images/promotion/buy1get1/how-to-use_icon-1.png" alt="Step 1" />
              </div>
              <div class="step-content">
                <h3 class="step-title">Step 1</h3>
                <p class="step-description">
                  Select The 5K/10K Challenge Account That Suits You And Place Your Order
                </p>
              </div>
            </div>

            <div class="step-item">
              <div class="step-image">
                <img src="@/assets/images/promotion/buy1get1/how-to-use_icon-2.png" alt="Step 2" />
              </div>
              <div class="step-content">
                <h3 class="step-title">Step 2</h3>
                <p class="step-description">Payment Completed Successfully.</p>
              </div>
            </div>

            <div class="step-item">
              <div class="step-image">
                <img src="@/assets/images/promotion/buy1get1/how-to-use_icon-3.png" alt="Step 3" />
              </div>
              <div class="step-content">
                <h3 class="step-title">Step 3</h3>
                <p class="step-description">
                  The Coupon Will Automatically Be Applied To Your Second Purchase, Allowing You To
                  Receive The Same Account For Free.
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Challenge Accounts 模块 -->
        <section class="challenge-accounts-section">
          <h2 class="section-title">
            <span class="title-icon-left"></span>
            <span class="section-title-text">Challenge Accounts For Discount</span>
            <span class="title-icon-right"></span>
          </h2>

          <!-- 账户信息表格 -->
          <div class="account-table-container" v-loading="accountSizeLoading">
            <div class="account-cards-grid">
              <div class="account-card instant-account">
                <div class="account-header">
                  <h3 class="account-title">Instant Account</h3>
                </div>
                <div class="account-table">
                  <!-- 列高亮背景 -->
                  <div
                    class="column-highlight-bg"
                    :class="{
                      'highlight-5k': selectedBalance === '5K'
                    }"
                  ></div>

                  <!-- 表头 -->
                  <div class="table-header">
                    <div class="header-label">Equity Comparison</div>
                    <div class="header-column">5K</div>
                    <div class="header-column">10K</div>
                  </div>

                  <!-- 表格行 -->
                  <div class="table-row">
                    <div class="row-label">Max Daily Loss</div>
                    <div class="row-value">
                      {{ instantAccountAllData.maxDailyLoss['5K'][0] }}
                    </div>
                    <div class="row-value">
                      {{ instantAccountAllData.maxDailyLoss['10K'][0] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Max Total Loss</div>
                    <div class="row-value">
                      {{ instantAccountAllData.maxTotalLoss['5K'][0] }}
                    </div>
                    <div class="row-value">
                      {{ instantAccountAllData.maxTotalLoss['10K'][0] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Min Trading Days</div>
                    <div class="row-value">
                      {{ instantAccountAllData.minTradingDays['5K'][0] }}
                    </div>
                    <div class="row-value">
                      {{ instantAccountAllData.minTradingDays['10K'][0] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Consistency Rewards</div>
                    <div class="row-value">15%</div>
                    <div class="row-value">15%</div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Reward Cycles</div>
                    <div class="row-value">Bi-Weekly 95%</div>
                    <div class="row-value">Bi-Weekly 95%</div>
                  </div>

                  <div class="table-row price-row">
                    <div class="row-label">Price</div>
                    <div class="row-value price">
                      {{ instantAccountAllData.fees['5K'][0]?.value }}
                    </div>
                    <div class="row-value price">
                      {{ instantAccountAllData.fees['10K'][0]?.value }}
                    </div>
                  </div>

                  <div class="table-row reward-row">
                    <div class="row-label">Instant Reward</div>
                    <div class="row-value reward">Buy 1 Free 1 Get 5K*2</div>
                    <div class="row-value reward">Buy 1 Free 1 Get 10K*2</div>
                  </div>

                  <div class="table-row button-row">
                    <div class="row-label"></div>
                    <div class="row-value">
                      <button class="btn-get-started" @click="handleStartChallenge">
                        <span class="btn-get-started-text">Get Started</span>
                      </button>
                    </div>
                    <div class="row-value">
                      <button class="btn-get-started" @click="handleStartChallenge">
                        <span class="btn-get-started-text">Get Started</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="account-card two-step-account featured">
                <div class="best-choice-badge">Best Choice</div>
                <div class="account-header">
                  <h3 class="account-title">2-Step Account</h3>
                </div>
                <div class="account-table">
                  <!-- 列高亮背景 -->
                  <div
                    class="column-highlight-bg"
                    :class="{
                      'highlight-5k': selectedBalance === '5K'
                    }"
                  ></div>

                  <!-- 表头 -->
                  <div class="table-header">
                    <div class="header-label">Equity Comparison</div>
                    <div class="header-column">5K</div>
                    <div class="header-column">10K</div>
                  </div>

                  <!-- 表格行 -->
                  <div class="table-row">
                    <div class="row-label">Step 1 Profit Target</div>
                    <div class="row-value">
                      {{ twoStepAccountAllData.profitTarget['5K'][0] }}
                    </div>
                    <div class="row-value">
                      {{ twoStepAccountAllData.profitTarget['10K'][0] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Step 1 MAX Loss</div>
                    <div class="row-value">
                      {{ twoStepAccountAllData.maxTotalLoss['5K'][0] }}
                    </div>
                    <div class="row-value">
                      {{ twoStepAccountAllData.maxTotalLoss['10K'][0] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Step 2 Profit Target</div>
                    <div class="row-value">
                      {{ twoStepAccountAllData.profitTarget['5K'][1] }}
                    </div>
                    <div class="row-value">
                      {{ twoStepAccountAllData.profitTarget['10K'][1] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Step 2 MAX Loss</div>
                    <div class="row-value">
                      {{ twoStepAccountAllData.maxTotalLoss['5K'][1] }}
                    </div>
                    <div class="row-value">
                      {{ twoStepAccountAllData.maxTotalLoss['10K'][1] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Funded MAX Loss</div>
                    <div class="row-value">
                      {{ twoStepAccountAllData.maxTotalLoss['5K'][2] }}
                    </div>
                    <div class="row-value">
                      {{ twoStepAccountAllData.maxTotalLoss['10K'][2] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Fees</div>
                    <div class="row-value">Refundable</div>
                    <div class="row-value">Refundable</div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Reward Cycles</div>
                    <div class="row-value">Bi-weekly 80%</div>
                    <div class="row-value">Bi-weekly 80%</div>
                  </div>

                  <div class="table-row price-row">
                    <div class="row-label">Price</div>
                    <div class="row-value price">
                      {{ twoStepAccountAllData.fees['5K'][0]?.value }}
                    </div>
                    <div class="row-value price">
                      {{ twoStepAccountAllData.fees['10K'][0]?.value }}
                    </div>
                  </div>

                  <div class="table-row reward-row">
                    <div class="row-label">Instant Reward</div>
                    <div class="row-value reward">Buy 1 Free 1 Get 5K*2</div>
                    <div class="row-value reward">Buy 1 Free 1 Get 10K*2</div>
                  </div>

                  <div class="table-row button-row">
                    <div class="row-label"></div>
                    <div class="row-value">
                      <button class="btn-get-started" @click="handleStartChallenge">
                        <span class="btn-get-started-text">Get Started</span>
                      </button>
                    </div>
                    <div class="row-value">
                      <button class="btn-get-started" @click="handleStartChallenge">
                        <span class="btn-get-started-text">Get Started</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="account-card one-step-account">
                <div class="account-header">
                  <h3 class="account-title">1-Step Account</h3>
                </div>
                <div class="account-table">
                  <!-- 列高亮背景 -->
                  <div
                    class="column-highlight-bg"
                    :class="{
                      'highlight-5k': selectedBalance === '5K'
                    }"
                  ></div>

                  <!-- 表头 -->
                  <div class="table-header">
                    <div class="header-label">Equity Comparison</div>
                    <div class="header-column">5K</div>
                    <div class="header-column">10K</div>
                  </div>

                  <!-- 表格行 -->
                  <div class="table-row">
                    <div class="row-label">Step 1 Profit Target</div>
                    <div class="row-value">
                      {{ oneStepAccountAllData.profitTarget['5K'][0] }}
                    </div>
                    <div class="row-value">
                      {{ oneStepAccountAllData.profitTarget['10K'][0] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Step 1 MAX Loss</div>
                    <div class="row-value">
                      {{ oneStepAccountAllData.maxTotalLoss['5K'][0] }}
                    </div>
                    <div class="row-value">
                      {{ oneStepAccountAllData.maxTotalLoss['10K'][0] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Funded MAX Loss</div>
                    <div class="row-value">
                      {{ oneStepAccountAllData.maxTotalLoss['5K'][1] }}
                    </div>
                    <div class="row-value">
                      {{ oneStepAccountAllData.maxTotalLoss['10K'][1] }}
                    </div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Fees</div>
                    <div class="row-value">Refundable</div>
                    <div class="row-value">Refundable</div>
                  </div>

                  <div class="table-row">
                    <div class="row-label">Reward Cycles</div>
                    <div class="row-value">Bi-weekly 80%</div>
                    <div class="row-value">Bi-weekly 80%</div>
                  </div>

                  <div class="table-row price-row">
                    <div class="row-label">Price</div>
                    <div class="row-value price">
                      {{ oneStepAccountAllData.fees['5K'][0]?.value }}
                    </div>
                    <div class="row-value price">
                      {{ oneStepAccountAllData.fees['10K'][0]?.value }}
                    </div>
                  </div>

                  <div class="table-row reward-row">
                    <div class="row-label">Instant Reward</div>
                    <div class="row-value reward">Buy 1 Free 1 Get 5K*2</div>
                    <div class="row-value reward">Buy 1 Free 1 Get 10K*2</div>
                  </div>

                  <div class="table-row button-row">
                    <div class="row-label"></div>
                    <div class="row-value">
                      <button class="btn-get-started" @click="handleStartChallenge">
                        <span class="btn-get-started-text">Get Started</span>
                      </button>
                    </div>
                    <div class="row-value">
                      <button class="btn-get-started" @click="handleStartChallenge">
                        <span class="btn-get-started-text">Get Started</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 底部按钮区域 -->
        <PromotionBottomButtons
          primary-button-text="Get Started Now !"
          secondary-button-text="Back"
          :disabled="isUserParticipated"
          :show-back-button="false"
          @primary-click="handleStartChallenge"
          @secondary-click="handleGoBack"
        />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, onUnmounted } from 'vue'
import PromotionDetailSidebar from './PromotionDetailSidebar.vue'
import PromotionBottomButtons from './PromotionBottomButtons.vue'
import { useStickyContentHeight } from '@/composables/useStickyContentHeight'
import { usePromPageParticipateStore } from '@/stores/prom-page-participate'
import { useAuthStore } from '@/stores/auth-dialog'
import { useAnchorScroll } from '@/composables/useAnchorScroll'
import { ROUTES } from '@/constants/routes'
import { trackType4 } from '@/server/api/save-event-tracking-log'
import { useRouter } from 'vue-router'
import { useAccountPriceStore } from '@/stores/account-price'
import { useI18n } from 'vue-i18n'

const router = useRouter()

defineOptions({
  name: 'Buy1Get1Detail'
})

const props = defineProps({
  activity: {
    type: Object,
    required: true
  },
  activityId: {
    type: String,
    required: true
  }
})

// 使用内容高度检测组合式函数
const { contentRef, containerHeight, updateHeight } = useStickyContentHeight()

// 使用认证 store
const { checkIsLogin } = useAuthStore()

// 使用锚点滚动hook
const { navigateAndScroll } = useAnchorScroll()

// 使用活动参与数据 store
const promPageParticipateStore = usePromPageParticipateStore()

// 使用账户价格 store 和国际化
const accountPriceStore = useAccountPriceStore()
const { t } = useI18n()

// 活动时间
const activityTimeDisplay = ref('2025.09.01-2025.10.01')

// 账户选择相关状态
const selectedBalance = ref('5K')
const accountSizeLoading = ref(false)
const instantAccountData = ref(null)
const oneStepAccountData = ref(null)
const twoStepAccountData = ref(null)

// 格式化余额显示
const formatDisplayToBalance = display => {
  const hasK = String(display).includes('K')
  const num = parseInt(String(display).replace('K', ''))
  return hasK ? num * 1000 : num
}

// 当前余额数值
const currentBalanceValue = computed(() => formatDisplayToBalance(selectedBalance.value))

// 可选余额选项 (固定为5K和10K)
const balanceOptions = ['5K', '10K']

// 获取账户价格数据
const fetchAccountData = async () => {
  accountSizeLoading.value = true
  try {
    // 并行获取三种类型的账户数据
    const [instantData, oneStepData, twoStepData] = await Promise.all([
      accountPriceStore.refreshAccountPriceData({ challengeType: 3 }), // instant
      accountPriceStore.refreshAccountPriceData({ challengeType: 1 }), // one-step
      accountPriceStore.refreshAccountPriceData({ challengeType: 0 }) // two-step
    ])

    instantAccountData.value = JSON.parse(JSON.stringify(instantData))
    oneStepAccountData.value = JSON.parse(JSON.stringify(oneStepData))
    twoStepAccountData.value = JSON.parse(JSON.stringify(twoStepData))
  } catch (error) {
    console.error('Error fetching account data:', error)
    instantAccountData.value = { options: [], homeData: {} }
    oneStepAccountData.value = { options: [], homeData: {} }
    twoStepAccountData.value = { options: [], homeData: {} }
  } finally {
    accountSizeLoading.value = false
  }
}

// 获取指定账户类型和余额的条件数据
const getConditionDataByBalance = (accountData, balance) => {
  const balanceKey = formatDisplayToBalance(balance).toString()
  const dataToUse = accountData?.homeData
  return dataToUse ? dataToUse[balanceKey] || [] : []
}

// 获取指定账户类型的条件数据（当前选中余额）
const getConditionData = accountData => {
  return getConditionDataByBalance(accountData, selectedBalance.value)
}

// 各账户类型的条件数据
const instantConditionData = computed(() => getConditionData(instantAccountData.value))
const oneStepConditionData = computed(() => getConditionData(oneStepAccountData.value))
const twoStepConditionData = computed(() => getConditionData(twoStepAccountData.value))

// 用户是否已参与活动
const isUserParticipated = computed(() => {
  return promPageParticipateStore.isParticipate
})

// 通用数据提取函数
const extractDataFromSteps = (conditionData, titleKey) => {
  if (!conditionData || !conditionData.length) return []
  return conditionData.map(stepData => {
    const item = stepData.items.find(item => item.title === t(titleKey))
    return item?.value || '-'
  })
}

const extractFeesData = conditionData => {
  if (!conditionData || !conditionData.length) return []
  return conditionData.map(stepData => {
    const feeItem = stepData.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    return {
      value: feeItem?.value || '-',
      originalPrice: feeItem?.originalPrice || ''
    }
  })
}

// 获取5K和10K两列数据的函数
const getDataForBothBalances = (accountData, titleKey) => {
  const balance5K = getConditionDataByBalance(accountData, '5K')
  const balance10K = getConditionDataByBalance(accountData, '10K')

  return {
    '5K': extractDataFromSteps(balance5K, titleKey),
    '10K': extractDataFromSteps(balance10K, titleKey)
  }
}

const getFeesDataForBothBalances = accountData => {
  const balance5K = getConditionDataByBalance(accountData, '5K')
  const balance10K = getConditionDataByBalance(accountData, '10K')

  return {
    '5K': extractFeesData(balance5K),
    '10K': extractFeesData(balance10K)
  }
}

// 各账户类型的5K和10K数据
const instantAccountAllData = computed(() => ({
  fees: getFeesDataForBothBalances(instantAccountData.value),
  maxDailyLoss: getDataForBothBalances(
    instantAccountData.value,
    'ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'
  ),
  maxTotalLoss: getDataForBothBalances(
    instantAccountData.value,
    'ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'
  ),
  minTradingDays: getDataForBothBalances(
    instantAccountData.value,
    'ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'
  )
}))

const oneStepAccountAllData = computed(() => ({
  fees: getFeesDataForBothBalances(oneStepAccountData.value),
  maxDailyLoss: getDataForBothBalances(
    oneStepAccountData.value,
    'ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'
  ),
  maxTotalLoss: getDataForBothBalances(
    oneStepAccountData.value,
    'ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'
  ),
  minTradingDays: getDataForBothBalances(
    oneStepAccountData.value,
    'ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'
  ),
  profitTarget: getDataForBothBalances(
    oneStepAccountData.value,
    'ACCOUNT_PRICE.TITLES.PROFIT_TARGET'
  )
}))

const twoStepAccountAllData = computed(() => ({
  fees: getFeesDataForBothBalances(twoStepAccountData.value),
  maxDailyLoss: getDataForBothBalances(
    twoStepAccountData.value,
    'ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'
  ),
  maxTotalLoss: getDataForBothBalances(
    twoStepAccountData.value,
    'ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'
  ),
  minTradingDays: getDataForBothBalances(
    twoStepAccountData.value,
    'ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'
  ),
  profitTarget: getDataForBothBalances(
    twoStepAccountData.value,
    'ACCOUNT_PRICE.TITLES.PROFIT_TARGET'
  )
}))

// 为了向后兼容，保留原有的计算属性名称，但使用2-Step数据
const feesData = computed(() => twoStepFeesData.value)
const maxDailyLoss = computed(() => twoStepMaxDailyLoss.value)
const maxTotalLoss = computed(() => twoStepMaxTotalLoss.value)
const minTradingDays = computed(() => twoStepMinTradingDays.value)

// 表格网格样式
const tableGridStyle = computed(() => {
  const numCols = currentConditionData.value.length
  if (!numCols) return { gridTemplateColumns: '2fr' }
  return {
    gridTemplateColumns: `2fr repeat(${numCols}, 1fr)`
  }
})

// 获取步骤标题
const getStepTitle = index => {
  if (index === currentConditionData.value.length - 1) {
    return 'Funded Account'
  }
  return `Step ${index + 1}`
}

// 获取步骤副标题
const getStepSubtitle = index => {
  const subtitleMap = { 0: 'Challenge', 1: 'Evaluation', 2: '' }
  return subtitleMap[index] || ''
}

// 处理余额选择点击
const handleBalanceClick = balanceValue => {
  if (balanceValue === selectedBalance.value) return
  selectedBalance.value = balanceValue
}

// 买一送一的查询参数
const challengeQuery = computed(() => ({
  challengeType: 0, // 2-step challenge
  accountType: 'basic', // V Basic
  balance: currentBalanceValue.value // 使用当前选中的余额
}))

// 处理导航项点击
const handleNavItemClick = (item, index) => {
  if (item.type === 'content') {
    console.log('Content navigation clicked:', item.id)
  }
}

// 处理侧边栏折叠状态
const handleNavToggle = isOpen => {
  console.log('Side nav toggled:', isOpen)
  updateHeight()
}

// 组件挂载
onMounted(async () => {
  try {
    // 获取活动参与数据和账户价格数据
    await Promise.all([
      promPageParticipateStore.fetchPromPageParticipateData({ variable: '1' }),
      fetchAccountData()
    ])
  } catch (error) {
    console.error('Failed to fetch promotion participate data:', error)
  }
})

// 处理开始挑战按钮点击
const handleStartChallenge = () => {
  // 如果用户已参与，则不执行任何操作
  if (isUserParticipated.value) {
    return
  }

  // 添加活动详情页participate now埋点
  trackType4._trackParticipateNow(props.activity?.promotionsId)

  // 检查用户登录状态
  if (!checkIsLogin()) {
    return
  }

  // 导航到添加挑战页面
  router.push({
    name: ROUTES.PC.ADD_CHALLENGE,
    query: challengeQuery.value
  })
}

// 处理返回按钮点击
const handleGoBack = () => {
  // 导航到promotions主页并滚动到activities模块
  navigateAndScroll(
    {
      name: ROUTES.PC.PROMOTIONS_MAIN
    },
    'activities' // 滚动到activities锚点
  )
}

// 组件销毁时清理
onUnmounted(() => {
  // 清理操作
})
</script>

<style lang="scss" scoped>
.buy1get1-detail-page {
  color: #fff;
  font-family: Poppins;
  min-height: 100vh;

  * {
    font-family: Poppins;
  }
}

.banner-section {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 7rem;
  padding: 0 0.2rem;
  text-align: left;
  background-image: url('@/assets/images/promotion/buy1get1/banner-background.webp');
  background-size: cover;
  background-position: center;
}

.banner-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 11.6rem;
  margin: 0 auto 0.5rem;
}

.banner-text {
  display: flex;
  flex-direction: column;
  gap: 0.34rem;

  .main-title {
    position: relative;
    display: inline-block;
    width: 3.6rem;
    background: linear-gradient(90deg, #fff 0%, #95b7ff 15.34%, #e1d8ff 42.2%, #95b7ff 100%);
    font-size: 0.6rem;
    font-weight: 900;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-style: italic;
    line-height: 1;
    text-transform: uppercase;
  }

  .title-star-icon {
    position: absolute;
    top: -0.52rem;
    left: -0.48rem;
    z-index: 2;
    width: 4.5rem;
    height: 1.27rem;
    background-image: url('@/assets/images/promotion/buy1get1/banner-background_icon-1.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .subtitle {
    color: #fff;
    font-size: 0.18rem;
    font-weight: 300;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
    text-align: left;

    .subtitle-normal {
      color: #fff;
    }

    .subtitle-highlight {
      background: linear-gradient(270deg, #3b76ec 0%, #abc7ff 100%);
      font-weight: 700;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }
}

.activity-time {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-left: 0.2rem;
  width: 3.1rem;
  height: 0.31rem;
  color: #000;
  font-size: 0.18rem;
  font-weight: 500;
  text-align: center;
  background-image: url('@/assets/images/promotion/buy1get1/banner-background_icon-2.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.main-content-wrapper {
  position: relative;
  display: flex;
  padding-top: 1rem;
}

.content-area {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin: 0 auto;
  padding: 1rem 0 1.5rem;
  flex-grow: 1;
}

.section-title {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #f4f4f4;
  font-size: 0.3rem;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
  gap: 0.3rem;

  .title-icon-left {
    width: 0.69rem;
    height: 0.23rem;
    background-image: url('@/assets/images/promotion/buy1get1/section-title-icon-2.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .title-icon-right {
    width: 0.69rem;
    height: 0.23rem;
    background-image: url('@/assets/images/promotion/buy1get1/section-title-icon-3.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .section-title-text {
    background: linear-gradient(90deg, #ffe6fc 0.79%, #76a4ff 99.9%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

// Instructions 模块样式
.instructions-section {
  width: 100%;
  max-width: 11.6rem;
  text-align: center;
  margin-bottom: 2rem;
}

.instructions-subtitle {
  color: $primary-light-blue;
  font-size: 0.14rem;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.instructions-container {
  position: relative;
  width: 100%;
  max-width: 11.6rem;
  margin: 0 auto;
}

.instructions-background {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 5.13rem;
  margin: 0.6rem 0 0 1.25rem;
  background-image: url('@/assets/images/promotion/buy1get1/instructions-icon-1.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

// How To Use 模块样式
.how-to-use-section {
  width: 100%;
  max-width: 11.6rem;
  text-align: center;
}

.steps-container {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin: 0.6rem 0 0;
  padding: 0.38rem 0.55rem;
  border-radius: 0.2rem;
  background: rgb(45 49 61 / 30%);
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  gap: 0.24rem;
}

.step-image {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 2.2rem;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.step-content {
  text-align: center;
}

.step-title {
  color: #f4f4f4;
  font-size: 0.3rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.step-description {
  margin: 0;
  max-width: 2.78rem;
  color: $primary-light-blue;
  font-size: 0.14rem;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.activity-rules-section {
  width: 100%;
  max-width: 11.6rem;
  text-align: center;
}

.rules-text {
  width: 100%;
  margin: 0.5rem auto;
  color: #ececec;
  font-size: 0.18rem;
  font-weight: 400;
  text-align: left;
  margin-top: 0.5rem;
  max-width: 11.6rem;
  font-style: normal;
  line-height: normal;

  p {
    margin-bottom: 0.3rem;
  }
}

// 移动端响应式样式
@media (width <= 768px) {
  .banner-section {
    height: 4.5rem;
    padding: 0 0.5rem;
  }

  .banner-content {
    flex-direction: column;
    width: 100%;
    max-width: 8rem;
    gap: 0.25rem;
  }

  .banner-text {
    width: 100%;
    text-align: center;
    gap: 0.2rem;

    .main-title {
      width: 2.8rem;
      font-size: 0.45rem;
      line-height: 1;
    }

    .title-star-icon {
      top: -0.5rem;
      left: -0.25rem;
      width: 3.5rem;
      height: 1.15rem;
    }

    .subtitle {
      font-size: 0.16rem;

      .subtitle-normal {
        color: #fff;
      }

      .subtitle-highlight {
        color: #5890ff;
        font-weight: 600;
      }
    }
  }

  .activity-time {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    max-width: 2.8rem;
    height: 0.28rem;
    padding-left: 0.15rem;
    font-size: 0.15rem;
    background-image: url('@/assets/images/promotion/buy1get1/banner-background_icon-2.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .content-area {
    padding: 1rem 0.5rem;
  }

  .section-title {
    font-size: 0.3rem;
    margin-bottom: 0.25rem;
    gap: 0.2rem;
  }

  // Instructions 移动端样式
  .instructions-section {
    max-width: 8rem;
    margin-bottom: 1rem;
  }

  .instructions-subtitle {
    font-size: 0.16rem;
  }

  .instructions-container {
    max-width: 8rem;
  }

  .instructions-background {
    height: 4.5rem;
    margin: 0.3rem 0 0;
  }

  // How To Use 移动端样式
  .how-to-use-section {
    max-width: 8rem;
  }

  .steps-container {
    flex-direction: column;
    margin: 0.4rem 0 0;
    padding: 0.3rem 0.4rem;
    border-radius: 0.15rem;
    background: rgb(45 49 61 / 30%);
  }

  .step-item {
    flex-direction: row;
    align-items: center;
    text-align: left;
    gap: 0.2rem;
    margin-bottom: 0.3rem;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .step-image {
    width: 2rem;
    height: 1.5rem;
    margin-bottom: 0;
    flex-shrink: 0;
  }

  .step-content {
    flex: 1;
    text-align: left;
  }

  .step-title {
    font-size: 0.22rem;
    margin-bottom: 0.15rem;
  }

  .step-description {
    font-size: 0.12rem;
    line-height: 1.4;
    text-align: left;
  }

  .rules-text {
    font-size: 0.16rem;
    max-width: 8rem;
  }

  // Challenge Accounts 移动端样式
  .challenge-accounts-section {
    max-width: 8rem;
    margin-bottom: 1rem;
  }

  .account-cards-grid {
    flex-direction: column;
    gap: 0.3rem;
  }

  .account-card {
    padding: 0.3rem;

    .account-header {
      margin-bottom: 0.25rem;

      .account-title {
        font-size: 0.22rem;
      }
    }

    .account-table {
    }

    .column-highlight-bg {
      gap: 0.08rem;

      &::before {
        background: linear-gradient(135deg, rgb(59 118 236 / 15%) 0%, rgb(147 157 255 / 10%) 100%);
        border: 1 0.01rem solid rgb(59 118 236 / 30%);
        border-radius: 0.04rem;
        box-shadow: 0 0.01rem 0.04rem rgb(59 118 236 / 20%);
      }
    }

    .table-header {
      gap: 0.08rem;
      margin-bottom: 0.1rem;
      padding: 0.08rem 0;
      border-bottom: 0.01rem solid rgb(255 255 255 / 15%);

      .header-label {
        font-size: 0.12rem;
      }

      .header-column {
        padding: 0.06rem;
        font-size: 0.14rem;
      }
    }

    .table-row {
      gap: 0.08rem;
      padding: 0.08rem 0;
      font-size: 0.12rem;

      .row-label {
        font-size: 0.1rem;
      }

      .row-value {
        padding: 0.06rem;
        font-size: 0.12rem;
      }
    }

    // 移动端reward行特殊样式 - 移除底部边框
    .table-row.reward-row {
      border-bottom: none;
    }

    // 移动端按钮行特殊样式
    .table-row.button-row {
      border-bottom: none;
      border-top: none;
      padding-top: 0.15rem;

      .row-value {
        padding: 0;

        .btn-get-started {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 0.88rem;
          height: 0.3rem;
          background: linear-gradient(
            97deg,
            rgb(231 239 255 / 18%) 12.23%,
            rgb(231 239 255 / 2%) 93.6%
          );
          color: #fff;
          font-size: 0.12rem;
          font-weight: 500;
          text-align: center;
          border-radius: 5.5rem;
          border: 1px solid rgb(235 242 255 / 40%);
          box-shadow: 0 0 4px 0 rgb(255 255 255 / 95%) inset;
          gap: 6px;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;

          &:hover {
            opacity: 0.8;
          }
        }
      }
    }

    // 移动端5K列高亮文字样式
    .column-highlight-bg.highlight-5k ~ .table-header .header-column:nth-child(2),
    .column-highlight-bg.highlight-5k ~ .table-row .row-value:nth-child(2) {
      color: #fff;
      font-weight: 700;
    }
  }
}

// Challenge Accounts 模块样式
.challenge-accounts-section {
  width: 100%;
  max-width: 11.6rem;
  text-align: center;
  margin-bottom: 2rem;
}

.account-table-container {
  position: relative;
  margin: 0.6rem 0;
}

.account-cards-grid {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.23rem;
}

.account-card {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 3.7rem;
  padding: 0.28rem 0 0.1rem;
  overflow: hidden;
  border-radius: 0.1rem;
  border: none;
  background: linear-gradient(180deg, #181f5f 0%, #010017 100%);

  &.featured {
    position: relative;
    border-radius: 0.1rem;
    border: 0.02rem solid #d6c1ff;
    background: linear-gradient(180deg, #181f5f 0%, #010017 100%);

    &::before {
      content: '';
      position: absolute;
      top: -1rem;
      left: -0.305rem;
      width: 2.76rem;
      height: 2.08rem;
      border-radius: 276px;
      background: rgb(177 185 255 / 80%);
      filter: blur(1.0925rem);
    }

    .table-row.button-row {
      border-bottom: none;
      border-top: none;
      padding-bottom: 0.2rem;

      .row-value {
        padding: 0;

        .btn-get-started {
          border-radius: 0.32rem;
          background: linear-gradient(90deg, #aac6ff 0%, #cbddff 51.16%, #ebf2ff 100%);

          .btn-get-started-text {
            background: linear-gradient(90deg, #002267 0.79%, #05f 99.9%);
            font-size: 0.12rem;
            font-weight: 500;
            text-align: center;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            font-style: normal;
            line-height: normal;
            text-transform: capitalize;
          }

          &:hover {
            opacity: 0.8;
          }
        }
      }
    }

    .btn-get-started {
      background: linear-gradient(90deg, #002267 0.79%, #05f 99.9%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .best-choice-badge {
    position: absolute;
    top: -0.02rem;
    right: -0.02rem;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 0.2rem;
    padding: 0 0.12rem;
    background: linear-gradient(
      270deg,
      #f05ac5 9.84%,
      #ffa2e5 18.81%,
      #f05ac5 36.23%,
      #ffb89a 100%
    );
    color: #fff;
    font-size: 0.1rem;
    font-weight: 700;
    text-align: center;
    border-radius: 0 0.12rem;
    border: 0.02rem solid #d6c0fe;
    font-style: italic;
    line-height: normal;
    text-transform: capitalize;
  }

  .account-header {
    text-align: center;
    margin-bottom: 0.2rem;

    .account-title {
      color: #fff;
      font-size: 0.32rem;
      font-weight: 600;
      margin-bottom: 0.1rem;
      font-style: normal;
      line-height: 1;
      text-transform: capitalize;
    }
  }

  .account-table {
    position: relative;
    flex: 1;
  }

  .column-highlight-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    transition: all 0.3s ease;
    border-radius: 0.08rem;
    display: grid;
    grid-template-columns: 1.1rem 1.2rem 1.2rem;
    padding: 0.1rem 0.2rem;

    &::before {
      content: '';
      background: rgba(#88afff, 0.19);
      border-radius: 0.1rem;
    }

    &.highlight-5k {
      opacity: 1;

      &::before {
        grid-column: 2;
      }
    }
  }

  .table-header {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1.1rem 1.2rem 1.2rem;
    padding: 0.1rem 0.2rem;
    border-bottom: 0.01rem solid rgb(255 255 255 / 20%);
    min-height: 0.48rem;

    .header-label {
      width: 1.1rem;
      color: rgb(255 255 255 / 80%);
      font-size: 0.16rem;
      font-weight: 600;
      text-align: left;
      font-style: normal;
      line-height: 110%; /* 17.6px */
      text-transform: capitalize;
    }

    .header-column {
      width: 1.2rem;
      padding: 0.08rem;
      color: #ffdafb;
      font-size: 0.16rem;
      font-weight: 600;
      text-align: center;
      border-radius: 0.08rem;
      transition: all 0.3s ease;
    }
  }

  .table-row {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1.1rem 1.2rem 1.2rem;
    align-items: center;
    min-height: 0.44rem;
    padding: 0 0.2rem;
    border-bottom: 0.01rem solid rgb(255 255 255 / 10%);

    &:last-child {
      border-bottom: none;
    }

    .row-label {
      display: flex;
      align-items: center;
      width: 1.1rem;
      height: 100%;
      color: rgb(255 255 255 / 60%);
      font-size: 0.12rem;
      font-weight: 500;
      text-align: left;
      font-style: normal;
      line-height: 1;
      text-transform: capitalize;
    }

    .row-value {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 1.2rem;
      height: 100%;
      padding: 0.16rem;
      color: #ffdafb;
      font-size: 0.12rem;
      font-weight: 400;
      text-align: center;
      font-style: normal;
      line-height: 120%; /* 14.4px */
      text-transform: capitalize;

      &.price {
      }

      &.reward {
      }
    }
  }

  // reward行特殊样式 - 移除底部边框
  .table-row.reward-row {
    border-bottom: none;
  }

  // 按钮行特殊样式
  .table-row.button-row {
    border-bottom: none;
    border-top: none;
    padding-bottom: 0.2rem;

    .row-value {
      padding: 0;

      .btn-get-started {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 0.88rem;
        height: 0.3rem;
        background: linear-gradient(
          97deg,
          rgb(231 239 255 / 18%) 12.23%,
          rgb(231 239 255 / 2%) 93.6%
        );
        color: #fff;
        font-family: Poppins;
        font-size: 0.12rem;
        font-weight: 500;
        text-align: center;
        border-radius: 5.5rem;
        border: 1px solid rgb(235 242 255 / 40%);
        box-shadow: 0 0 4px 0 rgb(255 255 255 / 95%) inset;
        gap: 6px;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;

        &:hover {
          opacity: 0.8;
        }
      }
    }
  }

  // 当5K列高亮时，对应列的文字变白并加粗
  .column-highlight-bg.highlight-5k ~ .table-header .header-column:nth-child(2),
  .column-highlight-bg.highlight-5k ~ .table-row .row-value:nth-child(2) {
    color: #a7c4ff;
  }
}
</style>
