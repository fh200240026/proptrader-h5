<template>
  <div class="account-size-container">
    <div class="account-size-title">
      {{ t('HOME.ACCOUNTSIZE.CHOOSE_YOUR_ACCOUNT_SIZE') }}
    </div>

    <!-- 买一送一标签 -->
    <div v-if="hasBuyOneGetOne" class="buy-one-get-one-tag">Buy 1 Get 1 Free</div>

    <div
      class="phase-selector"
      v-option-group="{
        value: selectedPhase,
        onChange: val => (selectedPhase = val),
        showSelectedIcon: true
      }"
    >
      <div
        class="phase-option"
        :class="{ active: selectedPhase === 'one-phase' }"
        data-option="one-phase"
      >
        <div class="popular-tag">
          <img src="@/assets/images/home/home-popular@2x.png" alt="popular" class="popular-icon" />
        </div>
        {{ t('HOME.ACCOUNTSIZE.ONE_PHASE') }}
      </div>
      <div
        class="phase-option"
        :class="{ active: selectedPhase === 'two-phase' }"
        data-option="two-phase"
      >
        {{ t('HOME.ACCOUNTSIZE.TWO_PHASE') }}
      </div>
    </div>

    <div
      class="vbs-selector"
      v-option-group="{
        value: selectedVbsType,
        onChange: val => (selectedVbsType = val),
        showSelectedIcon: true
      }"
    >
      <div class="vbs-option" :class="{ active: selectedVbsType === 'basic' }" data-option="basic">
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
      <div class="feature-item">
        <van-icon name="success" class="success-icon" />
        {{ t('HOME.ACCOUNTSIZE.OVERNIGHT_WEEKEND') }}
      </div>
      <div class="feature-item">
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
        {{ balance }}
        <div v-if="isBuyOneGetOne(balance)" class="buy-one-indicator"></div>
      </div>
    </div>

    <!-- 步骤比较表格 -->
    <div class="steps-comparison" ref="tableRef">
      <div class="flip-card" :class="{ 'is-flipping': isFlipping }">
        <div class="flip-card-inner">
          <!-- 正面 - 1步阶段 -->
          <div class="flip-card-front">
            <!-- 步骤标题 -->
            <div class="steps-header">
              <div class="label-column"></div>
              <div class="step-header step1">
                <div class="title-container">
                  <div class="step-icon"></div>
                  <div class="step-title">{{ t('HOME.ACCOUNTSIZE.STEP') }} 1</div>
                </div>
                <div class="step-subtitle">{{ t('HOME.ACCOUNTSIZE.CHALLENGE_PHASE') }}</div>
                <div class="arrow"></div>
              </div>
              <div class="step-header step2">
                <div class="title-container">
                  <div class="step-icon"></div>
                  <div class="step-title">{{ t('HOME.ACCOUNTSIZE.STEP') }} 2</div>
                </div>
                <div class="step-subtitle">{{ t('HOME.ACCOUNTSIZE.PROP_TRADER') }}</div>
                <div class="arrow"></div>
              </div>
            </div>

            <!-- 步骤内容 -->
            <div class="steps-content">
              <div class="step-row" v-for="(row, index) in tableRows" :key="index">
                <div class="row-label">
                  {{ t(`HOME.ACCOUNTSIZE.${row.key}`) }}
                  <img
                    v-if="row.type"
                    src="@/assets/images/home/home-info-tip@2x.png"
                    class="info-icon"
                    :class="{ disabled: showInfoLoading }"
                    @click.stop="showInfoDialog(row)"
                  />
                </div>
                <div class="step-values">
                  <div class="step1-value">
                    <template v-if="row.key === 'FEES'">
                      <span class="price-text">{{ fees.step1 }}</span>
                      <span class="original-price" v-if="originalPrice">{{ originalPrice }}</span>
                    </template>
                    <template v-else-if="row.key === 'PROFIT_TARGET'">
                      {{ profitTarget.step1 }}
                    </template>
                    <template v-else-if="row.key === 'MAX_DAILY_LOSS'">
                      {{ maxDailyLoss.step1 }}
                    </template>
                    <template v-else-if="row.key === 'MAX_TOTAL_LOSS'">
                      {{ maxTotalLoss.step1 }}
                    </template>
                    <template v-else-if="row.key === 'MIN_TRADING_DAYS'">
                      {{ minTradingDays.step1 }}
                    </template>
                    <template v-else-if="row.key === 'TOTAL_PERIOD'">
                      {{ tradingPeriod.step1 }}
                    </template>
                  </div>
                  <div class="step2-value">
                    <template v-if="row.key === 'FEES'">
                      {{ fees.step2 }}
                    </template>
                    <template v-else-if="row.key === 'PROFIT_TARGET'">
                      {{ profitTarget.step2 }}
                    </template>
                    <template v-else-if="row.key === 'MAX_DAILY_LOSS'">
                      {{ maxDailyLoss.step2 }}
                    </template>
                    <template v-else-if="row.key === 'MAX_TOTAL_LOSS'">
                      {{ maxTotalLoss.step2 }}
                    </template>
                    <template v-else-if="row.key === 'MIN_TRADING_DAYS'">
                      {{ minTradingDays.step2 }}
                    </template>
                    <template v-else-if="row.key === 'TOTAL_PERIOD'">
                      {{ tradingPeriod.step2 }}
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 背面 - 2步阶段 -->
          <div class="flip-card-back">
            <!-- 步骤标题 -->
            <div class="steps-header">
              <div class="label-column"></div>
              <div class="step-header step1">
                <div class="title-container">
                  <div class="step-icon"></div>
                  <div class="step-title">{{ t('HOME.ACCOUNTSIZE.STEP') }} 1</div>
                </div>
                <div class="step-subtitle">{{ t('HOME.ACCOUNTSIZE.CHALLENGE_PHASE') }}</div>
                <div class="arrow"></div>
              </div>
              <div class="step-header step2">
                <div class="title-container">
                  <div class="step-icon"></div>
                  <div class="step-title">{{ t('HOME.ACCOUNTSIZE.STEP') }} 2</div>
                </div>
                <div class="step-subtitle">{{ t('HOME.ACCOUNTSIZE.EVALUATION_PHASE') }}</div>
                <div class="arrow"></div>
              </div>
              <div class="step-header step3">
                <div class="title-container">
                  <div class="step-icon"></div>
                  <div class="step-title">{{ t('HOME.ACCOUNTSIZE.STEP') }} 3</div>
                </div>
                <div class="step-subtitle">{{ t('HOME.ACCOUNTSIZE.PROP_TRADER') }}</div>
              </div>
            </div>

            <!-- 步骤内容 -->
            <div class="steps-content">
              <div class="step-row" v-for="(row, index) in tableRows" :key="index">
                <div class="row-label">
                  {{ t(`HOME.ACCOUNTSIZE.${row.key}`) }}
                  <img
                    v-if="row.type"
                    src="@/assets/images/home/home-info-tip@2x.png"
                    class="info-icon"
                    :class="{ disabled: showInfoLoading }"
                    @click.stop="showInfoDialog(row)"
                  />
                </div>
                <div class="step-values">
                  <div class="step1-value">
                    <template v-if="row.key === 'FEES'">
                      <span class="price-text">{{ fees.step1 }}</span>
                      <span class="original-price" v-if="originalPrice">{{ originalPrice }}</span>
                    </template>
                    <template v-else-if="row.key === 'PROFIT_TARGET'">
                      {{ profitTarget.step1 }}
                    </template>
                    <template v-else-if="row.key === 'MAX_DAILY_LOSS'">
                      {{ maxDailyLoss.step1 }}
                    </template>
                    <template v-else-if="row.key === 'MAX_TOTAL_LOSS'">
                      {{ maxTotalLoss.step1 }}
                    </template>
                    <template v-else-if="row.key === 'MIN_TRADING_DAYS'">
                      {{ minTradingDays.step1 }}
                    </template>
                    <template v-else-if="row.key === 'TOTAL_PERIOD'">
                      {{ tradingPeriod.step1 }}
                    </template>
                  </div>
                  <div class="step2-value">
                    <template v-if="row.key === 'FEES'">
                      {{ fees.step2 }}
                    </template>
                    <template v-else-if="row.key === 'PROFIT_TARGET'">
                      {{ profitTarget.step2 }}
                    </template>
                    <template v-else-if="row.key === 'MAX_DAILY_LOSS'">
                      {{ maxDailyLoss.step2 }}
                    </template>
                    <template v-else-if="row.key === 'MAX_TOTAL_LOSS'">
                      {{ maxTotalLoss.step2 }}
                    </template>
                    <template v-else-if="row.key === 'MIN_TRADING_DAYS'">
                      {{ minTradingDays.step2 }}
                    </template>
                    <template v-else-if="row.key === 'TOTAL_PERIOD'">
                      {{ tradingPeriod.step2 }}
                    </template>
                  </div>
                  <div class="step3-value">
                    <template v-if="row.key === 'FEES'">
                      {{ fees.step3 || 'Refundable' }}
                    </template>
                    <template v-else-if="row.key === 'PROFIT_TARGET'">
                      {{ profitTarget.step3 || '/' }}
                    </template>
                    <template v-else-if="row.key === 'MAX_DAILY_LOSS'">
                      {{ maxDailyLoss.step3 || '-100' }}
                    </template>
                    <template v-else-if="row.key === 'MAX_TOTAL_LOSS'">
                      {{ maxTotalLoss.step3 || '-200' }}
                    </template>
                    <template v-else-if="row.key === 'MIN_TRADING_DAYS'">
                      {{ minTradingDays.step3 || '/' }}
                    </template>
                    <template v-else-if="row.key === 'TOTAL_PERIOD'">
                      {{ tradingPeriod.step3 || 'Unlimited' }}
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 价格按钮 -->
    <div class="price-button-container">
      <van-button class="start-challenge-button" type="primary" block @click="goToChallenge">
        <!-- 添加烟花元素 -->
        <div class="firework-container">
          <!-- 左边固定礼花图片 -->
          <!-- <img
            src="@/assets/images/home/home-buy-btn-firework-left@2x.png"
            alt="firework-left"
            class="firework-image firework-left-static"
          /> -->

          <!-- 右边固定礼花图片 -->
          <!-- <img
            src="@/assets/images/home/home-buy-btn-firework-right@2x.png"
            alt="firework-right"
            class="firework-image firework-right-static"
          /> -->

          <!-- 中间动态礼花图片 -->
          <img
            src="@/assets/images/home/home-buy-btn-firework-effects@2x.png"
            alt="firework"
            class="firework-image firework-center-dynamic"
            ref="fireworkCenterRef"
          />
        </div>
        <div class="button-content">
          <div class="button-text-group">
            <span class="button-text-main">{{ t('HOME.ACCOUNTSIZE.BUY_CHALLENGE') }}</span>
            <span class="button-text-sub"
              >{{ currentPrice }}
              {{ t('HOME.ACCOUNTSIZE.FOR_ACCOUNT', { balance: selectedBalance }) }}</span
            >
          </div>
        </div>
        <!-- 修改标签部分 - 根据不同情况显示不同标签 -->
        <span
          v-if="getCurrentOption && getCurrentOption.isBuyOneGetOneCoupon"
          class="promotion-tag tag-orange"
        >
          {{ t('HOME.ACCOUNTSIZE.BUY_ONE_GET_ONE_FREE') }}
        </span>
        <span
          v-else-if="getCurrentOption && getCurrentOption.isAvailableCoupon"
          class="promotion-tag tag-green"
        >
          {{ t('HOME.ACCOUNTSIZE.AVAILABLE_COUPON') }}
        </span>
        <span
          v-else-if="getCurrentOption && getCurrentOption.promotions"
          :class="[
            'promotion-tag',
            getCurrentOption.promotions.includes('First') ? 'tag-green' : 'tag-blue'
          ]"
        >
          {{ getCurrentOption.promotions }}
        </span>
      </van-button>
    </div>

    <!-- 添加信息弹窗组件 -->
    <info-dialog
      v-model="dialogVisible"
      :title="currentDialog?.title"
      :message="currentDialog?.message"
      :type="dialogConfig.type"
      :height="dialogConfig.height"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAccountPriceStore } from '@/stores/account-price'
