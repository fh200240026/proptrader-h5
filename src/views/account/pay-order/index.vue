<template>
  <div class="pay-order">
    <sub-page-layout :title="t('PAY_ORDER.TITLE')">
      <div class="content-container" v-pseudo-class:before="'gradient-bg-header'">
        <div class="order-container">
          <!-- 订单状态 -->
          <div class="order-status">
            <div class="title">{{ t('PAY_ORDER.STATUS.TITLE') }}</div>
            <div v-html="t('PAY_ORDER.STATUS.DESCRIPTION')" class="description"></div>
          </div>

          <!-- 订单信息 -->
          <div class="order-info">
            <div class="info-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.ORDER_NUMBER') }}</span>
              <span class="value">{{ accountData.proformaNo }}</span>
            </div>
            <div class="info-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.ACCOUNT_SIZE') }}</span>
              <span class="value highlight">${{ accountData.balance }}</span>
            </div>
            <div class="info-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.ACCOUNT_TYPE') }}</span>
              <span class="value">{{ accountData.accountType }}</span>
            </div>
            <div class="info-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.PLATFORM') }}</span>
              <span class="value">{{ t('PAY_ORDER.VALUES.PLATFORM') }}</span>
            </div>
            <div class="info-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.TRADING_ACCOUNT_CURRENCY') }}</span>
              <span class="value highlight">{{ accountData.tradingAccountCurrency }}</span>
            </div>
            <div class="info-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.PAYMENT_METHOD') }}</span>
              <div class="value with-arrow" @click="showWalletSheet = true">
                <span :class="{ highlight: formData.paymentMethod }">
                  {{ getSelectedWalletLabel }}
                </span>
                <img src="@/assets/images/icon_jiantoutiaozhuan_white@2x.png" class="arrow-icon" />
              </div>
            </div>
            <div class="info-item" v-if="!isFromReset && !isResetOrder">
              <span class="label">{{ t('PAY_ORDER.LABELS.COUPON') }}</span>
              <div class="value with-arrow" @click="showCouponSheet = true">
                <span :class="{ highlight: selectedCoupons.length > 0 }">
                  {{ getSelectedCouponText }}
                </span>
                <img src="@/assets/images/icon_jiantoutiaozhuan_white@2x.png" class="arrow-icon" />
              </div>
            </div>
          </div>
        </div>

        <!-- 支付按钮 -->
        <van-button
          class="pay-button"
          block
          :loading="confirmPayLoading"
          :disabled="confirmPayLoading"
          @click="handlePay"
        >
          {{ payButtonText }}
        </van-button>
      </div>
    </sub-page-layout>

    <!-- 钱包选择弹窗 -->
    <bottom-action-sheet
      v-model="showWalletSheet"
      :options="
        filteredWalletOptions.map(option => ({
          ...option,
          label: option.sheetLabel,
          type: option.value,
          value: getPaymentComboValue(option.value, option.wayCode)
        }))
      "
      :selected-value="getPaymentComboValue(formData.paymentMethod, formData.wayCode)"
      @select="handleWalletSelect"
    />

    <!-- 优惠券选择弹窗 -->
    <bottom-action-sheet
      v-if="!isFromReset && !isResetOrder"
      v-model="showCouponSheet"
      :title="t('PAY_ORDER.SHEETS.COUPON.TITLE')"
      multiple
    >
      <div class="coupon-list">
        <template v-if="couponOptions.length">
          <coupon-card
            v-for="option in couponOptions"
            :key="option.value"
            :coupon="option.coupon"
            :is-active="selectedCoupons.some(c => c.id === option.coupon.id)"
            :is-unselected="!selectedCoupons.some(c => c.id === option.coupon.id)"
            :disabled="option.disabled"
            :form-data="accountData"
            @click="handleCouponSelect(option)"
          />
        </template>
        <div v-else class="empty-content">
          {{ t('PAY_ORDER.SHEETS.COUPON.EMPTY_TEXT') }}
        </div>
      </div>
    </bottom-action-sheet>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onActivated, reactive, onBeforeUnmount } from 'vue'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import CouponCard from '@/components/common/CouponCard.vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { BACK_ORIGIN_IFRAME_KEYS } from '@/constants/texts'
