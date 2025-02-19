<!-- Add Challenge Page -->
<template>
  <div class="add-challenge">
    <sub-page-layout :title="TEXTS.ADD_CHALLENGE.TITLE" nav-bar-bg-color="#021a1e">
      <div class="content-container">
        <div class="content">
          <!-- Trading Account Currency -->
          <div class="currency-section section">
            <div class="currency-content">
              <div class="left-part">
                <span class="section-title">{{
                  TEXTS.ADD_CHALLENGE.TRADING_ACCOUNT_CURRENCY
                }}</span>
                <img
                  class="icon-detail"
                  src="@/assets/images/icon_xiangqing@2x.png"
                  @click="showInfoDialog(TEXTS.ADD_CHALLENGE.TRADING_ACCOUNT_CURRENCY_INFO)"
                />
              </div>
              <div class="right-part">
                <div class="flag us-flag"></div>
                <span class="currency-text">{{ TEXTS.ADD_CHALLENGE.CURRENCY.USD }}</span>
              </div>
            </div>
          </div>

          <!-- Choose Account Size -->
          <div class="account-size-section section">
            <div class="section-title">{{ TEXTS.ADD_CHALLENGE.CHOOSE_ACCOUNT_SIZE.TITLE }}</div>
            <div
              class="size-options"
              data-v-option-group-2
              v-option-group="{
                value: formData.accountSize,
                onChange: handleAccountSizeChange
              }"
            >
              <div
                class="size-option"
                :class="{ active: formData.accountSize === 'two-phase' }"
                data-option="two-phase"
              >
                {{ TEXTS.ADD_CHALLENGE.CHOOSE_ACCOUNT_SIZE.TWO_PHASE }}
              </div>
            </div>
          </div>

          <!-- Account Type -->
          <div class="section">
            <div class="section-title">
              {{ TEXTS.ADD_CHALLENGE.ACCOUNT_TYPE }}
            </div>
            <div
              class="account-types"
              v-option-group="{
                value: formData.accountType,
                onChange: handleAccountTypeChange
              }"
            >
              <div
                class="account-type"
                :class="{ active: formData.accountType === 'basic' }"
                data-option="basic"
              >
                <div class="option-value">{{ TEXTS.ADD_CHALLENGE.ACCOUNT_TYPES.BASIC.NAME }}</div>
                <div class="option-detail">
                  {{ TEXTS.ADD_CHALLENGE.ACCOUNT_TYPES.BASIC.DETAIL }}
                </div>
              </div>
              <div
                class="account-type"
                :class="{ active: formData.accountType === 'pro' }"
                data-option="pro"
              >
                <div class="option-value">{{ TEXTS.ADD_CHALLENGE.ACCOUNT_TYPES.PRO.NAME }}</div>
                <div class="option-detail">{{ TEXTS.ADD_CHALLENGE.ACCOUNT_TYPES.PRO.DETAIL }}</div>
              </div>
            </div>
            <div v-if="formData.accountType === 'pro'" class="info-text">
              <img class="icon-tips" src="@/assets/images/icon_tips@2x.png" />
              {{ TEXTS.ADD_CHALLENGE.PRO_INFO }}
            </div>
          </div>

          <!-- Account Balance -->
          <div class="section">
            <div class="section-title">
              {{ TEXTS.ADD_CHALLENGE.ACCOUNT_BALANCE }}
              <img
                class="icon-detail"
                src="@/assets/images/icon_xiangqing@2x.png"
                @click="showInfoDialog(TEXTS.ADD_CHALLENGE.ACCOUNT_BALANCE_INFO)"
              />
            </div>
            <div
              class="balance-options-wrapper"
              data-v-option-group-2
              v-option-group="{
                value: formData.balance,
                onChange: handleBalanceChange
              }"
              v-loading="balanceAmountsLoading"
            >
              <div class="balance-grid">
                <template v-for="(amount, index) in balanceAmounts" :key="amount">
                  <div
                    class="balance-card"
                    :class="{ active: formData.balance === amount }"
                    :data-option="amount"
                  >
                    <div class="balance-value">
                      {{ amount }} {{ TEXTS.ADD_CHALLENGE.CURRENCY.USD }}
                    </div>
                    <!-- <div class="balance-promotion" v-if="getOptionPromotions(amount)">
                      {{ getOptionPromotions(amount) }}
                    </div> -->
                  </div>
                  <!-- 每3个按钮后添加一个tip容器 -->
                  <div
                    v-if="
                      ((index + 1) % 3 === 0 || index === balanceAmounts.length - 1) &&
                      originalPrice !== currentPrice
                    "
                    class="info-tooltip"
                    :data-position="(balanceAmounts.indexOf(formData.balance) % 3) + 1"
                    v-show="
                      formData.balance === balanceAmounts[index - (index % 3)] ||
                      formData.balance === balanceAmounts[index - (index % 3) + 1] ||
                      formData.balance === balanceAmounts[index - (index % 3) + 2]
                    "
                  >
                    <div class="tooltip-content">
                      <!-- <img class="icon-tips" src="@/assets/images/icon_tips@2x.png" /> -->
                      <span>
                        {{
                          TEXTS.ADD_CHALLENGE.PROMOTION_INFO(
                            formData.balance,
                            currentPrice,
                            formData.balance
                          )
                        }}</span
                      >
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>

          <!-- Payment Method -->
          <div class="section">
            <div class="section-title">Payment Method</div>
            <div
              class="payment-methods"
              data-v-option-group-2
              v-option-group="{
                value: formData.paymentMethod,
                onChange: handlePaymentMethodChange
              }"
              v-loading="paymentMethodsLoading"
            >
              <div
                v-for="option in filteredPaymentMethods"
                :key="option.value"
                class="payment-method-card"
                :class="{ active: formData.paymentMethod === option.value }"
                :data-option="option.value"
              >
                <!-- <div class="payment-icon">
                  <div v-if="option.type === 1" class="usdt-icon"></div>
                  <div v-else-if="option.type === 2" class="easypaisa-icon"></div>
                  <div v-else class="wallet-icon"></div>
                </div> -->
                <div class="payment-info">
                  <div class="payment-name">{{ option.label }}</div>
                  <div v-if="option.type === 0" class="payment-balance">
                    Balance: {{ option.balance }}
                  </div>
                  <div v-if="option.type === 2" class="payment-limit">
                    Limit {{ option.limits }} PKR
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Terms and Conditions -->
          <div class="terms-section">
            <div class="terms-content">
              <div class="terms-text">
                <div id="pdfContainer" ref="pdfContainer" class="pdf-container"></div>
              </div>

              <div class="price-section">
                <div class="price-info">
                  <span class="original-price" v-if="originalPrice !== currentPrice"
                    >${{ originalPrice }}</span
                  >
                  <span class="current-price">${{ currentPrice }}</span>
                </div>
                <div class="promotion-text" v-if="currentPromotions">
                  {{ currentPromotions }}
                </div>
              </div>
            </div>
          </div>

          <div class="bottom-buttons">
            <div class="estimated-price">
              <span class="label">{{ TEXTS.ADD_CHALLENGE.ESTIMATED_PRICE.LABEL }}</span>
              <span class="price">${{ estimatedPrice }}</span>
            </div>
            <van-button
              class="confirm-button"
              :loading="addChallengeLoading"
              :disabled="addChallengeLoading"
              @click="onConfirm"
            >
              {{ TEXTS.ADD_CHALLENGE.BUTTON.CONFIRM }}
            </van-button>
          </div>
        </div>
      </div>
    </sub-page-layout>

    <info-dialog
      v-model="dialogVisible"
      :title="currentDialogInfo?.title"
      :message="currentDialogInfo?.message"
      :type="dialogConfig.type"
      :height="dialogConfig.height"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick, reactive, watch } from 'vue'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { useAccountPriceStore } from '@/stores/account-price'
