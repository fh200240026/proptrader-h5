<template>
  <div class="pc-add-challenge">
    <div class="add-challenge-container">
      <!-- 页面标题 -->
      <div class="page-header">
        <h1 class="page-title">
          <el-icon class="title-icon back-icon" @click="handleBack">
            <svg
              viewBox="64 64 896 896"
              focusable="false"
              width="1em"
              height="1em"
              fill="currentColor"
            >
              <path
                d="M793 242H366v-74c0-6.7-7.7-10.4-12.9-6.3l-142 112a8 8 0 000 12.6l142 112c5.2 4.1 12.9.4 12.9-6.3v-74h415v470H175c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h618c35.3 0 64-28.7 64-64V306c0-35.3-28.7-64-64-64z"
              ></path>
            </svg>
          </el-icon>
          Configure your requirements and start Prop Trader Challenge
        </h1>
      </div>

      <!-- 表单内容 -->
      <div class="form-container" v-el-loading="balanceAmountsLoading || paymentMethodsLoading">
        <!-- Trading Account Currency -->
        <div class="form-section">
          <div class="form-label">
            {{ t('ADD_CHALLENGE.TRADING_ACCOUNT_CURRENCY') }}
            <el-tooltip content="Trading account currency information" placement="right">
              <el-icon class="info-icon"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="currency-selector">
            <div class="currency-option selected">
              <img src="@/assets/images/flag-usd@2x.png" class="flag-icon" alt="USD" />
              <span>USD</span>
            </div>
          </div>
        </div>

        <!-- Challenge Type -->
        <div class="form-section">
          <div class="form-label">{{ t('ADD_CHALLENGE.CHALLENGE_TYPE.TITLE') }}</div>
          <div class="option-group">
            <el-button
              v-for="type in challengeTypes"
              :key="type.value"
              :type="formData.challengeType === type.value ? 'primary' : 'default'"
              size="large"
              class="option-button"
              @click="handleChallengeTypeChange(type.value)"
            >
              {{ type.label }}
            </el-button>
          </div>
        </div>

        <!-- Account Balance -->
        <div class="form-section">
          <div class="form-label">{{ t('ADD_CHALLENGE.ACCOUNT_BALANCE') }}</div>
          <div class="balance-container">
            <div v-for="amount in balanceAmounts" :key="amount" class="balance-item-wrapper">
              <!-- 促销标签 -->
              <div class="promotion-tag" v-if="getBalanceOption(amount)?.promotions">
                {{ getBalanceOption(amount).promotions }}
              </div>
              <el-button
                :type="formData.balance === amount ? 'primary' : 'default'"
                size="large"
                class="balance-button"
                @click="handleBalanceChange(amount)"
              >
                {{ amount.toLocaleString() }} USD
              </el-button>
            </div>
          </div>

          <!-- 促销提示信息 -->
          <div class="promotion-notice" v-if="selectedPriceInfo?.promotions">
            <div class="notice-icon-container">
              <el-icon class="notice-icon"><InfoFilled /></el-icon>
            </div>
            <div class="notice-content">
              <div class="notice-title">Special Promotion Available!</div>
              <div class="notice-text">{{ getPromotionNotice() }}</div>
            </div>
          </div>
        </div>

        <!-- Account Type -->
        <div class="form-section">
          <div class="form-label">{{ t('ADD_CHALLENGE.ACCOUNT_TYPE') }}</div>
          <div class="option-group">
            <el-button
              v-for="type in accountTypes"
              :key="type.value"
              :type="formData.accountType === type.value ? 'primary' : 'default'"
              size="large"
              class="option-button account-type-button"
              @click="handleAccountTypeChange(type.value)"
            >
              <div class="account-type-content">
                <el-icon class="type-icon"><Trophy /></el-icon>
                <span class="type-name">{{ type.label }}</span>
              </div>
            </el-button>
          </div>

          <!-- 账户特性说明 -->
          <div class="account-features">
            <div v-if="formData.accountType === 'basic'" class="features-basic">
              <div class="feature-item">
                <el-icon class="success-icon" color="#07b67a"><Check /></el-icon>
                <span>Leverage 1:100</span>
              </div>
            </div>
            <div v-else class="features-pro">
              <div v-if="formData.challengeType !== 3" class="feature-item">
                <el-icon class="success-icon" color="#07b67a"><Check /></el-icon>
                <span>Trade overnight &amp; weekends</span>
              </div>
              <div v-if="formData.challengeType !== 3" class="feature-item">
                <el-icon class="success-icon" color="#07b67a"><Check /></el-icon>
                <span>Trade during news releases</span>
              </div>
              <div class="feature-item">
                <el-icon class="success-icon" color="#07b67a"><Check /></el-icon>
                <span>Leverage 1:30</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Payment Method -->
        <div class="form-section">
          <div class="form-label">{{ t('ADD_CHALLENGE.PAYMENT_METHOD') }}</div>
          <div class="payment-methods">
            <el-button
              v-for="option in filteredPaymentMethods"
              :key="option.value"
              :type="formData.paymentMethod === option.value ? 'primary' : 'default'"
              size="large"
              class="payment-button"
              @click="handlePaymentMethodChange(option.value)"
            >
              <div class="payment-method-content">
                <img
                  v-if="option.value === 1"
                  class="payment-icon"
                  src="@/assets/images/payment-methods-usdt@2x.png"
                  alt="USDT"
                />
                <img
                  v-else-if="option.value === 3"
                  class="payment-icon"
                  src="@/assets/images/payment-methods-local-transfer@2x.png"
                  alt="Local Transfer"
                />
                <img
                  v-else-if="option.value === 0"
                  class="payment-icon"
                  src="@/assets/images/logo/logo-v-white.png"
                  alt="Wallet"
                />
                <div class="payment-info">
                  <div class="payment-name">{{ option.label }}</div>
                  <div v-if="option.type === 0" class="payment-balance">
                    (Balance: {{ option.balance }} USD)
                  </div>
                </div>
              </div>
            </el-button>
          </div>
        </div>

        <!-- Coupon -->
        <div class="form-section">
          <div class="form-label">{{ t('ADD_CHALLENGE.COUPON') }}</div>
          <div class="coupon-selector" @click="handleCouponSelectorClick">
            <div v-if="couponOptions.length > 0" class="coupon-content">
              <img class="coupon-icon" src="@/assets/images/choose-coupon@2x.png" alt="Coupon" />
              <span class="coupon-text" :class="{ highlight: selectedCoupons.length > 0 }">
                {{ getSelectedCouponText }}
              </span>
              <el-icon class="arrow-icon"><ArrowRight /></el-icon>
            </div>
            <div v-else class="no-coupon">
              {{ t('ADD_CHALLENGE.NO_COUPONS_AVAILABLE') }}
            </div>
          </div>
        </div>

        <!-- Platform -->
        <div class="form-section">
          <div class="form-label">{{ t('ADD_CHALLENGE.PLATFORM') }}</div>
          <div class="platform-selector">
            <div class="platform-option selected">
              <img src="@/assets/images/platform-mt5@2x.png" class="platform-icon" alt="MT5" />
              <span>MT5</span>
            </div>
          </div>
        </div>

        <!-- Terms and Conditions -->
        <div class="form-section">
          <div class="terms-header">
            <span class="dot">●</span>
            <span class="terms-title">{{ t('ADD_CHALLENGE.TERMS_AND_CONDITIONS') }}</span>
            <span class="dot">●</span>
          </div>
          <div class="terms-container">
            <div
              class="terms-content"
              v-loading="pdfLoading"
              element-loading-text="Loading Terms and Conditions..."
            >
              <div ref="pdfContainer" id="pdfContainer" class="pdf-container"></div>
            </div>
            <div class="terms-agreement">
              <el-checkbox v-model="formData.termsAgreed">
                I have read and agree to the Terms and Conditions
              </el-checkbox>
            </div>
          </div>
        </div>
      </div>

      <!-- 价格和确认按钮 -->
      <div class="price-section">
        <div class="price-info" v-el-loading="{ show: actualAmountLoading, height: '50px' }">
          <div class="price-display">
            <span class="current-price">${{ Number(discountedPrice).toFixed(2) }}</span>
            <span v-if="Number(discountedPrice) !== originalPrice" class="original-price">
              ${{ Number(originalPrice).toFixed(2) }}
            </span>
          </div>
          <div class="price-label">{{ t('ADD_CHALLENGE.ESTIMATED_PRICE.LABEL') }}</div>
        </div>
        <el-button
          type="primary"
          size="large"
          class="confirm-button"
          :loading="addChallengeLoading"
          :disabled="!isFormValid"
          @click="handleConfirm"
        >
          Confirm &amp; Proceed to payment
        </el-button>
      </div>
    </div>

    <!-- 优惠券选择弹窗 -->
    <coupon-select-dialog
      v-model="showCouponDialog"
      :title="t('PAY_ORDER.SHEETS.COUPON.TITLE')"
      :options="couponOptions"
      :value="selectedCoupons"
      @select="handleCouponDialogSelect"
      @close="handleCouponDialogClose"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick, reactive, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElDialog } from 'element-plus'