import { useCreateAccountStore } from '@/stores/create-account'
import { useCreateFreeTrialAccountStore } from '@/stores/create-free-trial-account'
import { usePayOrderStore } from '@/stores/pay-order'
import { useConfirmPayStore } from '@/stores/confirm-pay'
import { useMyCouponsStore } from '@/stores/get-my-coupons'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { showToast } from 'vant'
import { ROUTES } from '@/constants/routes'
import { COUPON_STATE, POPUP_EVENTS } from '@/constants/enums'
import { asyncWindowOpen } from '@/utils/window-utils'
import { getPaymentMethodsApi } from '@/server/api/get-payment-methods'
import {
  triggerPopup,
  addPopupListener,
  removePopupListener,
  POPUP_CLOSED_EVENT
} from '@/utils/popup-event'
import { updatePopupApi } from '@/server/api/update-popup'

// 使用i18n
const { t } = useI18n()

const router = useRouter()
const route = useRoute()
const showWalletSheet = ref(false)
const showCouponSheet = ref(false)
const selectedWallet = ref('')
const selectedCoupons = ref([])

const createAccountStore = useCreateAccountStore()
const createFreeTrialAccountStore = useCreateFreeTrialAccountStore()
const payOrderStore = usePayOrderStore()
const confirmPayStore = useConfirmPayStore()
const myCouponsStore = useMyCouponsStore()
const appsFlyerStore = useAppsFlyerStore()
const { isApp, packageName } = appsFlyerStore

// 支付方式选项
const walletOptions = ref([])

// 获取支付方式列表
const fetchPaymentMethods = async () => {
  try {
    const response = await getPaymentMethodsApi()
    if (response?.data?.length) {
      walletOptions.value = response.data.map(item => {
        // 选择面板显示的label（包含括号内容）
        let sheetLabel = item.paymentMethodsName
        if (item.paymentMethods === 0) {
          sheetLabel = `${item.paymentMethodsName} (Balance: ${item.balance})`
        } else if (item.paymentMethods === 2) {
          sheetLabel = `${item.paymentMethodsName} (Limit ${item.limits} PKR)`
        }

        return {
          label: item.paymentMethodsName, // 表单显示的label（不含括号内容）
          sheetLabel, // 选择面板显示的label（含括号内容）
          value: item.paymentMethods,
          type: item.paymentMethods,
          wayCode: item.wayCode
        }
      })
    }
  } catch (error) {
    console.error('Failed to fetch payment methods:', error)
  }
}

// 过滤支付选项
const filteredWalletOptions = computed(() => {
  // 如果支付金额为0,只显示钱包支付方式
  if (Number(discountedPrice.value) === 0) {
    return walletOptions.value.filter(option => option.type === 0)
  }

  // 如果是app且包名为com.prop.vebson，则过滤掉USDT选项
  if (isApp && packageName === 'com.prop.vebson') {
    return walletOptions.value.filter(option => option.type !== 1)
  }
  return walletOptions.value
})

// 从 sessionStorage 获取类型
const isFreeTrialMode = computed(() => sessionStorage.getItem('account_type') === 'free-trial')

// 表单数据
const formData = reactive({
  paymentMethod: undefined,
  wayCode: '',
  couponsIds: []
})

// 判断支付来源
const isFromMyBilling = computed(() => route.query.from === 'billing')

// 判断是否为复活订单
const isFromReset = computed(() => route.query.from === 'reset')
const isResetOrder = computed(() => accountData.value.isResetOrder === 1)

// 获取可用优惠券列表
const fetchValidCoupons = async () => {
  try {
    const result = await myCouponsStore.fetchMyCoupons({
      page: 1,
      limit: 9999,
      state: COUPON_STATE.VALID
    })
    // 将返回的数据保存到 store
    myCouponsStore.$patch({
      myCoupons: result
    })
  } catch (error) {
    console.error('Failed to fetch coupons:', error)
  }
}