import { ROUTES } from '@/constants/routes'
import gsap from 'gsap'
// 导入InfoDialog组件
import InfoDialog from '@/components/common/InfoDialog.vue'

const { t } = useI18n()
const router = useRouter()
const accountPriceStore = useAccountPriceStore()

// 烟花元素引用
const fireworkCenterRef = ref(null)

// 选项状态
const selectedPhase = ref('one-phase')
const selectedVbsType = ref('basic')
const selectedBalance = ref('')
// 从 store 获取余额选项，而不是硬编码
const balanceOptions = computed(() => {
  // 从accountPriceStore获取options数据
  return (
    accountPriceStore.accountPriceData.options.map(option =>
      formatBalanceToDisplay(option.value)
    ) || []
  )
})

// 动画相关
const tableRef = ref(null)
const isFlipping = ref(false)

// 表格行配置
const tableRows = [
  { key: 'FEES', type: 'fees' },
  { key: 'PROFIT_TARGET', type: 'profitTarget' },
  { key: 'MAX_DAILY_LOSS', type: 'maxDailyLoss' },
  { key: 'MAX_TOTAL_LOSS', type: 'maxTotalLoss' },
  { key: 'MIN_TRADING_DAYS', type: 'minTradingDays' },
  { key: 'TOTAL_PERIOD', type: 'tradingPeriod' }
]