import { QuestionFilled, InfoFilled, Trophy, Check, ArrowRight } from '@element-plus/icons-vue'
import { ROUTES } from '@/constants/routes'
import { useAccountPriceStore } from '@/stores/account-price'
import { useCreateRealAccountAndConfirmPayStore } from '@/stores/create-real-account-and-confirm-pay'
import { useActualAmountStore } from '@/stores/actual-amount'
import { useMyCouponsStore } from '@/stores/get-my-coupons'
import { getPaymentMethodsApi } from '@/server/api/get-payment-methods'
import { COUPON_STATE } from '@/constants/enums'
import Pdfh5 from 'pdfh5'
import '@/pc/styles/pdfh5.css'
import CouponSelectDialog from '@/pc/views/prop-trader/add-challenge/components/CouponSelectDialog.vue'

const router = useRouter()
const route = useRoute()
const { t } = useI18n()

// Stores
const accountPriceStore = useAccountPriceStore()
const createRealAccountAndConfirmPayStore = useCreateRealAccountAndConfirmPayStore()
const actualAmountStore = useActualAmountStore()
const myCouponsStore = useMyCouponsStore()

// Loading states
const balanceAmountsLoading = ref(false)
const addChallengeLoading = ref(false)
const actualAmountLoading = ref(false)
const paymentMethodsLoading = ref(false)

