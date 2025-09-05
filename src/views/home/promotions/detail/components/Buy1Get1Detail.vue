<template>
  <div class="buy1get1-detail">
    <nav-bar :title="`Activity`" :show-back="true" :callback="handleGoBack" bg-color="#0d0e0f" />
    <!-- 可滚动内容区域（包含banner和主内容） -->
    <div class="scrollable-content">
      <!-- Banner区域 -->
      <div class="banner-section"></div>

      <!-- 文案区域 -->
      <div class="title-section">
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

      <!-- 主内容区域 -->
      <div class="main-content">
        <!-- Challenge Accounts 模块 -->
        <section class="challenge-accounts-section">
          <h2 class="section-title">
            <span class="title-icon-left"></span>
            <span class="section-title-text">Challenge Accounts For Discount</span>
            <span class="title-icon-right"></span>
          </h2>

          <!-- 账户信息卡片 -->
          <div class="account-cards-container" v-loading="accountSizeLoading">
            <div
              v-for="config in accountConfigs"
              :key="config.id"
              class="account-card"
              :class="[`${config.id}-account`, { featured: config.isFeatured }]"
            >
              <div v-if="config.isFeatured" class="best-choice-badge">Best Choice</div>
              <div class="account-header">
                <h3 class="account-title">{{ config.title }}</h3>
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
                  <div class="header-label"></div>
                  <div class="header-column">5K</div>
                  <div class="header-column">10K</div>
                </div>

                <!-- 表格行 -->
                <div v-for="row in config.rows" :key="row.key + row.label" class="table-row">
                  <div class="row-label">{{ row.label }}</div>
                  <div class="row-value">
                    {{ getAccountRowValue(config, row, '5K') }}
                  </div>
                  <div class="row-value">
                    {{ getAccountRowValue(config, row, '10K') }}
                  </div>
                </div>

                <div class="table-row price-row">
                  <div class="row-label">Price</div>
                  <div class="row-value price">
                    {{ getAccountPriceValue(config, '5K') }}
                  </div>
                  <div class="row-value price">
                    {{ getAccountPriceValue(config, '10K') }}
                  </div>
                </div>

                <div class="table-row reward-row">
                  <div class="row-label">Instant Reward</div>
                  <div class="row-value reward">Buy 1 Free 1<br />Get 5K*2</div>
                  <div class="row-value reward">Buy 1 Free 1<br />Get 10K*2</div>
                </div>

                <div class="table-row button-row">
                  <div class="row-label"></div>
                  <div class="row-value">
                    <button
                      class="btn-get-started"
                      @click="() => handleStartChallenge('5K', challengeTypeMapping[config.id])"
                    >
                      <span class="btn-get-started-text">Get Started</span>
                    </button>
                  </div>
                  <div class="row-value">
                    <button
                      class="btn-get-started"
                      @click="() => handleStartChallenge('10K', challengeTypeMapping[config.id])"
                    >
                      <span class="btn-get-started-text">Get Started</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Instructions 模块 -->
        <section class="instructions-section">
          <h2 class="section-title">
            <span class="title-icon-left"></span>
            <span class="section-title-text">Instructions</span>
            <span class="title-icon-right"></span>
          </h2>
          <p class="instructions-subtitle">
            After Completing The 5K/10K Challenge, You'll Receive A 30-Day Coupon For The Same
            Account In My Coupons.
          </p>
          <div class="instructions-image">
            <img
              src="@/assets/images/promotion/buy1get1/instructions-icon-1.png"
              alt="Instructions"
            />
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

            <div class="step-item step-item--reverse">
              <div class="step-content">
                <h3 class="step-title">Step 2</h3>
                <p class="step-description">Payment Completed Successfully.</p>
              </div>
              <div class="step-image">
                <img src="@/assets/images/promotion/buy1get1/how-to-use_icon-2.png" alt="Step 2" />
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

        <!-- 底部按钮组件 -->
        <MobileBottomButtons
          :primary-button-text="isUserParticipated ? 'Participated' : 'Get Started Now !'"
          :disabled="isUserParticipated"
          :show-fixed="!isUserParticipated"
          :hide-main-button="false"
          :show-back-button="false"
          @primary-click="
            () => handleStartChallenge(selectedBalance, challengeTypeMapping['two-step'])
          "
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NavBar from '@/components/common/NavBar.vue'
import MobileBottomButtons from './MobileBottomButtons.vue'
import { useAuthStore } from '@/stores/auth-dialog'
import { ROUTES } from '@/constants/routes'
import { trackType4 } from '@/server/api/save-event-tracking-log'
import { useAccountPriceStore } from '@/stores/account-price'
import { getEventDetailApi } from '@/server/api/event-detail'