// 添加弹窗相关状态
const dialogVisible = ref(false)
const currentDialog = ref(null)
const showInfoLoading = ref(false)

// 弹窗配置
const DIALOG_CONFIG = {
  fees: {
    type: 'short',
    height: 160
  },
  profitTarget: {
    type: 'long',
    height: 400
  },
  maxDailyLoss: {
    type: 'long',
    height: 500
  },
  maxTotalLoss: {
    type: 'long',
    height: 500
  },
  minTradingDays: {
    type: 'long',
    height: 300
  },
  tradingPeriod: {
    type: 'long',
    height: 265
  },
  default: {
    type: 'long',
    height: 200
  }
}

// 计算弹窗配置
const dialogConfig = computed(() => {
  if (!currentDialog.value?.type) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialog.value.type] || DIALOG_CONFIG.default
})

// 显示信息弹窗
const showInfoDialog = async row => {
  if (showInfoLoading.value) return

  try {
    showInfoLoading.value = true
    // 直接使用t函数获取对应的翻译内容
    const translationKey = `TRADING_CONDITIONS_INFO.${row.type}`
    const dialogContent = {
      title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
      message: t(`TRADING_CONDITIONS_INFO.${row.type}.message`)
    }

    currentDialog.value = {
      ...dialogContent,
      type: row.type
    }
    dialogVisible.value = true
  } finally {
    showInfoLoading.value = false
  }
}