// Form data
const formData = reactive({
  currency: 'USD',
  challengeType: 0, // 默认2 Step
  balance: '',
  accountType: 'basic',
  paymentMethod: 0,
  couponsIds: [],
  platform: 'MT5',
  termsAgreed: false
})

// Challenge types
const challengeTypes = computed(() => [
  { label: 'Instant', value: 3 },
  { label: '1 Step', value: 1 },
  { label: '2 Step', value: 0 }
])

// Account types
const accountTypes = computed(() => [
  {
    label: 'VBS Basic',
    value: 'basic',
    badge: ''
  },
  {
    label: 'VBS Pro',
    value: 'pro',
    badge: ''
  }
])

// Terms dialog
const pdfContainer = ref(null)
const pdfLoading = ref(true)
let pdfh5Instance = null

// Balance amounts
const balanceAmounts = computed(() => {
  return accountPriceStore.accountPriceData?.options?.map(option => option.value) || []
})

// Selected price info
const selectedPriceInfo = computed(() => {
  if (!formData.balance) return null
  return accountPriceStore.accountPriceData?.options?.find(
    option => option.value === formData.balance
  )
})

// Prices
const originalPrice = computed(() => {
  return selectedPriceInfo.value?.originalPrice || 0
})

const currentPrice = computed(() => {
  return selectedPriceInfo.value?.price || 0
})

// 支付方式相关
const paymentMethods = ref([])
const fetchPaymentMethods = async () => {
  try {
    paymentMethodsLoading.value = true
    const response = await getPaymentMethodsApi()
    if (response?.data?.length) {
      paymentMethods.value = response.data.map(item => ({
        label: item.paymentMethodsName,
        value: item.paymentMethods,
        type: item.paymentMethods,
        balance: item.balance,
        limits: item.limits
      }))
    }
  } catch (error) {
    console.error('Failed to fetch payment methods:', error)
    ElMessage.error('Failed to load payment methods')
  } finally {
    paymentMethodsLoading.value = false
  }
}