import { TEXTS } from '@/constants/texts'
import { showToast } from 'vant'
import Pdfh5 from 'pdfh5'
import 'pdfh5/css/pdfh5.css'
import InfoDialog from '@/components/common/InfoDialog.vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { POPUP_NAMES } from '@/constants/enums'
import { useCreateAccountStore } from '@/stores/create-account'
import { storeToRefs } from 'pinia'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { getPaymentMethodsApi } from '@/server/api/get-payment-methods'
import { useAppsFlyerStore } from '@/stores/appsFlyer'

const accountPriceStore = useAccountPriceStore()
const { loading: balanceAmountsLoading } = storeToRefs(accountPriceStore)

const createAccountStore = useCreateAccountStore()
const appsFlyerStore = useAppsFlyerStore()
const { isApp, packageName } = storeToRefs(appsFlyerStore)

const selectCurrencyLoading = ref(false)
const selectAccountTypeLoading = ref(false)

// 监听路由参数，设置默认选中的余额
const route = useRoute()

// 设置默认选中的余额
const setDefaultBalance = () => {
  let availableAmounts =
    accountPriceStore.accountPriceData?.options?.map(option => option.value) || []

  // 如果是 BUY_ONE_GET_ONE 类型，过滤掉小于 5000 的选项
  if (route.query.type === POPUP_NAMES.BUY_ONE_GET_ONE) {
    availableAmounts = availableAmounts.filter(amount => amount >= 5000)
  }

  const balanceFromQuery = Number(route.query.balance)

  // 如果 URL 中有余额参数且在可选范围内，则使用该余额
  if (balanceFromQuery && availableAmounts.includes(balanceFromQuery)) {
    formData.balance = balanceFromQuery
  } else {
    // 否则根据类型选择默认值
    if (route.query.type === POPUP_NAMES.BUY_ONE_GET_ONE) {
      formData.balance = availableAmounts[0] // 选择第一个可用选项
    } else {
      formData.balance = accountPriceStore.getDefaultBalance
    }
  }
}