// 处理翻转动画
const flipTable = newValue => {
  if (!tableRef.value) return

  // 获取卡片元素
  const flipCardInner = tableRef.value?.querySelector('.flip-card-inner')
  const frontCard = tableRef.value?.querySelector('.flip-card-front')
  const backCard = tableRef.value?.querySelector('.flip-card-back')

  if (!flipCardInner || !frontCard || !backCard) return

  // 如果正在翻转中，立即取消当前动画并重置状态
  if (isFlipping.value) {
    // 立即清除当前的所有动画
    gsap.killTweensOf(flipCardInner)

    // 根据目标状态立即设置正确的显示状态
    if (newValue === 'one-phase') {
      flipCardInner.style.transform = 'rotateY(0deg)'
      frontCard.style.display = ''
      backCard.style.display = 'none'
    } else {
      flipCardInner.style.transform = 'rotateY(180deg)'
      frontCard.style.display = 'none'
      backCard.style.display = ''
    }

    // 重置翻转状态，准备新的动画
    isFlipping.value = false
  }

  // 设置翻转中状态
  isFlipping.value = true

  // 确保两个卡片都可见
  frontCard.style.display = ''
  backCard.style.display = ''

  if (newValue === 'one-phase') {
    // 从双阶段到单阶段
    gsap.to(flipCardInner, {
      rotateY: 0,
      duration: 0.4, // 缩短动画时间以便快速响应
      ease: 'power2.inOut',
      onComplete: () => {
        backCard.style.display = 'none'
        isFlipping.value = false
      }
    })
  } else {
    // 从单阶段到双阶段
    gsap.to(flipCardInner, {
      rotateY: 180,
      duration: 0.4, // 缩短动画时间以便快速响应
      ease: 'power2.inOut',
      onComplete: () => {
        frontCard.style.display = 'none'
        isFlipping.value = false
      }
    })
  }
}

// 创建烟花动画
const animateFireworks = () => {
  if (!fireworkCenterRef.value) return

  // 清除之前的动画
  gsap.killTweensOf(fireworkCenterRef.value)

  // 先将烟花设置为不可见
  gsap.set(fireworkCenterRef.value, {
    scale: 0,
    opacity: 0,
    rotate: 0,
    visibility: 'visible'
  })

  // 中间动态烟花动画
  gsap.to(fireworkCenterRef.value, {
    scale: 1.2,
    opacity: 1,
    duration: 0.5,
    ease: 'power1.out',
    onComplete: () => {
      // 完成后淡出
      gsap.to(fireworkCenterRef.value, {
        scale: 1.4,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: 'power1.in',
        onComplete: () => {
          // 动画完全结束后隐藏
          gsap.set(fireworkCenterRef.value, {
            visibility: 'hidden'
          })
        }
      })
    }
  })
}

// 添加监听余额变化，触发烟花动画
watch(selectedBalance, (newValue, oldValue) => {
  if (newValue && oldValue && newValue !== oldValue) {
    // 价格变更时，触发烟花动画
    animateFireworks()
  }
})

// 获取账户价格数据
const fetchAccountPriceData = async () => {
  try {
    // 根据选择的阶段类型获取不同的账户价格数据
    const challengeType = selectedPhase.value === 'one-phase' ? 1 : 0
    await accountPriceStore.refreshAccountPriceData({ challengeType })
    // 设置默认余额
    const defaultOption = accountPriceStore.getDefaultBalance
    if (defaultOption) {
      // 将余额格式化为显示格式 (例如: "10000" -> "10K")
      const formattedBalance = formatBalanceToDisplay(defaultOption)
      if (balanceOptions.value.includes(formattedBalance)) {
        selectedBalance.value = formattedBalance
      }
    }
  } catch (error) {
    console.error('获取账户价格数据失败:', error)
  }
}

// 将显示格式的余额转换为API格式 (例如: "10K" -> "10000")
const formatDisplayToBalance = display => {
  const num = parseInt(display.replace('K', ''))
  return num * 1000
}