// 优惠券选项
const couponOptions = computed(() => {
  // 如果售价低于10，不允许使用优惠券
  if (accountData.value.price < 10) {
    return []
  }

  const coupons = myCouponsStore.myCoupons?.data || []

  const filteredCoupons = coupons.filter(coupon => {
    // 如果有applicableProduct字段，检查当前balance是否在适用范围内
    if (coupon.applicableProduct) {
      const applicableAmounts = coupon.applicableProduct.split(',').map(Number)
      return applicableAmounts.includes(accountData.value.balance)
    }
    // 否则使用原来的accountSize匹配逻辑
    return coupon.accountSize === accountData.value.balance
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

// 初始化数据
const initializeData = async () => {
  // 初始化支付方式
  await fetchPaymentMethods()
  let selectedOption = null

  if (Number(discountedPrice.value) === 0) {
    // 如果支付金额为0,默认选择钱包支付方式
    selectedOption = filteredWalletOptions.value.find(option => option.type === 0)
    formData.paymentMethod = selectedOption ? selectedOption.value : 0
  } else if (isApp && packageName === 'com.prop.vebson') {
    // 选择钱包支付方式
    selectedOption = filteredWalletOptions.value.find(option => option.type === 0)
    formData.paymentMethod = selectedOption ? selectedOption.value : 0
  } else if (filteredWalletOptions.value.length > 0) {
    selectedOption = filteredWalletOptions.value[0]
    formData.paymentMethod = selectedOption.value
  }

  // 设置对应的wayCode
  formData.wayCode = selectedOption?.wayCode || ''

  // 根据来源判断重定向逻辑
  if (isFromMyBilling.value) {
    if (!payOrderStore.orderData) {
      router.replace({ name: ROUTES.MY_BILLING })
      return
    }
  } else if (isFromReset.value) {
    if (!payOrderStore.orderData) {
      router.replace({ name: ROUTES.ACCOUNT })
      return
    }
  } else {
    const store = isFreeTrialMode.value ? createFreeTrialAccountStore : createAccountStore
    if (!store.accountData) {
      return
    }
  }

  // 获取可用优惠券列表 - 复活订单不获取优惠券
  if (!isFromReset.value && !isResetOrder.value) {
    await fetchValidCoupons()
  }
}

onMounted(async () => {
  await initializeData()

  // 添加弹窗关闭事件监听
  addPopupListener(POPUP_CLOSED_EVENT, handleInstantPopupClosed)
})

onActivated(async () => {
  // 如果没有账户数据，重新初始化
  if (!accountData.value.id) {
    await initializeData()
  }
})

onBeforeUnmount(() => {
  // 移除弹窗关闭事件监听
  removePopupListener(POPUP_CLOSED_EVENT, handleInstantPopupClosed)
})

// 获取支付方式组合值
const getPaymentComboValue = (paymentMethod, wayCode) => {
  return `${paymentMethod}-${wayCode}`
}

// 根据来源获取账户数据
const accountData = computed(() => {
  if (isFromMyBilling.value || isFromReset.value) {
    return payOrderStore.orderData || {}
  }
  const store = isFreeTrialMode.value ? createFreeTrialAccountStore : createAccountStore
  return store.accountData || {}
})

const handleWalletSelect = option => {
  // 从 value (组合值) 中解析出 paymentMethod 和 wayCode
  const comboValue = option.value
  const parts = comboValue.split('-')
  const paymentMethod = Number(parts[0])
  const wayCode = parts[1] === 'default' ? '' : parts[1]

  formData.paymentMethod = paymentMethod
  formData.wayCode = wayCode || ''
}

const handleCouponSelect = option => {
  const index = selectedCoupons.value.findIndex(c => c.id === option.coupon.id)

  if (index === -1) {
    // 如果要选择的券是不可叠加的，先清空已选择的券
    if (option.coupon.overlayState === 0) {
      selectedCoupons.value = [option.coupon]
    } else {
      // 如果已经选择了不可叠加的券，则不允许再选择其他券
      const hasSelectedNonOverlay = selectedCoupons.value.some(c => c.overlayState === 0)
      if (!hasSelectedNonOverlay) {
        selectedCoupons.value.push(option.coupon)
      }
    }
  } else {
    // 移除选中的优惠券
    selectedCoupons.value.splice(index, 1)
  }

  // 更新表单数据中的优惠券ID列表
  formData.couponsIds = selectedCoupons.value.map(c => c.id)
}

// 将 loading 改为更明确的名称
const confirmPayLoading = ref(false)

const handlePay = async () => {
  if (confirmPayLoading.value) return

  try {
    confirmPayLoading.value = true

    // 免费试用账户直接跳转到账户页面
    if (!isFromMyBilling.value && isFreeTrialMode.value) {
      router.push({ name: ROUTES.ACCOUNT })
      return
    }

    // 如果价格为0，强制使用钱包支付方式
    if (Number(discountedPrice.value) === 0) {
      const walletOption = filteredWalletOptions.value.find(option => option.type === 0)
      formData.paymentMethod = walletOption ? walletOption.value : 0
      formData.wayCode = walletOption?.wayCode || ''
    }

    // 如果支付方式未选择，提示请选择支付方式
    if (formData.paymentMethod !== 0 && !formData.paymentMethod) {
      showToast('Please select payment method')
      return
    }

    // 只有当订单价格大于0且选择钱包支付时，才判断钱包余额
    // 暂时关闭钱包余额判断,改为由接口返回提示
    // if (Number(discountedPrice.value) > 0 && formData.paymentMethod === 0) {
    //   const walletBalance = walletOptions.value.find(option => option.type === 0)?.balance || 0
    //   if (walletBalance === 0) {
    //     showToast('Insufficient account balance, please choose another payment method')
    //     return
    //   }
    // }

    // 准备参数
    const params = {
      id: accountData.value.id,
      paymentMethods: formData.paymentMethod,
      couponsIds: formData.couponsIds,
      wayCode: formData.wayCode
    }

    // 调用确认支付接口
    const result = await confirmPayStore.confirmPay(params)

    // 根据支付方式和返回结果处理不同的跳转逻辑
    if (params.paymentMethods === 0) {
      // 检查是否需要显示弹窗
      if (result.isNeedPopup === 1) {
        // 先触发弹窗
        triggerPopup(POPUP_EVENTS.PAY_SUCCESS_CONGRATULATION)
        // 更新弹窗状态
        try {
          await updatePopupApi({ login: result.login })
        } catch (error) {
          console.error('Failed to update popup status:', error)
        }
      } else {
        router.push({ name: ROUTES.ACCOUNT })
      }
    } else if (result.payLink) {
      if (result.linkType === 0) {
        // 外部链接 - USDT或Easypaisa/Jazzcash
        await asyncWindowOpen(result.payLink, true)
        // router.push({ name: ROUTES.MY_BILLING })
        // router.push({
        //   name: ROUTES.ORIGIN_IFRAME,
        //   query: {
        //     title: t('ORIGIN_IFRAME.PAY'),
        //     key: BACK_ORIGIN_IFRAME_KEYS.PAY,
        //     link: result.payLink ? encodeURIComponent(result.payLink) : ''
        //   }
        // })
        return
      } else if (result.linkType === 1) {
        // 内部链接 - Local Transfer
        if (params.paymentMethods === 3) {
          router.push({
            name: ROUTES.LOCAL_TRANSFER,
            query: { id: accountData.value.id, amount: discountedPrice.value }
          })
        } else {
          router.push({ name: ROUTES.LOCAL_TRANSFER, amount: discountedPrice.value })
        }
        return
      }
      router.push({ name: ROUTES.ACCOUNT })
    } else {
      throw new Error('Payment link not found')
    }
  } catch (error) {
    showToast(error.message || t('ERRORS.PAYMENT.FAILED'))
    // 如果是钱包支付方式且错误码为1003（余额不足），跳转到入金页面
    if (formData.paymentMethod === 0 && error.code === '1003') {
      router.push({ name: ROUTES.ADD_DEPOSIT_FUNDS })
    }
  } finally {
    confirmPayLoading.value = false
  }
}

// 计算当前选中的支付方式显示文本
const getSelectedWalletLabel = computed(() => {
  const selectedOption = walletOptions.value.find(option => option.type === formData.paymentMethod)
  if (selectedOption) {
    return selectedOption.label // 使用不含括号内容的label
  }
  // 如果没有选中的支付方式,默认显示Wallet支付方式的名称
  const defaultWallet = walletOptions.value.find(option => option.type === 0)
  return defaultWallet?.label || t('PAY_ORDER.VALUES.WALLET')
})

// 计算当前选中的优惠券显示文本
const getSelectedCouponText = computed(() => {
  if (selectedCoupons.value.length === 0) return t('PAY_ORDER.VALUES.CHOOSE')
  return `Selected Coupons (${selectedCoupons.value.length})`
})

// 计算折扣后的价格
const discountedPrice = computed(() => {
  if (selectedCoupons.value.length === 0) return accountData.value.price

  // 计算最终折扣率
  const finalDiscount = selectedCoupons.value.reduce((total, coupon) => {
    return total * coupon.discountRate
  }, 1)

  const finalPrice = accountData.value.price * finalDiscount
  return Math.max(finalPrice, 0).toFixed(2)
})

// 修改支付按钮文本
const payButtonText = computed(() => {
  return `${t('PAY_ORDER.BUTTON.PAY')} ($${discountedPrice.value})`
})

const handleInstantPopupClosed = () => {
  // 弹窗关闭后的处理逻辑
  router.push({ name: ROUTES.ACCOUNT })
}
</script>

<style lang="scss" scoped>
.pay-order {
  height: 100%;
  background: $bg-dark-1;

  .content-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin: 10px 20px 25px;
    padding: 25px 10px;
    background: $bg-dark-4;
    gap: 25px;
    border-radius: 30px;
  }

  .order-container {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 315px;
    padding: 4px;
    background: $bg-dark-3;
    border-radius: 30px;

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
  }

  .order-status {
    height: 123px;
    padding: 15px;
    background: #fff;
    text-align: center;
    border-radius: 30px 30px 0 0;

    .title {
      color: $primary-color;
      font-family: $font-family-bold;
      font-size: 18px;
      margin-bottom: 8px;
      line-height: 21px;
    }

    .description {
      color: $primary-color;
      font-size: 12px;
      line-height: 15px;
    }
  }

  .order-info {
    display: flex;
    flex-direction: column;
    padding: 4px 0 8px;
    border-radius: 30px;
    gap: 5px;

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 56px;
      padding: 16px;
      background: rgb(255 255 255 / 10%);
      border-radius: 20px;

      .label {
        color: #fff;
        font-size: 14px;
      }

      .value {
        color: #fff;
        font-family: $font-family-bold;
        font-size: 14px;

        span {
          font-family: $font-family-bold;
          white-space: pre-line;
          text-align: right;
        }

        &.highlight {
          color: $primary-color;
        }

        &.with-arrow {
          display: flex;
          align-items: center;
          gap: 5px;

          .arrow-icon {
            width: 12px;
            height: 7px;
          }
        }
      }
    }
  }

  .pay-button {
    height: 50px;
    background: $primary-color;
    color: #fff;
    font-family: $font-family-bold;
    font-size: 16px;
    margin-top: auto;
    border: none;
    border-radius: 25px;

    &:active {
      opacity: 0.8;
    }
  }

  .coupon-list {
    padding: 0 20px;
    max-height: 400px;
    overflow-y: auto;

    .coupon-card {
      margin: 10px 0;
    }

    .empty-content {
      padding: 20px 16px;
      color: $text-black-2;
      font-size: 14px;
      text-align: center;
    }
  }
}
</style>