// 支付方式相关
const paymentMethodsLoading = ref(false)
const paymentMethods = ref([])

// 获取支付方式列表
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
  } finally {
    paymentMethodsLoading.value = false
  }
}

// 过滤支付选项
const filteredPaymentMethods = computed(() => {
  // 如果支付金额为0,只显示钱包支付方式
  if (Number(currentPrice.value) === 0) {
    return paymentMethods.value.filter(option => option.type === 0)
  }

  // 如果是app且包名为com.prop.vebson，则过滤掉USDT选项
  if (isApp && packageName === 'com.prop.vebson') {
    return paymentMethods.value.filter(option => option.type !== 1)
  }
  return paymentMethods.value
})

// 初始化支付方式
const initializePaymentMethod = () => {
  if (Number(currentPrice.value) === 0) {
    // 如果支付金额为0,默认选择钱包支付方式
    formData.paymentMethod = 0
  } else if (isApp && packageName === 'com.prop.vebson') {
    formData.paymentMethod = 0 // Wallet
  } else if (filteredPaymentMethods.value.length > 0) {
    formData.paymentMethod = filteredPaymentMethods.value[0].value
  }
}

// 初始化账户价格数据
onMounted(async () => {
  try {
    balanceAmountsLoading.value = true
    await accountPriceStore.fetchAccountPriceData()
    // 设置默认选中的余额
    setDefaultBalance()
    // 获取支付方式列表
    await fetchPaymentMethods()
    // 初始化支付方式
    initializePaymentMethod()

    // 访问购买页埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.PV_BUY_PAGE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_BUY_PAGE]
      })
    )

    // 第一步：进入到【Challenge】页面埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.CHALLENGE_PAGE_ENTER,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.CHALLENGE_PAGE_ENTER]
      })
    )
  } catch (error) {
    showToast(error.message || 'Failed to fetch account price data')
  } finally {
    balanceAmountsLoading.value = false
  }
})

// 表单数据
const formData = reactive({
  currency: TEXTS.ADD_CHALLENGE.CURRENCY.USD,
  balance: '',
  accountType: 'basic',
  accountSize: 'two-phase',
  referralCode: '',
  paymentMethod: ''
})