// 将API格式的余额转换为显示格式 (例如: "10000" -> "10K")
const formatBalanceToDisplay = balance => {
  const num = parseInt(balance.toString().replace(/\D/g, ''))
  return num >= 1000 ? `${num / 1000}K` : num.toString()
}

// 获取当前选择的余额对应的API格式
const currentBalanceValue = computed(() => {
  return formatDisplayToBalance(selectedBalance.value)
})

// 获取当前条件数据
const currentConditionData = computed(() => {
  const balanceKey = currentBalanceValue.value.toString()
  const conditionsKey = selectedPhase.value === 'one-phase' ? 'onePhase' : 'twoPhase'
  const typeKey = selectedVbsType.value === 'basic' ? 'basic' : 'pro'

  // 这里应该根据实际API返回的数据结构进行调整
  const data = accountPriceStore.accountPriceData.homeData[balanceKey] || []
  return data
})

// 计算显示的费用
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

// 原价
const originalPrice = computed(() => {
  const data = currentConditionData.value

  try {
    const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    return step1?.originalPrice || '/'
  } catch (e) {
    return 'N/A'
  }
})

// 计算当前价格（用于显示在按钮上）
const currentPrice = computed(() => {
  const data = currentConditionData.value
  try {
    const step1 = data[0]?.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    return step1?.value || '/'
  } catch (e) {
    return 'N/A'
  }
})

// 计算利润目标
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
    console.log('step2:@@@@@@@@ ', step2)
    console.log('step2?.value:@@@@@ ', step2?.value)
    console.log('step2?.value?.replace####', step2?.value)
    return {
      step1: step1?.value || '/',
      step2: step2?.value || '/',
      step3: step3?.value || '/'
    }
  } catch (e) {
    return { step1: 'N/A', step2: 'N/A', step3: 'N/A' }
  }
})

// 计算最大日亏损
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

// 计算最大总亏损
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

// 计算最小交易天数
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
      step1: step1?.value || '4',
      step2: step2?.value || '4',
      step3: step3?.value || '/'
    }
  } catch (e) {
    return { step1: 'N/A', step2: 'N/A', step3: 'N/A' }
  }
})

// 计算交易周期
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

// 计算当前选择的余额是否有买一送一促销
const hasBuyOneGetOne = computed(() => {
  const currentOption = accountPriceStore.accountPriceData.options.find(
    option => formatBalanceToDisplay(option.value) === selectedBalance.value
  )
  return currentOption?.isBuyOneGetOneCoupon === 1
})

// 检查特定余额是否有买一送一促销
const isBuyOneGetOne = balance => {
  const option = accountPriceStore.accountPriceData.options.find(
    option => formatBalanceToDisplay(option.value) === balance
  )
  return option?.isBuyOneGetOneCoupon === 1
}

// 获取当前选择账户的选项信息
const getCurrentOption = computed(() => {
  if (!selectedBalance.value) return null
  const option = accountPriceStore.accountPriceData.options.find(
    option => formatBalanceToDisplay(option.value) === selectedBalance.value
  )
  return option
})

// 组件挂载时获取数据
onMounted(async () => {
  // 设置默认值
  selectedPhase.value = 'one-phase'
  selectedVbsType.value = 'basic'
  selectedBalance.value = '10K' // 先设置一个默认值，稍后会被API返回的值覆盖

  // 获取初始数据
  await fetchAccountPriceData()

  // 初始化卡片显示状态
  setTimeout(() => {
    const flipCardInner = tableRef.value?.querySelector('.flip-card-inner')
    const frontCard = tableRef.value?.querySelector('.flip-card-front')
    const backCard = tableRef.value?.querySelector('.flip-card-back')

    if (frontCard && backCard && flipCardInner) {
      // 重置所有GSAP动画
      gsap.killTweensOf(flipCardInner)
      gsap.killTweensOf(frontCard)
      gsap.killTweensOf(backCard)

      // 设置初始显示状态 - 阶段一
      gsap.set(flipCardInner, { rotateY: 0 })
      frontCard.style.display = ''
      frontCard.style.opacity = '1'
      backCard.style.display = 'none'
      backCard.style.opacity = '0'

      // 重置transform属性
      gsap.set(frontCard, {
        clearProps: 'all',
        rotateY: 0,
        translateZ: 1
      })

      gsap.set(backCard, {
        clearProps: 'all',
        rotateY: 180,
        translateZ: 1
      })
    }

    // 初始时隐藏烟花元素
    if (fireworkCenterRef.value) {
      gsap.set(fireworkCenterRef.value, {
        opacity: 0,
        scale: 0,
        visibility: 'hidden'
      })
    }
  }, 100)
})