// 过滤支付选项
const filteredPaymentMethods = computed(() => {
  // 如果支付金额为0,只显示钱包支付方式
  if (Number(discountedPrice.value) === 0) {
    return paymentMethods.value.filter(option => option.type === 0)
  }
  return paymentMethods.value
})

// 优惠券相关
const showCouponDialog = ref(false)
const selectedCoupons = ref([])

// 获取可用优惠券列表
const fetchValidCoupons = async () => {
  try {
    const params = {
      page: 1,
      limit: 9999,
      state: COUPON_STATE.VALID,
      challengeType: formData.challengeType
    }

    // 如果路由参数中存在ftmoChallengeOrderId，将其添加到请求参数中
    if (route.query.ftmoChallengeOrderId) {
      params.ftmoChallengeOrderId = route.query.ftmoChallengeOrderId
    }

    const result = await myCouponsStore.fetchMyCoupons(params)
    myCouponsStore.$patch({
      myCoupons: result
    })
  } catch (error) {
    console.error('Failed to fetch coupons:', error)
    ElMessage.error('Failed to load coupons')
  }
}

// 优惠券选项
const couponOptions = computed(() => {
  const coupons = myCouponsStore.myCoupons?.data || []

  const filteredCoupons = coupons.filter(coupon => {
    // 如果有applicableProduct字段，检查当前balance是否在适用范围内
    if (coupon.applicableProduct) {
      const applicableAmounts = coupon.applicableProduct.split(',').map(Number)
      return applicableAmounts.includes(formData.balance)
    }
    // 否则使用原来的accountSize匹配逻辑
    return coupon.accountSize === formData.balance
  })

  // 检查是否有不可叠加的优惠券被选中
  const hasSelectedNonOverlay = selectedCoupons.value.some(c => c.overlayState === 0)

  const result = filteredCoupons.map(coupon => {
    const isSelected = selectedCoupons.value.some(c => c.id === coupon.id)
    const isDisabled = hasSelectedNonOverlay && !isSelected

    return {
      label: coupon.displayText,
      value: coupon.id,
      coupon,
      disabled: isDisabled
    }
  })
  return result
})

// 计算当前选中的优惠券显示文本
const getSelectedCouponText = computed(() => {
  if (selectedCoupons.value.length > 0) {
    return `Selected coupons (${selectedCoupons.value.length})`
  }

  const availableCouponsCount = couponOptions.value?.length || 0
  if (availableCouponsCount > 0) {
    return `Available coupons (${availableCouponsCount})`
  }

  return 'Choose coupon'
})

const handleCouponSelectorClick = () => {
  if (couponOptions.value.length > 0) {
    showCouponDialog.value = true
  }
}

const handleCouponDialogSelect = coupons => {
  // 更新选中的优惠券
  selectedCoupons.value = [...coupons]

  // 更新表单数据中的优惠券ID列表
  formData.couponsIds = selectedCoupons.value.map(c => c.id)
}

const handleCouponDialogClose = () => {
  // 关闭弹窗时的处理逻辑
}

// 折扣价格计算
const discountedPrice = computed(() => {
  if (selectedCoupons.value.length === 0) return currentPrice.value

  // 计算最终折扣率
  const finalDiscount = selectedCoupons.value.reduce((total, coupon) => {
    return total * coupon.discountRate
  }, 1)

  const finalPrice = currentPrice.value * finalDiscount
  return Math.max(finalPrice, 0).toFixed(2)
})

// 初始化支付方式
const initializePaymentMethod = async () => {
  if (Number(discountedPrice.value) === 0) {
    // 如果支付金额为0,默认选择钱包支付方式
    formData.paymentMethod = 0
  } else if (filteredPaymentMethods.value.length > 0) {
    formData.paymentMethod = filteredPaymentMethods.value[0].value
  }
  await fetchActualAmount()
}