const router = useRouter()

defineOptions({
  name: 'Buy1Get1Detail'
})

const props = defineProps({
  promotion: {
    type: Object,
    required: true
  }
})

// 使用认证 store
const { checkIsLogin } = useAuthStore()

// 使用账户价格 store 和国际化
const accountPriceStore = useAccountPriceStore()
const { t } = useI18n()

// 活动时间
const activityTimeDisplay = ref('2025.09.05-2025.10.05')

// 活动详情数据
const eventDetailData = ref(null)
const eventDetailLoading = ref(false)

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

// 卡片ID到challengeType的映射
const challengeTypeMapping = {
  instant: 3, // Instant
  'one-step': 1, // 1 Step
  'two-step': 0 // 2 Step
}

// 获取活动详情数据
const fetchEventDetail = async () => {
  if (!props.promotion?.promotionsId) {
    console.warn('Activity ID is required for fetching event detail')
    return
  }

  eventDetailLoading.value = true
  try {
    const response = await getEventDetailApi({ promotionsId: props.promotion.promotionsId })
    eventDetailData.value = response.data
  } catch (error) {
    console.error('Error fetching event detail:', error)
    eventDetailData.value = null
  } finally {
    eventDetailLoading.value = false
  }
}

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

// 用户是否已参与活动
const isUserParticipated = computed(() => {
  return eventDetailData.value?.isParticipate === 1
})

// 账户配置数据
const accountConfigs = computed(() => [
  {
    id: 'two-step',
    title: '2-Step Account',
    isFeatured: true,
    data: twoStepAccountData.value,
    rows: [
      {
        label: 'Step 1 Profit Target',
        key: 'profitTarget',
        dataKey: 'ACCOUNT_PRICE.TITLES.PROFIT_TARGET',
        stepIndex: 0
      },
      {
        label: 'Step 1 Max Loss',
        key: 'maxTotalLoss',
        dataKey: 'ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS',
        stepIndex: 0
      },
      {
        label: 'Step 2 Profit Target',
        key: 'profitTarget',
        dataKey: 'ACCOUNT_PRICE.TITLES.PROFIT_TARGET',
        stepIndex: 1
      },
      {
        label: 'Step 2 Max Loss',
        key: 'maxTotalLoss',
        dataKey: 'ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS',
        stepIndex: 1
      },
      {
        label: 'Funded Max Loss',
        key: 'maxTotalLoss',
        dataKey: 'ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS',
        stepIndex: 2
      },
      { label: 'Fees', key: 'fees', staticValue: 'Refundable' },
      { label: 'Reward Cycles', key: 'rewardCycles', staticValue: 'Bi-weekly 80%' }
    ]
  },
  {
    id: 'one-step',
    title: '1-Step Account',
    isFeatured: false,
    data: oneStepAccountData.value,
    rows: [
      {
        label: 'Step 1 Profit Target',
        key: 'profitTarget',
        dataKey: 'ACCOUNT_PRICE.TITLES.PROFIT_TARGET',
        stepIndex: 0
      },
      {
        label: 'Step 1 Max Loss',
        key: 'maxTotalLoss',
        dataKey: 'ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS',
        stepIndex: 0
      },
      {
        label: 'Funded Max Loss',
        key: 'maxTotalLoss',
        dataKey: 'ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS',
        stepIndex: 1
      },
      { label: 'Fees', key: 'fees', staticValue: 'Refundable' },
      { label: 'Reward Cycles', key: 'rewardCycles', staticValue: 'Bi-weekly 80%' }
    ]
  },
  {
    id: 'instant',
    title: 'Instant Account',
    isFeatured: false,
    data: instantAccountData.value,
    rows: [
      {
        label: 'Max Daily Loss',
        key: 'maxDailyLoss',
        dataKey: 'ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'
      },
      {
        label: 'Max Total Loss',
        key: 'maxTotalLoss',
        dataKey: 'ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'
      },
      {
        label: 'Min Trading Days',
        key: 'minTradingDays',
        dataKey: 'ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'
      },
      { label: 'Consistency Rewards', key: 'consistencyRewards', staticValue: '15%' },
      { label: 'Reward Cycles', key: 'rewardCycles', staticValue: 'Bi-Weekly 95%' }
    ]
  }
])

