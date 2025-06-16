<template>
  <div class="prop-trader-pay-order">
    <div class="pay-order-container">
      <!-- 页面标题 -->
      <div class="page-header">
        <!-- <h1 class="page-title">{{ t('PAY_ORDER.TITLE') }}</h1> -->
      </div>

      <!-- 主要内容区域 -->
      <div class="content-wrapper">
        <!-- 订单信息卡片 - 类似设计稿布局 -->
        <div class="order-card">
          <!-- 订单状态 -->
          <div class="order-status">
            <div class="status-icon">
              <svg
                viewBox="64 64 896 896"
                focusable="false"
                data-icon="check-circle"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M699 353h-46.9c-10.2 0-19.9 4.9-25.9 13.3L469 584.3l-71.2-98.8c-6-8.3-15.6-13.3-25.9-13.3H325c-6.5 0-10.3 7.4-6.5 12.7l124.6 172.8a31.8 31.8 0 0051.7 0l210.6-292c3.9-5.3.1-12.7-6.4-12.7z"
                ></path>
                <path
                  d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"
                ></path>
              </svg>
            </div>
            <div class="status-content">
              <h2 class="status-title">{{ t('PAY_ORDER.STATUS.TITLE') }}</h2>
              <p class="status-description">{{ t('PAY_ORDER.STATUS.DESCRIPTION') }}</p>
            </div>
          </div>

          <!-- 订单详情列表 -->
          <div class="order-details">
            <div class="detail-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.ORDER_NUMBER') }}</span>
              <span class="value">{{ accountData.proformaNo }}</span>
            </div>

            <div class="detail-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.ACCOUNT_SIZE') }}</span>
              <span class="value highlight">${{ accountData.balance }}</span>
            </div>

            <div class="detail-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.ACCOUNT_TYPE') }}</span>
              <span class="value">{{ accountData.accountType }}</span>
            </div>

            <div class="detail-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.PLATFORM') }}</span>
              <span class="value">{{ t('PAY_ORDER.VALUES.PLATFORM') }}</span>
            </div>

            <div class="detail-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.TRADING_ACCOUNT_CURRENCY') }}</span>
              <span class="value highlight">{{ accountData.tradingAccountCurrency }}</span>
            </div>

            <!-- 支付方式选择 -->
            <div class="detail-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.PAYMENT_METHOD') }}</span>
              <div class="value">
                <el-select
                  v-model="formData.paymentMethod"
                  :placeholder="t('PAY_ORDER.VALUES.CHOOSE')"
                  class="payment-select"
                  @change="handlePaymentSelect"
                >
                  <el-option
                    v-for="option in filteredWalletOptions"
                    :key="option.value"
                    :label="option.sheetLabel"
                    :value="option.value"
                  />
                </el-select>
              </div>
            </div>

            <!-- 优惠券选择 -->
            <div class="detail-item">
              <span class="label">{{ t('PAY_ORDER.LABELS.COUPON') }}</span>
              <div class="value">
                <el-select
                  v-model="selectedCouponIds"
                  :placeholder="t('PAY_ORDER.VALUES.CHOOSE')"
                  class="coupon-select"
                  multiple
                  collapse-tags
                  collapse-tags-tooltip
                  popper-class="coupon-select-dropdown"
                  :max-collapse-tags="2"
                  @change="handleCouponChange"
                >
                  <el-option
                    v-for="option in couponOptions"
                    :key="option.value"
                    :label="option.label"
                    :value="option.value"
                    :disabled="option.disabled"
                  >
                    <div class="coupon-option-content">
                      <CouponCard
                        :coupon="option.coupon"
                        :is-active="selectedCouponIds.includes(option.value)"
                        :disabled="option.disabled"
                        class="mini-coupon-card"
                        @click.stop
                      />
                    </div>
                  </el-option>
                </el-select>
              </div>
            </div>
          </div>

          <!-- 支付金额 -->
          <div class="payment-amount">
            <div class="amount-label">To be paid</div>
            <div class="amount-value">${{ discountedPrice }}</div>
          </div>
        </div>

        <!-- 支付按钮 - 独立在卡片外 -->
        <el-button
          type="primary"
          size="large"
          class="pay-button"
          :loading="confirmPayLoading"
          :disabled="confirmPayLoading"
          @click="handlePay"
        >
          {{ t('PAY_ORDER.BUTTON.PAY') }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onActivated, reactive, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import CouponCard from '@/pc/components/common/CouponCard.vue'
import { BACK_ORIGIN_IFRAME_KEYS } from '@/constants/texts'
import { useCreateAccountStore } from '@/stores/create-account'
import { useCreateFreeTrialAccountStore } from '@/stores/create-free-trial-account'
import { usePayOrderStore } from '@/stores/pay-order'
import { useConfirmPayStore } from '@/stores/confirm-pay'
import { useMyCouponsStore } from '@/stores/get-my-coupons'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { ElMessage } from 'element-plus'
import { ROUTES } from '@/constants/routes'
import { COUPON_STATE, POPUP_EVENTS } from '@/constants/enums'
import { asyncWindowOpen } from '@/utils/window-utils'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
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
const selectedCoupons = ref([])
const selectedCouponIds = ref([])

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
          type: item.paymentMethods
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
    console.error('获取优惠券列表失败:', error)
  }
}