// 获取实际支付金额
const fetchActualAmount = async () => {
  if (![2, 3, 4, 5, 6, 7].includes(formData.paymentMethod)) return

  try {
    actualAmountLoading.value = true
    await actualAmountStore.fetchActualAmount({
      amount: discountedPrice.value,
      type: 0,
      currency: paymentCurrencyMap[formData.paymentMethod]
    })
  } catch (error) {
    console.error('Failed to fetch actual amount:', error)
  } finally {
    actualAmountLoading.value = false
  }
}

// 支付方式对应的货币类型映射
const paymentCurrencyMap = {
  2: 1, // PKR
  3: 1, // PKR
  4: 3, // MYR
  5: 2, // INR
  6: 11, // THB
  7: 4 // IDR
}

// Form validation
const isFormValid = computed(() => {
  return (
    formData.challengeType !== '' &&
    formData.balance &&
    formData.accountType &&
    formData.termsAgreed
  )
})

// Get balance option
const getBalanceOption = amount => {
  return accountPriceStore.accountPriceData?.options?.find(opt => opt.value === amount)
}

// Get promotion notice
const getPromotionNotice = () => {
  const promotions = selectedPriceInfo.value?.promotions
  if (!promotions) return ''

  if (promotions.includes('First')) {
    return `Special offer: Get ${formData.balance} USD account for only $${currentPrice.value}!`
  }
  return promotions
}

// Event handlers
const handleBack = () => {
  router.back()
}

const handleChallengeTypeChange = value => {
  formData.challengeType = value
  if (value === 3) {
    formData.accountType = 'pro'
  }
}

const handleBalanceChange = value => {
  formData.balance = value
}

const handleAccountTypeChange = value => {
  formData.accountType = value
}

const handlePaymentMethodChange = async value => {
  formData.paymentMethod = Number(value)
  // 清空之前的实际金额
  actualAmountStore.resetState()
  // 获取新的实际金额
  await fetchActualAmount()
}

const handleConfirm = async () => {
  if (!isFormValid.value || addChallengeLoading.value) return

  try {
    // 验证用户是否同意条款
    if (!formData.termsAgreed) {
      ElMessage.warning('Please agree to the Terms and Conditions')
      return
    }

    addChallengeLoading.value = true

    // 参数验证
    if (!formData.balance) {
      ElMessage.warning(t('ADD_CHALLENGE.VALIDATION.SELECT_BALANCE'))
      return
    }

    // 如果支付金额为0，强制使用钱包支付方式
    if (Number(discountedPrice.value) === 0) {
      formData.paymentMethod = 0
    }

    // 如果支付方式未选择，提示请选择支付方式
    if (formData.paymentMethod !== 0 && !formData.paymentMethod) {
      ElMessage.warning(t('ADD_CHALLENGE.VALIDATION.SELECT_PAYMENT_METHOD'))
      return
    }

    const params = {
      balance: formData.balance,
      leverage: formData.accountType === 'basic' ? 100 : 30,
      paymentMethods: formData.paymentMethod,
      couponsIds: formData.couponsIds,
      challengeType: formData.challengeType
    }

    const result = await createRealAccountAndConfirmPayStore.createRealAccountAndConfirmPay(params)

    if (formData.paymentMethod === 0) {
      // 钱包支付成功，跳转到账户页面
      ElMessage.success(t('ADD_CHALLENGE.PAYMENT_SUCCESS'))
      router.push({ name: ROUTES.PC.ACCOUNTS_OVERVIEW })
    } else if (result.payLink) {
      // 其他支付方式处理
      if (result.linkType === 0) {
        // 外部链接 - USDT或其他第三方支付
        window.open(result.payLink, '_blank')
      } else if (result.linkType === 1) {
        // 内部链接 - Local Transfer
        router.push({
          name: ROUTES.PC.PROP_TRADER_BILLING,
          query: { id: result.login, amount: discountedPrice.value }
        })
      } else {
        router.push({ name: ROUTES.PC.ACCOUNTS_OVERVIEW })
      }
    }
  } catch (error) {
    ElMessage.error(error.message || t('ERRORS.ACCOUNT.CREATE_FAILED'))
    if (formData.paymentMethod === 0 && error.code === '1003') {
      // 余额不足，可以跳转到充值页面
      ElMessage.warning(t('ERRORS.ACCOUNT.INSUFFICIENT_BALANCE'))
    }
  } finally {
    addChallengeLoading.value = false
  }
}