// 获取账户行数据的通用方法
const getAccountRowValue = (config, row, balance) => {
  if (row.staticValue) {
    return row.staticValue
  }

  if (row.dataKey) {
    const balanceData = getConditionDataByBalance(config.data, balance)
    const stepData = balanceData[row.stepIndex || 0]
    if (stepData) {
      const item = stepData.items.find(item => item.title === t(row.dataKey))
      return item?.value || '-'
    }
  }

  return '-'
}

// 获取账户价格数据
const getAccountPriceValue = (config, balance) => {
  const balanceData = getConditionDataByBalance(config.data, balance)
  const stepData = balanceData[0]
  if (stepData) {
    const feeItem = stepData.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    return feeItem?.value || '-'
  }
  return '-'
}

// 买一送一的查询参数
const getChallengeQuery = (balanceDisplay, challengeType = 0) => ({
  challengeType: challengeType,
  accountType: 'basic',
  balance: formatDisplayToBalance(balanceDisplay)
})

// 处理开始挑战按钮点击
const handleStartChallenge = (balanceDisplay = selectedBalance.value, challengeType = 0) => {
  // 如果用户已参与，则不执行任何操作
  if (isUserParticipated.value) {
    return
  }

  // 添加活动详情页participate now埋点
  trackType4._trackParticipateNow(props.promotion?.promotionsId)

  // 检查用户登录状态
  if (!checkIsLogin()) {
    return
  }

  // 导航到添加挑战页面
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: getChallengeQuery(balanceDisplay, challengeType)
  })
}

// 处理返回按钮点击
const handleGoBack = () => {
  router.go(-1)
}

// 组件挂载
onMounted(async () => {
  try {
    // 获取活动详情数据和账户价格数据
    await Promise.all([fetchEventDetail(), fetchAccountData()])
  } catch (error) {
    console.error('Failed to fetch event detail data:', error)
  }
})
</script>

<style lang="scss" scoped>
.buy1get1-detail {
  position: relative;
  width: 100%;
  height: 100%;
  padding-top: env(safe-area-inset-top);
  padding-top: constant(safe-area-inset-top);
  overflow: hidden auto;
  padding-bottom: env(safe-area-inset-bottom);
  padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
}

// 可滚动内容区域
.scrollable-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  overflow: 0 auto;
  background: #0d0e0f;
  color: #fff;
}