// 优惠券选项
const couponOptions = computed(() => {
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
  if (Number(discountedPrice.value) === 0) {
    // 如果支付金额为0,默认选择钱包支付方式
    formData.paymentMethod = 0
  } else if (isApp && packageName === 'com.prop.vebson') {
    formData.paymentMethod = 0 // Wallet
  } else if (filteredWalletOptions.value.length > 0) {
    formData.paymentMethod = filteredWalletOptions.value[0].value
  }

  // 根据来源判断重定向逻辑
  if (isFromMyBilling.value) {
    if (!payOrderStore.orderData) {
      router.replace({ name: ROUTES.PC.PROP_TRADER_BILLING })
      return
    }
  } else if (isFromReset.value) {
    if (!payOrderStore.orderData) {
      router.replace({ name: ROUTES.PC.ACCOUNTS_OVERVIEW })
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

  // 访问确认购买页埋点
  Promise.resolve(
    saveProBurialPointLogApi({
      pointType: BURIAL_POINT_TYPE.PV_CONFIRM_BUY_PAGE,
      type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_CONFIRM_BUY_PAGE]
    })
  )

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

// 根据来源获取账户数据
const accountData = computed(() => {
  if (isFromMyBilling.value || isFromReset.value) {
    return payOrderStore.orderData || {}
  }
  const store = isFreeTrialMode.value ? createFreeTrialAccountStore : createAccountStore
  return store.accountData || {}
})

const handlePaymentSelect = value => {
  formData.paymentMethod = value
}

const handleCouponChange = selectedIds => {
  // 获取选中的优惠券对象
  const newSelectedCoupons = []

  for (const id of selectedIds) {
    const option = couponOptions.value.find(opt => opt.value === id)
    if (option && !option.disabled) {
      // 检查是否有不可叠加的券
      if (option.coupon.overlayState === 0) {
        // 如果选择了不可叠加的券，只保留这一个
        newSelectedCoupons.length = 0
        newSelectedCoupons.push(option.coupon)
        selectedCouponIds.value = [id]
        break
      } else {
        // 检查是否已经有不可叠加的券被选中
        const hasNonOverlay = newSelectedCoupons.some(c => c.overlayState === 0)
        if (!hasNonOverlay) {
          newSelectedCoupons.push(option.coupon)
        }
      }
    }
  }

  selectedCoupons.value = newSelectedCoupons
  formData.couponsIds = newSelectedCoupons.map(c => c.id)
}

// 将 loading 改为更明确的名称
const confirmPayLoading = ref(false)

const handlePay = async () => {
  if (confirmPayLoading.value) return

  try {
    confirmPayLoading.value = true

    // 免费试用账户直接跳转到账户页面
    if (!isFromMyBilling.value && isFreeTrialMode.value) {
      router.push({ name: ROUTES.PC.ACCOUNTS_OVERVIEW })
      return
    }

    // 如果价格为0，强制使用钱包支付方式
    if (Number(discountedPrice.value) === 0) {
      formData.paymentMethod = 0
    }

    // 如果支付方式未选择，提示请选择支付方式
    if (formData.paymentMethod !== 0 && !formData.paymentMethod) {
      ElMessage.warning(t('PAY_ORDER.LABELS.PAYMENT_METHOD'))
      return
    }

    // 第三步：点击【Pay for the order】按钮埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.PAY_ORDER_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PAY_ORDER_BUTTON]
      })
    )

    // 准备参数
    const params = {
      id: accountData.value.id,
      paymentMethods: formData.paymentMethod,
      couponsIds: formData.couponsIds
    }

    // 调用确认支付接口
    const result = await confirmPayStore.confirmPay(params)

    // 根据支付方式和返回结果处理不同的跳转逻辑
    if (params.paymentMethods === 0) {
      // 钱包支付方式
      // 购买成功埋点
      Promise.resolve(
        saveProBurialPointLogApi({
          pointType: BURIAL_POINT_TYPE.PURCHASE_SUCCESS,
          type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PURCHASE_SUCCESS]
        })
      )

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
        router.push({ name: ROUTES.PC.ACCOUNTS_OVERVIEW })
      }
    } else if (result.payLink) {
      if (result.linkType === 0) {
        // 外部链接 - USDT或Easypaisa/Jazzcash
        router.push({
          name: ROUTES.PC.ORIGIN_IFRAME,
          query: {
            title: t('PAY_ORDER.TITLE'),
            key: BACK_ORIGIN_IFRAME_KEYS.PAY,
            link: result.payLink ? encodeURIComponent(result.payLink) : ''
          }
        })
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
      router.push({ name: ROUTES.PC.ACCOUNTS_OVERVIEW })
    } else {
      throw new Error('Payment link not found')
    }
  } catch (error) {
    ElMessage.error(error.message || 'Payment failed')
    // 如果是钱包支付方式且错误码为1003（余额不足），跳转到入金页面
    if (formData.paymentMethod === 0 && error.code === '1003') {
      router.push({ name: ROUTES.ADD_DEPOSIT_FUNDS })
    }
  } finally {
    confirmPayLoading.value = false
  }
}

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