// 计算余额选项
const balanceAmounts = computed(() => {
  let amounts = accountPriceStore.accountPriceData?.options?.map(option => option.value) || []

  // 如果是 BUY_ONE_GET_ONE 类型，过滤掉小于 5000 的选项
  if (route.query.type === POPUP_NAMES.BUY_ONE_GET_ONE) {
    amounts = amounts.filter(amount => amount >= 5000)
  }

  return amounts
})

// 选择方法
const selectCurrency = async currency => {
  if (selectCurrencyLoading.value) return
  try {
    selectCurrencyLoading.value = true
    formData.currency = currency
  } finally {
    selectCurrencyLoading.value = false
  }
}

const selectAccountType = async type => {
  if (selectAccountTypeLoading.value) return
  try {
    selectAccountTypeLoading.value = true
    formData.accountType = type
  } finally {
    selectAccountTypeLoading.value = false
  }
}

const router = useRouter()

const addChallengeLoading = ref(false)

const onConfirm = async () => {
  if (addChallengeLoading.value) return

  try {
    addChallengeLoading.value = true

    // 点击【Confirm & Proceed to payment】按钮埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.CONFIRM_PAYMENT_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.CONFIRM_PAYMENT_BUTTON]
      })
    )

    // 参数验证
    if (!formData.balance) {
      showToast('Please select account balance')
      return
    }

    // 准备参数
    const params = {
      balance: formData.balance,
      leverage: formData.accountType === 'basic' ? 100 : 30,
      paymentMethod: formData.paymentMethod
    }

    // 如果有推荐码才添加到参数中
    if (formData.referralCode) {
      params.referralCode = formData.referralCode
    }

    // 调用创建账户接口
    await createAccountStore.createRealAccount(params)

    // 成功后跳转到支付页面
    router.push({ name: ROUTES.PAY_ORDER })
  } catch (error) {
    showToast(error.message || TEXTS.ERRORS.ACCOUNT.CREATE_FAILED)
  } finally {
    addChallengeLoading.value = false
  }
}

// 定义不同类型内容的弹窗配置
const DIALOG_CONFIG = {
  [TEXTS.ADD_CHALLENGE.TRADING_ACCOUNT_CURRENCY]: {
    type: 'long',
    height: 200
  },
  default: {
    type: 'long',
    height: 200
  }
}

const dialogVisible = ref(false)
const currentDialogInfo = ref(null)

// 根据当前内容类型计算弹窗配置
const dialogConfig = computed(() => {
  if (!currentDialogInfo.value?.title) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialogInfo.value.title] || DIALOG_CONFIG.default
})

const showInfoDialog = info => {
  dialogVisible.value = true
  currentDialogInfo.value = {
    ...info,
    type: info.type || 'default' // 确保有 type 属性
  }
}

const pdfUrl = '/gtc.pdf'

const pdfContainer = ref(null)
let pdfh5Instance = null

// 计算当前选中的价格信息
const selectedPriceInfo = computed(() => {
  if (!formData.balance) return null
  return accountPriceStore.accountPriceData.options.find(
    option => option.value === formData.balance
  )
})

// 计算原始价格
const originalPrice = computed(() => {
  return selectedPriceInfo.value?.originalPrice || 0
})

const currentPrice = computed(() => {
  return selectedPriceInfo.value?.price || 0
})

// 计算预估价格
const estimatedPrice = computed(() => {
  return currentPrice.value
})

onMounted(() => {
  // 确保DOM已经渲染
  nextTick(() => {
    pdfh5Instance = new Pdfh5('#pdfContainer', {
      pdfurl: '/gtc.pdf'
    })

    pdfh5Instance.on('complete', function (status, msg, time) {
      console.log('加载完成', status, msg, time)
    })

    pdfh5Instance.on('error', function (msg) {
      console.error('PDF加载错误:', msg)
    })
  })
})

onBeforeUnmount(() => {
  if (pdfh5Instance) {
    pdfh5Instance.destroy()
  }
})