// 监听阶段变化
watch(selectedPhase, async newValue => {
  if (newValue) {
    // 先触发翻转动画，立即响应视觉变化
    flipTable(newValue)

    // 使用 requestAnimationFrame 确保动画开始后再获取数据
    // 这比 setTimeout 更可靠，因为它会与浏览器的渲染周期同步
    requestAnimationFrame(() => {
      // 下一帧再请求数据，不影响当前帧的动画
      fetchAccountPriceData()
    })

    // 如果不是初始化引起的变化，显示烟花特效
    if (document.visibilityState !== 'hidden') {
      animateFireworks()
    }
  }
})

// 也监听方案类型变化
watch(selectedVbsType, (newValue, oldValue) => {
  if (newValue && oldValue && newValue !== oldValue) {
    // 方案类型变更时，触发烟花动画
    animateFireworks()
  }
})

// 跳转到挑战页面
const goToChallenge = () => {
  const params = {
    // 将 phase 映射为 challengeType：one-phase -> 1, two-phase -> 0
    challengeType: selectedPhase.value === 'one-phase' ? 1 : 0,
    // 将 type 保持为 accountType: basic 或 pro
    accountType: selectedVbsType.value,
    // 保持 balance 不变
    balance: currentBalanceValue.value
  }

  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: params
  })
}
</script>

<style lang="scss" scoped>
.account-size-container {
  position: relative;

  // padding: 10px 10px 0;
  padding: 100px 10px 0;
  color: #fff;

  // margin-top: 40px;
  margin-top: -55px;
  overflow: hidden;

  &::before {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    z-index: -1;
    width: 715px;
    height: 223px;
    content: '';
    background-image: url('@/assets/images/home/home-background-account-size@2x.png');
    background-size: 100% 100%;
    background-position: top center;
    background-repeat: no-repeat;
  }
}

.account-size-title {
  font-family: $font-family-sf;
  font-size: 22px;
  font-weight: 800;
  margin-bottom: 32px;
  text-align: center;
}

// 买一送一标签
.buy-one-get-one-tag {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 10;
  padding: 4px 8px;
  background: #f47653;
  color: #fff;
  font-size: 12px;
  font-weight: bold;
  border-radius: 0 0 0 8px;
  box-shadow: 0 2px 4px rgb(0 0 0 / 20%);
}

// 阶段选择器
.phase-selector {
  position: relative;
  display: flex;
  justify-content: center;
  margin: 0 auto 16px;

  .discount-tag {
    position: absolute;
    top: -12px;
    left: 0;
    z-index: 1;
    padding: 2px 6px;
    background: linear-gradient(90deg, #ffe343 0%, #f0d000 100%);
    border-radius: 4px;

    .discount-text {
      color: #cc3a00;
      font-size: 10px;
      font-weight: bold;
    }
  }

  .phase-option {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 120px;
    height: 34px;
    background: #103146;
    font-family: $font-family-sf;
    font-size: 15px;

    &:active {
      opacity: 0.8;
      transform: scale(0.98);
    }

    &:first-child {
      border-radius: 2px 0 0 2px;
    }

    &:last-child {
      border-radius: 0 2px 2px 0;
    }

    &.active {
      background: #005561;
    }

    .popular-tag {
      position: absolute;
      top: -14px;
      left: -2px;
      z-index: 1;

      .popular-icon {
        width: 55px;
        height: 18px;
        object-fit: contain;
      }
    }
  }
}

// VBS类型选择器
.vbs-selector {
  display: flex;
  justify-content: center;
  margin: 0 auto 12px;

  .vbs-option {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 120px;
    height: 34px;
    background: #103146;
    font-family: $font-family-sf;
    font-size: 15px;

    &:active {
      opacity: 0.8;
      transform: scale(0.98);
    }

    &:first-child {
      border-radius: 2px 0 0 2px;
    }

    &:last-child {
      border-radius: 0 2px 2px 0;
    }

    &.active {
      background: #005561;
    }
  }
}

// 账户特性说明
.account-features {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #07b67a;
  font-size: 9px;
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
    font-size: 9px;

    .success-icon {
      margin-right: 4px;
      font-size: 12px;
    }
  }
}

// 余额选择器
.balance-selector {
  display: flex;
  width: 100%;
  margin-bottom: 20px;
  background-color: #0a2234; // 更深的背景色
  overflow: auto;
  border-bottom: 1px solid rgb(255 255 255 / 10%);

  .balance-option {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    min-width: 54px;
    padding: 6px 0;
    background: transparent;
    color: #fff;
    font-family: $font-family-sf;
    font-size: 15px; // 更大的字体
    font-weight: 400;
    text-align: center;
    transition: color 0.3s ease;

    &.active {
      background: transparent;
      color: #f47653;
      font-weight: 500;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 100%;
        height: 1px; // 更粗的下划线
        background-color: #f47653;
      }
    }

    .buy-one-indicator {
      position: absolute;
      top: 2px;
      right: 2px;
      width: 6px;
      height: 6px;
      background-color: #f47653;
      border-radius: 50%;
    }
  }
}