const handleInstantPopupClosed = () => {
  // 弹窗关闭后的处理逻辑
  router.push({ name: ROUTES.PC.ACCOUNTS_OVERVIEW })
}

defineOptions({
  name: 'PropTraderPayOrder'
})
</script>

<style lang="scss" scoped>
.prop-trader-pay-order {
  min-height: 100vh;
  background: #f8f9fa;

  .pay-order-container {
    margin: 0 auto;
    padding: 32px 24px;
  }

  .page-header {
    margin-bottom: 32px;

    .page-title {
      margin: 0;
      color: #1a1a1a;
      font-size: 32px;
      font-weight: 600;
    }
  }

  .content-wrapper {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .order-card {
    width: 100%;
    background: #fff;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgb(0 0 0 / 8%);
    max-width: 700px;
  }

  .order-status {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 32px;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-bottom: 1px solid #e0e0e0;

    .status-icon {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 55px;
      height: 55px;
      background: $primary-color;
      color: #fff;
      border-radius: 8px;
      flex-shrink: 0;

      svg {
        width: 32px;
        height: 32px;
      }
    }

    .status-content {
      flex: 1;

      .status-title {
        margin: 0 0 8px;
        color: #1a1a1a;
        font-size: 24px;
        font-weight: 600;
      }

      .status-description {
        margin: 0;
        color: #666;
        font-size: 14px;
        line-height: 1.6;
      }
    }
  }

  .order-details {
    padding: 0;

    .detail-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 32px;
      border-bottom: 1px solid #f0f0f0;

      &:last-child {
        border-bottom: none;
      }

      &.interactive {
        cursor: pointer;
        transition: background-color 0.2s ease;

        &:hover {
          background-color: #f8f9fa;
        }
      }

      .label {
        color: #666;
        font-size: 14px;
        font-weight: 500;
      }

      .value {
        flex: 1;
        color: #333;
        font-size: 14px;
        font-weight: 500;
        text-align: right;

        &.highlight {
          color: $primary-color;
          font-weight: 600;
        }

        &.selected {
          color: $primary-color;
          font-weight: 500;
        }

        .payment-select {
          width: 100%;
          min-width: 200px;
          max-width: 300px;
        }

        .coupon-select {
          width: 100%;
          min-width: 350px;
          max-width: 450px;
        }
      }

      .value-with-arrow {
        display: flex;
        align-items: center;
        gap: 8px;

        .arrow-icon {
          width: 16px;
          height: 16px;
          color: #999;
        }
      }
    }
  }

  .payment-amount {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px 32px;
    background: $primary-color;
    color: #fff;

    .amount-label {
      font-size: 16px;
      font-weight: 500;
    }

    .amount-value {
      font-size: 24px;
      font-weight: 600;
    }
  }

  .pay-button {
    width: 100%;
    max-width: 350px;
    height: 56px;
    margin-top: 32px;
    font-size: 16px;
    font-weight: 600;
    border-radius: 8px;
  }

  // 优惠券下拉选项样式
  .coupon-option-content {
    width: 100%;
    margin: 8px 0;

    .mini-coupon-card {
      transform-origin: center;
      pointer-events: none;

      // 在1200px以下设置固定尺寸
      @media (width <= 1199px) {
        width: 100% !important;
        min-width: 280px !important;
        max-width: 350px !important;
        height: 110px !important;
        margin: 0 !important;
        transform: scale(0.95);
        box-shadow: 0 2px 8px rgb(0 0 0 / 15%) !important;
      }
    }
  }
}