const handleBalanceChange = value => {
  formData.balance = Number(value)
}

const handleAccountTypeChange = value => {
  formData.accountType = value
}

const handleAccountSizeChange = value => {
  formData.accountSize = value
}

const handlePaymentMethodChange = value => {
  formData.paymentMethod = Number(value)
}

// 获取指定余额选项的促销文案
const getOptionPromotions = amount => {
  const option = accountPriceStore.accountPriceData.options.find(opt => opt.value === amount)
  return option?.promotions || null
}

// 获取当前选中余额的促销文案
const currentPromotions = computed(() => {
  if (!formData.balance) return null
  return getOptionPromotions(formData.balance)
})

// 监听路由参数变化
watch(
  () => route.query,
  () => {
    setDefaultBalance()
  },
  { deep: true }
)
</script>

<style lang="scss" scoped>
.add-challenge {
  width: 100vw;
  height: 100%;

  // background: linear-gradient(180deg, #000 0%, $bg-dark-1 100%);
  background: $bg-black-1-2;

  // 添加 CSS 变量
  --transition-duration: 0.12s;
  --active-opacity: 0.8;
  --hover-opacity: 0.8;

  .currency-section {
    // background: $bg-dark-3;
    border-radius: 12px;
    overflow: hidden;

    .currency-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      min-height: 50px;

      .left-part {
        display: flex;
        align-items: center;
        gap: 8px;

        .icon-detail {
          width: 16px;
          height: 16px;
          cursor: pointer;
        }
      }

      .right-part {
        display: flex;
        align-items: center;
        gap: 8px;

        .flag {
          width: 24px;
          height: 16px;

          &.us-flag {
            background: url('@/assets/images/us-flag.png') no-repeat center/cover;
          }
        }

        .currency-text {
          color: #fff;
          font-size: 14px;
          font-weight: 400;
        }
      }
    }
  }

  .account-size-section {
    margin: 10px 0;

    .size-options {
      .size-option {
        display: inline-flex;
        justify-content: center;
        align-items: center;
        width: 162px;
        height: 40px;
        background: $primary-color-2;
        background: rgb(241 91 68 / 14%);
        color: $primary-color;
        font-family: $font-family-sf-medium;
        font-size: 14px;
        font-weight: 500;
        border-radius: 6px;
        cursor: pointer;
        box-sizing: border-box;
        border: 1px solid $primary-color;
        line-height: normal;
        letter-spacing: 0;

        &.active {
          opacity: 0.9;
        }
      }
    }
  }
}