// Initialize data
const initializeData = async () => {
  try {
    balanceAmountsLoading.value = true

    await Promise.all([
      accountPriceStore.refreshAccountPriceData({
        challengeType: formData.challengeType
      }),
      fetchPaymentMethods(),
      fetchValidCoupons()
    ])

    // Set default balance
    const amounts = balanceAmounts.value
    if (amounts.length > 0) {
      formData.balance = amounts[0]
    }

    // 初始化支付方式
    await initializePaymentMethod()
  } catch (error) {
    ElMessage.error('Failed to load account data')
  } finally {
    balanceAmountsLoading.value = false
  }
}

// Watch challenge type changes
watch(
  () => formData.challengeType,
  async newType => {
    try {
      balanceAmountsLoading.value = true
      // 清空已选择的优惠券
      selectedCoupons.value = []
      formData.couponsIds = []

      await Promise.all([
        accountPriceStore.refreshAccountPriceData({
          challengeType: newType
        }),
        fetchValidCoupons()
      ])

      // Reset balance selection
      const amounts = balanceAmounts.value
      if (amounts.length > 0) {
        formData.balance = amounts[0]
      }
    } catch (error) {
      ElMessage.error('Failed to load account data')
    } finally {
      balanceAmountsLoading.value = false
    }
  }
)

// 添加对 discountedPrice 的监听
watch(discountedPrice, async () => {
  await fetchActualAmount()
})

onMounted(async () => {
  await initializeData()

  // 初始化PDF查看器，添加延时确保DOM完全渲染
  setTimeout(() => {
    const container = document.getElementById('pdfContainer')
    if (container && !pdfh5Instance) {
      try {
        pdfh5Instance = new Pdfh5('#pdfContainer', {
          pdfurl: '/Vebson-Prop-Trading-PTC.pdf',
          width: '100%',
          height: '100%',
          renderType: 'canvas',
          maxZoom: 3,
          scrollEnable: true,
          zoomEnable: true
        })

        pdfh5Instance.on('complete', function (status, msg, time) {
          console.log('PDF loaded successfully', status, msg, time)
          pdfLoading.value = false
        })

        pdfh5Instance.on('error', function (msg) {
          console.error('PDF loading error:', msg)
          pdfLoading.value = false
          ElMessage.error('Failed to load Terms and Conditions document')
        })

        // 设置超时，如果加载时间过长则停止loading
        setTimeout(() => {
          if (pdfLoading.value) {
            pdfLoading.value = false
            console.warn('PDF loading timeout')
          }
        }, 10000)
      } catch (error) {
        console.error('Failed to initialize PDF viewer:', error)
        pdfLoading.value = false
        ElMessage.error('Failed to initialize PDF viewer')
      }
    } else {
      console.warn('PDF container not found or already initialized')
      pdfLoading.value = false
    }
  }, 500)
})

onBeforeUnmount(() => {
  if (pdfh5Instance) {
    pdfh5Instance.destroy()
    pdfh5Instance = null
  }
})

defineOptions({
  name: 'PCAddChallenge'
})
</script>