// 响应式设计
@media (width <= 1024px) {
  .prop-trader-pay-order {
    .pay-order-container {
      padding: 24px 16px;
    }
  }
}

// 移动端适配
@media (width <= 768px) {
  .prop-trader-pay-order {
    .pay-order-container {
      padding: 16px;
    }

    .page-header {
      margin-bottom: 24px;

      .page-title {
        font-size: 24px;
      }
    }

    .order-status {
      flex-direction: column;
      text-align: center;
      gap: 12px;

      .status-content {
        .status-title {
          font-size: 20px;
        }
      }
    }

    .order-details .detail-item {
      padding: 16px 20px;
    }

    .payment-amount {
      padding: 20px;
    }

    .pay-button {
      width: calc(100% - 40px);
      margin: 20px;
    }
  }
}
</style>

<style lang="scss">
// 全局样式，用于优惠券下拉选择框的弹出层
.coupon-select-dropdown {
  min-width: 450px !important;
  max-width: 550px !important;

  .el-scrollbar__view {
    padding: 8px 0 !important;
  }

  .el-select-dropdown__item {
    height: auto !important;
    margin: 4px 8px !important;
    padding: 8px 12px !important;
    line-height: normal !important;
    border-radius: 8px !important;

    .coupon-option-content {
      width: 100%;
      overflow: visible;

      .mini-coupon-card {
        width: 100%;
        margin: 6px 0;
        transform: scale(0.92);
        transform-origin: center;
        pointer-events: none;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgb(0 0 0 / 10%);
        transition: all 0.3s ease;
      }
    }

    &.selected {
      background-color: rgb(242 100 67 / 8%) !important;
      border: 1px solid rgb(242 100 67 / 30%) !important;

      .mini-coupon-card {
        box-shadow: 0 4px 12px rgb(242 100 67 / 20%) !important;
      }
    }

    &:hover {
      background-color: rgb(242 100 67 / 5%) !important;

      .mini-coupon-card {
        transform: scale(0.94) !important;
        box-shadow: 0 4px 12px rgb(0 0 0 / 15%) !important;
      }
    }

    // 禁用状态样式
    &.is-disabled {
      opacity: 0.5 !important;
      cursor: not-allowed !important;

      .mini-coupon-card {
        filter: grayscale(50%) !important;
      }
    }
  }

  // 自定义滚动条样式
  .el-scrollbar__bar {
    &.is-vertical {
      right: 4px;
      width: 6px;

      .el-scrollbar__thumb {
        background-color: rgb(0 0 0 / 20%);
        border-radius: 3px;
      }
    }
  }
}
</style>