// 步骤比较
.steps-comparison {
  margin-top: 20px;
  position: relative;
  min-height: 300px;
  perspective: 1200px;
}

.flip-card {
  position: relative;
  width: 100%;
  height: 300px;
  transform-style: preserve-3d;
  transition: transform 0.1s;
  will-change: transform;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  transform: translateZ(0);
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgb(255 255 255 / 2%);
  border-radius: 4px;
  overflow: hidden;
  backface-visibility: hidden;
  transform-style: preserve-3d;
  border: 0.5px solid rgb(255 255 255 / 10%);

  // box-shadow: 0 4px 8px rgb(0 0 0 / 30%);
  transition:
    transform 0.1s,
    opacity 0.3s;
}

.flip-card-front {
  z-index: 2;
  transform: rotateY(0deg) translateZ(1px);
}

.flip-card-back {
  transform: rotateY(180deg) translateZ(1px);
}

.flip-card-front::after,
.flip-card-back::after {
  position: absolute;
  z-index: -10;
  background: #103146;
  inset: 0;
  content: '';
  border-radius: 4px;
  pointer-events: none;
}

.flip-card.is-flipping .flip-card-inner {
  transform: rotateY(180deg);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 80px;
  padding: 0 20px;

  //   border-bottom: 1px solid rgb(255 255 255 / 10%);
}

.table-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: calc(100% - 80px);
  padding: 0 20px;
}

.table-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;

  //   border-bottom: 1px solid rgb(255 255 255 / 5%);
}

.table-row:last-child {
  border-bottom: none;
}

// 步骤头部
.steps-header {
  display: flex;
  height: 50px;

  .label-column {
    width: 25%;
    background: transparent;
  }

  .step-header {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex: 1;
    width: 0;
    min-width: 0;
    padding: 4px 0;

    &:last-child .arrow {
      display: none; // 最后一个步骤不显示箭头
    }

    &.step1 {
      position: relative;
      color: #00b7ff;

      &::before {
        position: absolute;
        z-index: -1;
        height: 188px;
        background: linear-gradient(170deg, #005490 6%, rgb(16 29 43 / 0%) 96%);
        content: '';
        inset: 0;
      }
    }

    &.step2 {
      position: relative;
      color: #fdec52;

      &::before {
        position: absolute;
        z-index: -1;
        height: 188px;
        background: linear-gradient(180deg, rgb(255 178 0 / 35%) 0%, rgb(16 49 70 / 0%) 97%);
        content: '';
        inset: 0;
      }
    }

    &.step3 {
      position: relative;
      color: #ff56a8;

      &::before {
        position: absolute;
        z-index: -1;
        height: 188px;
        background: linear-gradient(177deg, rgb(255 20 71 / 34%) 6%, rgb(16 49 70 / 0%) 97%);
        content: '';
        inset: 0;
      }
    }

    // 箭头元素样式
    .arrow {
      position: absolute;
      top: 0;
      right: 0;
      z-index: 10;
      width: 30px;
      height: 100%;
      pointer-events: none;

      // 第一个箭头(右侧)
      &::after {
        position: absolute;
        top: 35%;
        right: -6px;
        z-index: 10;
        width: 8px;
        height: 11px;
        content: '';
        background-image: url('@/assets/images/home/home-step-arrow@2x.png');
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center;
        transform: translateY(-50%);
        opacity: 1;
      }

      // 第二个箭头(右侧偏左)
      &::before {
        position: absolute;
        top: 35%;
        right: 0;
        z-index: 10;
        width: 8px;
        height: 11px;
        content: '';
        background-image: url('@/assets/images/home/home-step-arrow@2x.png');
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center;
        transform: translateY(-50%);
        opacity: 0.4;
      }
    }

    // 标题容器 - 添加新元素
    .title-container {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      margin-bottom: 2px;
    }

    .step-icon {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 16px;
      height: 18px;
      margin-right: 5px;
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
    }

    &.step1 .step-icon {
      background-image: url('@/assets/images/home/home-step1-icon@2x.png');
    }

    &.step2 .step-icon {
      background-image: url('@/assets/images/home/home-step2-icon@2x.png');
    }

    &.step3 .step-icon {
      background-image: url('@/assets/images/home/home-step3-icon@2x.png');
    }

    .step-title {
      font-family: $font-family-sf;
      font-size: 12px;
      font-weight: bold;
    }

    .step-subtitle {
      font-size: 10px;
      font-weight: 500;
      opacity: 0.8;
    }
  }
}

// 步骤内容
.steps-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  height: calc(100% - 80px);

  .step-row {
    display: flex;
    flex: 1;

    &:last-child {
      border-bottom: none;
    }

    .row-label {
      position: relative;
      display: flex;
      align-items: center;
      width: 25%;
      padding: 6px 16px 6px 4px;
      color: #fff;
      font-family: $font-family-sf;
      font-size: 10px;
      font-weight: 500;

      .info-icon {
        position: absolute;
        top: 48%;
        right: 2px;
        transform: translateY(-50%);
        width: 12px;
        height: 15px;
        margin: 2px 0 0 2px;
        cursor: pointer;
        transition: opacity 0.2s;

        &:hover {
          opacity: 0.8;
        }

        &.disabled {
          opacity: 0.5;
          pointer-events: none;
        }
      }
    }

    .step-values {
      display: flex;
      flex: 1;

      .step1-value,
      .step2-value,
      .step3-value {
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;
        width: 0;
        padding: 12px 6px;
        color: #fff;
        font-family: $font-family-sf;
        font-size: 11px;
        font-weight: 500;
        text-align: center;
        min-width: 0;
        overflow: hidden;

        &:last-child {
          border-right: none;
        }

        .price-text {
          color: $primary-color;
          font-family: $font-family-sf;
          font-size: 12px;
          font-weight: 800;
          line-height: 1;
        }

        .original-price {
          margin: 0 0 0 4px;
          color: rgb(255 255 255 / 60%);
          font-family: $font-family-sf;
          font-size: 11px;
          font-weight: 400;
          text-decoration: line-through;
        }
      }
    }
  }
}