<style lang="scss" scoped>
.pc-add-challenge {
  min-height: 100vh;
  background: #f8f9fa;

  .add-challenge-container {
    margin: 0 auto;
    padding: 32px 24px;
  }

  .page-header {
    margin-bottom: 32px;

    .page-title {
      display: flex;
      align-items: center;
      margin: 0;
      color: #1a1a1a;
      font-size: 24px;
      font-weight: 600;

      .title-icon {
        margin-right: 12px;
        color: $primary-color-pc;
        font-size: 20px;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover {
          color: #c44721;
          transform: translateX(-2px);
        }
      }
    }
  }

  .form-container {
    padding: 40px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 6%);
    margin-bottom: 24px;
  }

  .form-section {
    margin-bottom: 32px;

    &:last-child {
      margin-bottom: 0;
    }

    .form-label {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 16px;
      color: #333;
      font-size: 16px;
      font-weight: 600;

      .info-icon {
        color: #999;
        font-size: 14px;
        cursor: pointer;

        &:hover {
          color: $primary-color-pc;
        }
      }
    }
  }

  .currency-selector {
    .currency-option {
      display: inline-flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      width: 175px;
      height: 50px;
      padding: 12px 20px;
      background: $primary-color-pc;
      color: #fff;
      border-radius: 6px;
      font-weight: 500;

      .flag-icon {
        width: 20px;
        height: 20px;
      }
    }
  }

  .option-group {
    display: flex;
    gap: 12px;

    .option-button {
      &.account-type-button {
        .account-type-content {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;

          .type-icon {
            font-size: 16px;
          }

          .type-name {
            font-weight: 600;
          }
        }
      }
    }
  }

  .account-features {
    display: inline-flex;
    width: fit-content;
    margin-top: 16px;
    padding: 12px 16px;

    // background: #f9f9f9;
    // border-radius: 4px;
    // border: 1px solid #e8e8e8;

    .features-basic,
    .features-pro {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 12px;
      width: fit-content;
    }

    .feature-item {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #07b67a;
      font-size: 14px;
      font-weight: 500;
      white-space: nowrap;

      .success-icon {
        font-size: 14px;
      }
    }
  }

  .balance-container {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
    justify-content: flex-start;

    .balance-item-wrapper {
      position: relative;
      width: fit-content;
      height: fit-content;

      .promotion-tag {
        position: absolute;
        top: -8px;
        left: 0;
        z-index: 10;
        padding: 2px 16px;
        background: #ff9500;
        color: #fff;
        font-size: 11px;
        border-radius: 0 4px 4px 0;
        white-space: nowrap;
        pointer-events: none;
      }
    }

    // Responsive breakpoints
    // @media (width <= 1400px) {
    //   .balance-item-wrapper {
    //     flex: 1 1 calc(20% - 10px); // 5 items per row
    //   }
    // }

    // @media (width <= 1200px) {
    //   .balance-item-wrapper {
    //     flex: 1 1 calc(25% - 9px); // 4 items per row
    //   }
    // }

    // @media (width <= 900px) {
    //   .balance-item-wrapper {
    //     flex: 1 1 calc(33.333% - 8px); // 3 items per row
    //   }
    // }

    // @media (width <= 600px) {
    //   .balance-item-wrapper {
    //     flex: 1 1 calc(50% - 6px); // 2 items per row
    //   }
    // }
  }

  .promotion-notice {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    background: #fff3e0;
    border: 1px solid #ffcc80;
    border-radius: 6px;
    color: #e65100;
    font-size: 14px;

    .notice-icon-container {
      margin-right: 8px;
    }

    .notice-content {
      .notice-title {
        font-weight: 600;
        margin-bottom: 4px;
      }

      .notice-text {
        font-size: 14px;
      }
    }
  }

  .price-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px 40px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 6%);

    .price-info {
      .price-display {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 8px;

        .current-price {
          color: $primary-color-pc;
          font-size: 28px;
          font-weight: 700;
        }

        .original-price {
          color: #999;
          font-size: 20px;
          text-decoration: line-through;
        }
      }

      .price-label {
        color: #666;
        font-size: 14px;
        font-weight: 500;
      }
    }

    .confirm-button {
      height: 50px;
      padding: 0 32px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 6px;
    }
  }
}

// Custom button styling to match our brand colors
:deep(.option-button) {
  min-width: 175px;
  height: 50px;
  border-radius: 8px;
  font-weight: 600;

  &.el-button--primary {
    color: #fff;
    background-color: $primary-color-pc;
    border-color: $primary-color-pc;

    &:hover,
    &:focus {
      background-color: $primary-color-pc-2;
      border-color: $primary-color-pc-2;
    }
  }

  &.el-button--default {
    color: #333;
    background-color: #f5f5f5;
    border: none;

    &:hover,
    &:focus {
      background-color: #eee;
      border: none;
      color: #333;
    }
  }
}