.content-container {
  display: flex;
  flex-direction: column;

  // margin: 10px 20px 25px;
  padding: 25px 20px;
  background: $bg-black-1-2;

  .content {
    color: #fff;

    // 每个区块的通用
    .section {
      margin-bottom: 25px;

      //   padding: 16px;
      //   background: rgb(255 255 255 / 5%);
      border-radius: 12px;

      .section-title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #fff;
        font-family: $font-family-sf;
        font-size: 13px;
        font-weight: 400;
        font-weight: normal;
        line-height: 22px;
        letter-spacing: 0;
        margin-bottom: 5px;

        h3 {
          margin: 0;
          color: #fff;
          font-family: $font-family-bold;
          font-size: 16px;
        }

        .icon-detail {
          width: 20px;
          height: 20px;
          cursor: pointer;
        }
      }
    }

    // 货币选择区域
    .currency-options {
      display: flex;
      gap: 10px;

      .currency-item {
        // flex: 1;
        width: 98px;
        height: 63px;
        padding: 12px;
        background: #fff;
        border: none;
        border-radius: 14px;
        font-size: 14px;
        line-height: 13px;

        &.active {
          background: $primary-color-2;
          color: #fff;
        }

        .flag {
          width: 48px;
          height: 32px;
          margin-bottom: 4px;

          &.us-flag {
            background: url('@/assets/images/us-flag.png') no-repeat center center / cover;
          }
        }
      }
    }

    // 账户余额网格
    .balance-options-wrapper {
      position: relative;
      margin-bottom: 12px;
      min-height: 120px;

      // 添加 loading 相关样式
      :deep([data-v-loading]) {
        position: absolute;
        z-index: 10;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        inset: 0;
        border-radius: 12px;
      }

      .balance-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;

        .balance-card {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 105px;
          height: 40px;
          background: $bg-dark-4;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: all var(--transition-duration) ease;

          .balance-value {
            color: $text-white-0;
            font-family: $font-family-sf-medium;
            font-size: 14px;
            font-weight: 500;
            line-height: 20px;
            transition: color var(--transition-duration) ease;
          }

          .balance-promotion {
            color: $primary-color;
            font-size: 12px;
            line-height: 14px;
            transition: color var(--transition-duration) ease;
            margin-top: 4px;
          }

          &.active {
            background: rgb(241 91 68 / 14%);
            border: 1px solid $primary-color;
            opacity: 0.9;

            .balance-value {
              color: $primary-color;
            }

            .balance-promotion {
              color: $primary-color;
            }
          }
        }

        .info-tooltip {
          position: relative;
          z-index: 1;
          margin: 0 0 10px;
          padding: 12px;
          background: #142c2f;
          grid-column: span 3; // 跨越3列
          box-sizing: border-box;
          border: 0.5px solid rgb(255 255 255 / 16%);
          border-radius: 6px;
          animation: fadeIn 0.3s ease;

          &::before {
            position: absolute;
            top: -6px;
            z-index: -1;
            width: 12px;
            height: 12px;
            background: #142c2f;
            content: '';
            border-right: 0.5px solid rgb(255 255 255 / 16%);
            border-top: 0.5px solid rgb(255 255 255 / 16%);
            transform: rotate(-45deg);
            margin-left: -6px;
          }

          &[data-position='1']::before {
            left: 13.5%;
          }

          &[data-position='2']::before {
            left: 50%;
          }

          &[data-position='3']::before {
            left: 86.5%;
          }

          .tooltip-content {
            display: flex;
            align-items: flex-start;
            gap: 8px;

            .icon-tips {
              width: 16px;
              height: 16px;
              margin-top: 2px;
            }

            span {
              flex: 1;
              color: #fff;
              font-family: $font-family-sf-medium;
              font-size: 10px;
              font-weight: 500;
              line-height: 14px;
              text-align: center;
            }
          }
        }
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    // 账户类型选择
    .account-types {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;

      .account-type {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 162px;
        height: 40px;
        background: $bg-dark-4;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        transition: all var(--transition-duration) ease;

        .option-value {
          color: $text-white-0;
          font-family: $font-family-sf-medium;
          font-size: 14px;
          font-weight: 500;
          line-height: 20px;
          transition: color var(--transition-duration) ease;
        }

        .option-detail {
          color: $text-gray-2;
          font-size: 12px;
          line-height: 14px;
          transition: color var(--transition-duration) ease;
        }

        &.active {
          background: rgb(241 91 68 / 14%);
          border: 1px solid $primary-color;
          opacity: 0.9;

          .option-value,
          .option-detail {
            color: $primary-color;
          }
        }
      }
    }

    // 提示文本
    .info-text {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-top: 12px;
      padding: 0 4px;
      color: $text-gray-2;
      font-size: 12px;
      line-height: 15px;
    }

    .icon-tips {
      width: 16px;
      height: 16px;
    }

    // 条款部分
    .terms-section {
      position: relative;
      width: 315px;
      height: 400px;
      margin: 0 0 20px;
      padding: 0 4px;

      // background: rgb(255 252 252 / 8%);
      background: $bg-dark-3;
      border-radius: 30px;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        inset: 0;
        padding: 1px;
        background: linear-gradient(153deg, rgb(246 230 229 / 100%), rgb(242 100 67 / 100%));
        mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        mask-composite: xor;
        mask-composite: exclude;
        pointer-events: none;
        border-radius: 30px;
      }

      .terms-content {
        position: relative;
        height: 100%;
        padding: 10px 0 0;

        .terms-text {
          height: 100%;
          overflow: hidden;
          padding: 0 0 50px;
          border-radius: 8px;

          .pdf-container {
            width: 100%;
            height: 100%;

            // min-height: 300px;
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
              background: $primary-color-2;
              color: white;
              font-size: 18px;
              border: none;
              border-radius: 50%;
              cursor: pointer;

              &:active {
                opacity: 0.8;
              }
            }
          }

          :deep(.pdfjs) {
            background: transparent !important;
          }

          :deep(.loading) {
            color: $primary-color-2 !important;
          }

          :deep(.pageNumber) {
            color: $primary-color-2 !important;
          }

          :deep(.loadingBar) {
            background: $primary-color-2 !important;
          }
        }

        .price-section {
          position: absolute;
          right: 0;
          bottom: 0;
          left: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          height: 47px;
          margin: 0 0 4px;
          background: url('@/assets/images/rectangle@2x.png') no-repeat center/100% 100%;
          text-align: center;

          .price-info {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 10px;
            line-height: 18px;

            .original-price {
              color: $text-gray-3;
              font-family: $font-family-bold;
              font-size: 16px;
              text-decoration: line-through;
            }

            .current-price {
              color: $primary-color-2;
              font-family: $font-family-bold;
              font-size: 16px;
            }
          }

          .promotion-text {
            color: $primary-color-2;
            font-size: 12px;
            line-height: 14px;
          }
        }
      }
    }

    .bottom-buttons {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-top: auto;

      .estimated-price {
        position: relative;
        z-index: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 130px;
        height: 44px;
        background: $bg-dark-3;
        border-radius: 22px;

        &::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url('@/assets/images/btn_bg@2x.png') 100% no-repeat;
          background-size: 100% 100%;
          border-radius: inherit;
          pointer-events: none;
        }

        .label {
          position: relative;
          color: $text-gray-2;
          font-size: 12px;
        }

        .price {
          position: relative;
          color: $text-white-0;
          font-family: $font-family-bold;
          font-size: 14px;
        }
      }

      .confirm-button {
        width: 180px;
        height: 44px;
        padding: 5px 20px;
        background: $primary-color-2;
        color: $text-white-0;

        // font-family: $font-family-bold;
        font-size: 14px;
        border: none;
        border-radius: 22px;

        :deep(span) {
          // font-size: 14px;
        }

        &:active {
          opacity: 0.8;
        }
      }
    }

    // 支付方式选择
    .payment-methods {
      position: relative;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-top: 12px;

      .payment-method-card {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 162px;
        height: 44px;
        padding: 12px;
        background: $bg-dark-4;
        border: none;
        border-radius: 6px;

        &.active {
          background: rgb(241 91 68 / 14%);
          border: 1px solid $primary-color;
          opacity: 0.9;

          .payment-name,
          .payment-balance,
          .payment-limit {
            color: $primary-color;
          }
        }

        .payment-icon {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 40px;
          height: 40px;
          background: rgb(255 255 255 / 10%);
          border-radius: 50%;

          .usdt-icon {
            width: 24px;
            height: 24px;
            background: url('@/assets/images/icon-usdt.png') no-repeat center/24px;
          }

          .wallet-icon {
            width: 24px;
            height: 24px;
            background: url('@/assets/images/icon-wallet.png') no-repeat center/24px;
          }

          .easypaisa-icon {
            width: 24px;
            height: 24px;
            background: url('@/assets/images/icon-easypaisa.png') no-repeat center/24px;
          }
        }

        .payment-info {
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 4px;
          overflow: hidden;

          .payment-name {
            color: $text-white-0;
            font-family: $font-family-sf-medium;
            font-size: 14px;
            font-weight: 500;
            line-height: 20px;
            transition: color var(--transition-duration) ease;
          }

          .payment-balance,
          .payment-limit {
            color: $text-gray-2;
            font-size: 12px;
            line-height: 14px;
            transition: color var(--transition-duration) ease;
          }
        }
      }
    }
  }
}
</style>