.banner-section {
  position: relative;
  width: 100%;
  height: 260px;
  margin: 44px 0 0;
  background-image: url('@/assets/images/promotion/buy1get1/banner-background_mobile.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

// 文案区域样式
.title-section {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: -15px 0 0;
  text-align: center;
}

.main-title {
  position: relative;
  display: inline-block;
  width: 255px;
  background: linear-gradient(90deg, #fff 0%, #95b7ff 15.34%, #e1d8ff 42.2%, #95b7ff 100%);
  font-size: 42px;
  font-weight: 900;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 8px;
  font-style: italic;
  line-height: 1;
  text-transform: uppercase;
}

.title-star-icon {
  position: absolute;
  top: -42px;
  left: -28px;
  z-index: 2;
  width: 320px;
  height: 100px;
  background-image: url('@/assets/images/promotion/buy1get1/banner-background_icon-1.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.subtitle {
  color: #fff;
  font-size: 14px;
  font-weight: 300;
  text-align: center;
  margin-bottom: 12px;
  font-style: normal;
  line-height: 1;
  text-transform: capitalize;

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

.activity-time {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 215px;
  height: 25px;
  padding: 0 0 0 15px;
  color: #000;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
  background-image: url('@/assets/images/promotion/buy1get1/banner-background_icon-2_mobile.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  border-radius: 8px;
  font-style: normal;
  line-height: 1;
  text-transform: capitalize;
}

.main-content {
  flex: 1;
  padding: 0 16px;
}

.section-title {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 32px 0 0;
  color: #f4f4f4;
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
  gap: 2px;

  .title-icon-left {
    width: 32px;
    height: 10px;
    background-image: url('@/assets/images/promotion/buy1get1/section-title-icon-2.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .title-icon-right {
    width: 32px;
    height: 10px;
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

// Challenge Accounts 模块样式
.challenge-accounts-section {
  margin-bottom: 32px;
  border-radius: 10px;
}

.account-cards-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 16px 0 0;
  padding: 16px 12px;
  gap: 16px;
  align-self: stretch;
  border-radius: 10px;
  border: 1px solid #4c5464;
}

.account-card {
  position: relative;
  width: 100%;
  padding: 28px 0 15px;
  background: #1a1731;
  border-radius: 8px;
  overflow: hidden;

  &.featured {
    z-index: 1;
    border: 1px solid #d6c1ff;
    background: linear-gradient(180deg, #181f5f 0%, #010017 100%);

    &::before {
      position: absolute;
      top: -100px;
      left: -30.5px;
      z-index: 0;
      width: 276px;
      height: 208px;
      background: rgb(177 185 255 / 80%);
      content: '';
      border-radius: 276px;
      filter: blur(109.25px);
    }

    .table-row.button-row {
      .row-value {
        .btn-get-started {
          background: linear-gradient(
            97deg,
            rgb(231 239 255 / 18%) 12.23%,
            rgb(231 239 255 / 2%) 93.6%
          );
          background: linear-gradient(90deg, #aac6ff 0%, #cbddff 51.16%, #ebf2ff 100%);
          box-shadow: 0 0 4px 0 rgb(255 255 255 / 95%) inset;

          .btn-get-started-text {
            background: linear-gradient(90deg, #002267 0.79%, #05f 99.9%);
            background-clip: text;
            -webkit-text-fill-color: transparent;
          }
        }
      }
    }
  }

  .best-choice-badge {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 3;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 20px;
    padding: 0 12px;
    background: linear-gradient(
      270deg,
      #f05ac5 9.84%,
      #ffa2e5 18.81%,
      #f05ac5 36.23%,
      #ffb89a 100%
    );
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    text-align: center;
    border-radius: 0 8px;
    border: 1px solid #d6c0fe;
    font-style: italic;
  }

  .account-header {
    position: relative;
    z-index: 2;
    text-align: center;
    margin-bottom: 16px;

    .account-title {
      color: #fff;
      font-family: Poppins;
      font-size: 26px;
      font-weight: 600;
      margin-bottom: 0;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
    }
  }

  .account-table {
    position: relative;
    width: 100%;
  }

  .column-highlight-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    transition: all 0.3s ease;
    border-radius: 8px;
    display: grid;
    grid-template-columns: 1.3fr 1.2fr 1.2fr;

    &::before {
      content: '';
      background: rgb(136 175 255 / 19%);
      border-radius: 10px;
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
    grid-template-columns: 1.3fr 1.2fr 1.2fr;
    padding: 8px 0;
    border-bottom: 1px solid rgb(255 255 255 / 20%);
    margin-bottom: 8px;

    .header-label {
      display: flex;
      align-items: center;
      padding: 0 0 0 14px;
      color: rgb(255 255 255 / 80%);
      font-size: 14px;
      font-weight: 600;
      text-align: left;
      font-style: normal;
      line-height: 1;
      text-transform: capitalize;
    }

    .header-column {
      display: flex;
      justify-content: center;
      align-items: center;
      color: #ffdafb;
      font-size: 14px;
      font-weight: 600;
      text-align: center;
      border-radius: 4px;
      transition: all 0.3s ease;
      font-style: normal;
      line-height: 1;
      text-transform: capitalize;
    }
  }

  .table-row {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1.3fr 1.2fr 1.2fr;
    align-items: center;
    min-height: 44px;
    border-bottom: 1px solid rgb(255 255 255 / 10%);

    &:last-child {
      border-bottom: none;
    }

    .row-label {
      display: flex;
      align-items: center;
      padding: 0 0 0 14px;
      color: rgb(255 255 255 / 60%);
      font-size: 12px;
      font-weight: 500;
      text-align: left;
      font-style: normal;
      line-height: 120%; /* 14.4px */
      text-transform: capitalize;
    }

    .row-value {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 8px 4px;
      color: #ffdafb;
      font-size: 12px;
      font-weight: 400;
      text-align: center;
      font-style: normal;
      line-height: 120%; /* 14.4px */
      text-transform: capitalize;

      &.price {
        font-size: 14px;
        font-weight: 600;
      }

      &.reward {
        line-height: 1.2;
      }
    }
  }

  .table-row.reward-row {
    border-bottom: none;
  }

  .table-row.button-row {
    border-bottom: none;
    border-top: none;
    padding-bottom: 12px;

    .row-value {
      padding: 0;

      .btn-get-started {
        width: 100%;
        max-width: 82px;
        height: 29px;
        background: linear-gradient(
          97deg,
          rgb(231 239 255 / 18%) 12.23%,
          rgb(231 239 255 / 2%) 93.6%
        );
        color: #fff;
        font-size: 9px;
        font-weight: 500;
        text-align: center;
        border-radius: 32px;
        border: 1px solid rgb(235 242 255 / 40%);
        box-shadow: 0 0 4px 0 rgb(255 255 255 / 95%) inset;

        .btn-get-started-text {
          font-size: 12px;
          font-weight: 500;
          text-align: center;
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
}

// Instructions 模块样式
.instructions-section {
  margin: 0 0 32px;
  text-align: center;
}

.instructions-subtitle {
  margin: 8px 0;
  color: $primary-light-blue;
  font-size: 12px;
  font-weight: 400;
  text-align: center;
}

.instructions-image {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 330px;
  padding: 48px 34px 27px 49px;
  border-radius: 10px;
  border: 1px solid #4c5464;

  img {
    width: 286px;
    height: 233px;
    object-fit: contain;
  }
}

// How To Use 模块样式
.how-to-use-section {
}

.steps-container {
  display: flex;
  flex-direction: column;
  gap: 40px;
  margin: 8px 0;
  padding: 30px 14px;
  border-radius: 10px;
  background: rgb(45 49 61 / 30%);
}

.step-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;

  // Step 2 反转布局：文字在左，图片在右
  &.step-item--reverse {
    flex-direction: row;
  }
}

.step-image {
  width: 158px;
  height: auto;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.step-content {
  flex: 1;
}

.step-title {
  color: #fff;
  font-family: Poppins;
  font-size: 16px;
  font-weight: 600;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.step-description {
  margin: 0;
  color: $primary-light-blue;
  font-size: 14px;
  font-weight: 400;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

// 当有固定按钮时为内容留出空间
.buy1get1-detail:has(.bottom-button-section--fixed) .scrollable-content {
  padding-bottom: 140px;
}

// 当5K列高亮时，对应列的文字变色
.column-highlight-bg.highlight-5k ~ .table-header .header-column:nth-child(2),
.column-highlight-bg.highlight-5k ~ .table-row .row-value:nth-child(2) {
  color: #a7c4ff;
}
</style>