:deep(.balance-button) {
  width: 100%;
  height: 50px;
  font-weight: 600;
  min-width: 175px;
  border-radius: 8px;

  &.el-button--primary {
    color: #fff;
    background-color: $primary-color-pc;
    border-color: $primary-color-pc;
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgb(227 87 40 / 30%);

    &:hover,
    &:focus {
      background-color: $primary-color-pc-2;
      border-color: $primary-color-pc-2;
    }
  }

  &.el-button--default {
    background-color: #f5f5f5;
    border-color: transparent;
    color: #333;

    &:hover,
    &:focus {
      background-color: #eee;
      border-color: transparent;
      color: #333;
    }
  }
}

.payment-methods {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  min-height: 50px;

  .payment-button {
    min-width: 175px;
    height: 50px;
    border-radius: 8px;
    background-color: #f5f5f5;
    border-color: transparent;

    &:hover,
    &:focus {
      background-color: #eee;
      border-color: transparent;
    }

    &.el-button--primary {
      color: #fff;
      background-color: $primary-color-pc;
      border-color: $primary-color-pc;
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgb(227 87 40 / 30%);

      &:hover,
      &:focus {
        background-color: $primary-color-pc-2;
        border-color: $primary-color-pc-2;
      }

      .payment-method-content {
        .payment-name {
          color: #fff !important;
        }

        .payment-balance {
          color: rgb(255 255 255 / 80%) !important;
        }
      }
    }

    .payment-method-content {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      gap: 10px;

      .payment-icon {
        width: 24px;
        height: 24px;
        border-radius: 50%;
      }

      .payment-info {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;

        .payment-name {
          color: #333;
          font-size: 14px;
          font-weight: 600;
          line-height: 20px;
        }

        .payment-balance {
          color: #666;
          font-size: 12px;
          line-height: 14px;
          opacity: 0.8;
        }
      }
    }
  }
}

.coupon-selector {
  width: 380px;
  cursor: pointer;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 12px 16px;
  background-color: #f9f9f9;
  transition: all 0.3s ease;

  &:hover {
    border-color: $primary-color-pc;
  }

  .coupon-content {
    display: flex;
    align-items: center;
    gap: 8px;

    .coupon-icon {
      width: 24px;
      height: 24px;
    }

    .coupon-text {
      flex: 1;
      color: #666;
      font-size: 14px;

      &.highlight {
        color: $primary-color-pc;
        font-weight: 500;
      }
    }

    .arrow-icon {
      color: #999;
      font-size: 14px;
    }
  }

  .no-coupon {
    color: #999;
    font-size: 14px;
  }
}

.platform-selector {
  .platform-option {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    width: 175px;
    height: 50px;
    padding: 12px 20px;
    background: #f5f5f5;
    border-radius: 8px;

    .platform-icon {
      width: 24px;
      height: 24px;
    }

    &.selected {
      background: $primary-color-pc;
      color: #fff;
      font-weight: 500;
    }
  }
}

.terms-header {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;

  .dot {
    color: #999;
    font-size: 14px;
  }

  .terms-title {
    font-size: 16px;
    font-weight: 600;
  }
}

.terms-container {
  display: flex;
  flex-direction: column;
  gap: 16px;

  .terms-content {
    position: relative;
    width: 100%;
    height: 600px;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    overflow: hidden;

    .pdf-container {
      width: 100%;
      height: 100%;
      background: #fff;

      :deep(.pdfjs) {
        width: 100% !important;
        height: 100% !important;
        background: #fff !important;
      }

      :deep(.pdfh5-container) {
        width: 100% !important;
        height: 100% !important;
      }

      :deep(.loading) {
        padding: 20px;
        color: $primary-color-pc !important;
        text-align: center;
      }

      :deep(.pageNumber) {
        color: $primary-color-pc !important;
      }

      :deep(.loadingBar) {
        background: $primary-color-pc !important;
      }

      :deep(.zoom-controls) {
        position: absolute;
        right: 10px;
        bottom: 10px;
        z-index: 100;
        display: flex;
        gap: 8px;

        .zoom-btn {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 30px;
          height: 30px;
          background: $primary-color-pc;
          color: white;
          font-size: 18px;
          border: none;
          border-radius: 50%;
          cursor: pointer;

          &:hover {
            background: $primary-color-pc-2;
          }
        }
      }
    }
  }

  .terms-agreement {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
  }
}
</style>