// 价格按钮
.price-button-container {
  position: relative;
  display: flex;
  justify-content: center;
  margin-top: 50px;

  .start-challenge-button {
    position: relative; // 确保按钮是相对定位的
    width: 260px;
    height: 64px;
    padding: 4px 0;
    background: linear-gradient(178deg, #e5f102 -11%, #fab101 111%);
    color: #76380b;
    font-family: $font-family-sf;
    border-radius: 2px;
    border: none;
    overflow: visible; // 确保烟花可以溢出按钮边界

    &:hover,
    &:active {
      opacity: 0.8;
      transform: scale(0.98);
    }

    // 烟花容器
    .firework-container {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 100;
      width: 100%;
      height: 100%;
      pointer-events: none; // 确保不会干扰按钮点击
    }

    // 烟花图片样式
    .firework-image {
      position: absolute;
      width: 120px;
      height: 120px;
      object-fit: contain;
      pointer-events: none;
      will-change: transform, opacity;
      filter: drop-shadow(0 0 3px rgb(255 255 255 / 50%));
    }

    // 左边固定礼花图片
    .firework-left-static {
      top: -50px;
      left: -55px;
      z-index: 1;
      width: 90px;
      height: 90px;
      visibility: visible;
    }

    // 右边固定礼花图片
    .firework-right-static {
      top: -50px;
      right: -55px;
      z-index: 1;
      width: 90px;
      height: 90px;
      visibility: visible;
    }

    // 中间动态烟花
    .firework-center-dynamic {
      position: absolute;
      top: -80px;
      left: 50%;
      z-index: 2; // 确保在其他烟花上方
      transform: translateX(-50%);
      width: 135px;
      height: 135px;
      visibility: hidden; // 初始隐藏
    }

    .button-content {
      position: relative;
      z-index: 2; // 确保内容在烟花之上
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;

      .button-text-group {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 100%;
      }

      .button-text-main {
        font-family: $font-family-sf-bold;
        font-size: 22px;
        font-weight: 800;
        line-height: 22px;
        margin-bottom: 4px;
      }

      .button-text-sub {
        color: #76380b;
        font-family: $font-family-sf;
        font-size: 14px;
        font-weight: 500;
        line-height: 14px;
        letter-spacing: 0;
      }
    }

    .promotion-tag {
      position: absolute;
      top: -50%;
      right: 0;
      z-index: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      min-width: 110px;
      height: 22px;
      margin-top: 5px;
      padding: 2px 10px;
      background: #ff5900;
      color: #fff;
      font-family: $font-family-sf;
      font-size: 14px;
      font-weight: 500;
      text-align: center;
      transform: translateY(50%);
      line-height: 22px;
      border-radius: 0 4px 0 8px;
      white-space: nowrap;
      box-shadow: 0 2px 4px rgb(0 0 0 / 20%);
    }

    // 添加新标签样式 暂不区分先
    .tag-orange {
      // background: #ff9e0e;
      color: #fff;
    }

    .tag-green {
      // background: #53b54e;
      color: #fff;
    }

    .tag-blue {
      // background: #41aaff;
      color: #fff;
    }
  }
}
</style>
