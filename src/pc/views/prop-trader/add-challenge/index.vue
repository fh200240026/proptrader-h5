<template>
  <div class="pc-add-challenge">
    <div class="back-con" @click="handleBack">
      <el-icon style="margin-right: 3px"><Back /></el-icon>Back
    </div>
    <div class="add-challenge-container">
      <div class="container-card form-container">
        <div class="container-title">
          <div>Start V prop trade Challenge</div>
          <div class="container-desc">
            Configure your requirements and start Prop Trader Challenge
          </div>
        </div>
        <div class="container-content">
          <!-- Trading Account Currency -->
          <div class="form-section">
            <div class="form-label">
              {{ t('ADD_CHALLENGE.TRADING_ACCOUNT_CURRENCY') }}
              <el-tooltip
                :content="tm('ADD_CHALLENGE.TRADING_ACCOUNT_CURRENCY_INFO.message')"
                placement="right"
                effect="light"
                popper-class="custom-tooltip"
              >
                <el-icon class="info-icon"><WarningFilled /></el-icon>
              </el-tooltip>
            </div>
            <div class="currency-selector">
              <div class="currency-option selected">
                <img src="@/assets/images/flag-usd1@2x.png" class="flag-icon" alt="USD" />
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
                :disabled="isFromPayLaterPay"
                size="large"
                class="option-button"
                :class="{ 'disabled-option': isFromPayLaterPay }"
                @click="isFromPayLaterPay ? undefined : handleChallengeTypeChange(type.value)"
              >
                {{ type.label }}
              </el-button>
            </div>
          </div>

          <!-- Account Balance -->
          <div
            class="form-section"
            v-el-loading="{
              show: balanceAmountsLoading,
              height: '100%',
              background: 'rgba(0, 0, 0, 0)'
            }"
          >
            <div class="form-label">{{ t('ADD_CHALLENGE.ACCOUNT_BALANCE') }}</div>

            <div class="balance-container">
              <div v-for="amount in balanceAmounts" :key="amount" class="balance-item-wrapper">
                <!-- 促销标签 -->
                <!-- 
                    // {
                    //   'tag-green': [1, 2].includes(getBalanceOption(amount)?.receiveState),
                    //   'tag-red': [0, 3].includes(getBalanceOption(amount)?.receiveState)
                    // } -->
                <div :class="['promotion-tag']" v-if="getBalanceOption(amount)?.promotions">
                  <span>{{ getBalanceOption(amount).promotions }}</span>
                </div>
                <el-button
                  :type="formData.balance === amount ? 'primary' : 'default'"
                  size="large"
                  class="balance-button"
                  @click="handleBalanceChange(amount)"
                >
                  {{ formatAmount(amount) }} USD
                </el-button>
              </div>
            </div>

            <!-- 提示信息 -->
            <div class="tip-info" v-show="shouldShowPromotionNotice">
              <div class="notice-icon-container">
                <el-icon class="notice-icon" size="18"><InfoFilled /></el-icon>
              </div>
              <div class="notice-content">
                <template v-if="isFromPayLaterPay">
                  <div class="notice-text">
                    {{
                      t('PAY_LATER.COMPLETE_STEP_TIP', {
                        accountSize: `$${formData.balance?.toLocaleString()}`
                      })
                    }}
                  </div>
                </template>
                <template
                  v-else-if="getBalanceOption(formData.balance)?.promotions?.includes('First')"
                >
                  <div class="notice-text">
                    {{
                      t('ADD_CHALLENGE.PROMOTION_INFO', {
                        balance: formData.balance,
                        price: currentPrice,
                        balance2: formData.balance
                      })
                    }}
                  </div>
                </template>
                <template v-else-if="getBalanceOption(formData.balance)?.isBuyOneGetOneCoupon">
                  <div class="notice-text">{{ getBuyOneGetOneInfo(formData.balance) }}</div>
                </template>
                <template v-else></template>
              </div>
            </div>
          </div>

          <!-- Account Type -->
          <div class="form-section">
            <div class="form-label">{{ t('ADD_CHALLENGE.ACCOUNT_TYPE') }}</div>
            <div class="option-group">
              <el-button
                v-for="type in filteredAccountTypes"
                :key="type.value"
                :type="formData.accountType === type.value ? 'primary' : 'default'"
                :disabled="isFromPayLaterPay"
                size="large"
                class="option-button account-type-button"
                :class="{ 'disabled-option': isFromPayLaterPay }"
                @click="isFromPayLaterPay ? undefined : handleAccountTypeChange(type.value)"
              >
                <div style="height: 100%">
                  <div class="account-type-content">
                    <img
                      src="@/assets/images/logo/logo-v-gradient.png"
                      class="type-icon"
                      alt="Basic"
                    />
                    <span class="type-name">{{ type.label }}</span>
                  </div>
                  <!-- 账户特性说明 -->
                  <div class="account-features">
                    <div v-if="type.value === 'basic'" class="features-basic">
                      <div v-if="formData.challengeType !== 3" class="feature-item error-item">
                        <el-icon class="error-icon" color="#fff"><Close /></el-icon>
                        <span>{{ t('HOME.ACCOUNTSIZE.OVERNIGHT_WEEKEND') }}</span>
                      </div>
                      <div v-if="formData.challengeType !== 3" :class="['feature-item error-item']">
                        <el-icon class="error-icon" color="#fff"><Close /></el-icon>
                        <span>{{ t('HOME.ACCOUNTSIZE.DURING_NEWS_RELEASES') }}</span>
                      </div>
                      <div class="feature-item">
                        <el-icon class="success-icon" color="#fff"><Check /></el-icon>
                        <span>{{ t('HOME.ACCOUNTSIZE.LEVERAGE_1_100') }}</span>
                      </div>
                    </div>
                    <div v-else class="features-pro">
                      <div v-if="formData.challengeType !== 3" class="feature-item">
                        <el-icon class="success-icon" color="#fff"><Check /></el-icon>
                        <span>{{ t('HOME.ACCOUNTSIZE.OVERNIGHT_WEEKEND') }}</span>
                      </div>
                      <div v-if="formData.challengeType !== 3" :class="['feature-item']">
                        <el-icon class="success-icon" color="#fff"><Check /></el-icon>
                        <span>{{ t('HOME.ACCOUNTSIZE.DURING_NEWS_RELEASES') }}</span>
                      </div>
                      <div class="feature-item">
                        <el-icon class="success-icon" color="#fff"><Check /></el-icon>
                        <span>{{ t('HOME.ACCOUNTSIZE.LEVERAGE_1_30') }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </el-button>
            </div>
          </div>

          <!-- Payment Method -->
          <div
            class="form-section"
            v-el-loading="{
              show: paymentMethodsLoading,
              height: '100%',
              background: 'rgba(0, 0, 0, 0)'
            }"
          >
            <div class="form-label">{{ t('ADD_CHALLENGE.PAYMENT_METHOD') }}</div>
            <div class="payment-methods">
              <el-button
                v-for="option in filteredPaymentMethods"
                :key="`${option.value}-${option.wayCode || 'default'}`"
                :type="formData.paymentMethod === option.value ? 'primary' : 'default'"
                size="large"
                class="payment-button"
                @click="handlePaymentMethodChange(option)"
              >
                <div class="payment-method-content">
                  <!-- USDT -->
                  <img
                    v-if="option.value === 1"
                    class="payment-icon"
                    src="@/assets/images/payment-methods-usdt@2x.png"
                    alt="USDT"
                  />
                  <!-- Local Transfer -->
                  <img
                    v-else-if="option.value === 3"
                    class="payment-icon"
                    src="@/assets/images/payment-methods-local-transfer@2x.png"
                    alt="Local Transfer"
                  />
                  <!-- FPX -->
                  <img
                    v-else-if="option.value === 4"
                    class="fpx-icon"
                    src="@/assets/images/payment-methods-FPX_color@2x.png"
                    alt="FPX"
                  />
                  <!-- INR -->
                  <img
                    v-else-if="option.value === 5"
                    class="inr-icon"
                    src="@/assets/images/payment-methods-inr@2x.png"
                    alt="INR"
                  />
                  <!-- THB -->
                  <img
                    v-else-if="option.value === 6"
                    class="payment-icon"
                    src="@/assets/images/payment-methods-THB@2x.png"
                    alt="THB"
                  />
                  <!-- IDR -->
                  <img
                    v-else-if="option.value === 7"
                    class="idr-icon"
                    src="@/assets/images/payment-methods-idr.png"
                    alt="IDR"
                  />
                  <!-- NGN -->
                  <img
                    v-else-if="option.value === 8"
                    class="ngn-icon"
                    src="@/assets/images/payment-methods-NGN@2x.png"
                    alt="NGN"
                  />
                  <!-- KES -->
                  <img
                    v-else-if="option.value === 10"
                    class="kes-icon"
                    src="@/assets/images/payment-methods-kes.png"
                    alt="KES"
                  />
                  <!-- EGP -->
                  <img
                    v-else-if="option.value === 12"
                    class="egp-icon"
                    src="@/assets/images/payment-methods-egp.png"
                    alt="EGP"
                  />
                  <!-- PHP (Philippines) - 根据wayCode显示不同渠道 -->
                  <img
                    v-else-if="option.value === 16 && option.wayCode === 'Maya'"
                    class="maya-icon"
                    src="@/assets/images/payment-methods-Maya.png"
                    alt="Maya"
                  />
                  <img
                    v-else-if="option.value === 16 && option.wayCode === 'GrabPay'"
                    class="grabpay-icon"
                    src="@/assets/images/payment-methods-GrabPay.png"
                    alt="GrabPay"
                  />
                  <img
                    v-else-if="option.value === 16 && option.wayCode === 'GCash2'"
                    class="gcash2-icon"
                    src="@/assets/images/payment-methods-GCash2.png"
                    alt="GCash2"
                  />
                  <img
                    v-else-if="option.value === 16 && option.wayCode === 'QRPH'"
                    class="qrph-icon"
                    src="@/assets/images/payment-methods-QRPH.png"
                    alt="QRPH"
                  />
                  <!-- PHP (默认) -->
                  <img
                    v-else-if="option.value === 16"
                    class="php-icon"
                    src="@/assets/images/payment-methods-php.png"
                    alt="PHP"
                  />
                  <!-- MXN -->
                  <img
                    v-else-if="option.value === 17"
                    class="mxn-icon"
                    src="@/assets/images/payment-methods-mxn.png"
                    alt="MXN"
                  />
                  <!-- GHS (Ghana) - 根据wayCode显示不同渠道 -->
                  <img
                    v-else-if="option.value === 18 && option.wayCode === 'AIRTELTIGO'"
                    class="ghs-icon"
                    src="@/assets/images/payment-methods-airteltigo.png"
                    alt="AirtelTigo"
                  />
                  <img
                    v-else-if="option.value === 18 && option.wayCode === 'MTN'"
                    class="ghs-icon"
                    src="@/assets/images/payment-methods-mtn.png"
                    alt="MTN"
                  />
                  <img
                    v-else-if="option.value === 18 && option.wayCode === 'TELECEL'"
                    class="ghs-icon"
                    src="@/assets/images/payment-methods-telecel.png"
                    alt="Telecel"
                  />
                  <!-- BDT (Bangladesh) - 根据wayCode显示不同渠道 -->
                  <img
                    v-else-if="option.value === 15 && option.wayCode === 'BKASH'"
                    class="bdt-icon"
                    src="@/assets/images/payment-methods-bkash.png"
                    alt="bKash"
                  />
                  <img
                    v-else-if="option.value === 15 && option.wayCode === 'NAGAD'"
                    class="bdt-icon"
                    src="@/assets/images/payment-methods-nagad.png"
                    alt="Nagad"
                  />
                  <img
                    v-else-if="option.value === 19"
                    class="etb-icon"
                    src="@/assets/images/payment-methods-etb.png"
                    alt="ETB"
                  />
                  <!-- PayPal -->
                  <!-- <img
                  v-else-if="option.value === 11"
                  class="payment-icon"
                  src="@/assets/images/payment-methods-paypal-icon2.png"
                  alt="PayPal"
                /> -->
                  <!-- Wallet -->
                  <img
                    v-else-if="option.value === 0"
                    class="vebson-icon"
                    src="@/assets/images/logo/logo-v-gradient_dark.png"
                    alt="Wallet"
                  />

                  <!-- Easypaisa 特殊处理 -->
                  <div
                    v-if="option.value === 2 && option.wayCode === 'EASY'"
                    class="payment-info-easypaisa"
                  >
                    <div class="payment-info-easypaisa-content">
                      <img
                        class="easypaisa-icon"
                        src="@/assets/images/payment-methods-easypaisa@2x.png"
                        alt="Easypaisa"
                      />
                      <div class="payment-name">{{ option.label }}</div>
                    </div>
                    <div class="payment-limit">(Limit: {{ option.limits }} PKR)</div>
                  </div>

                  <!-- Jazzcash 特殊处理 -->
                  <div
                    v-else-if="option.value === 2 && option.wayCode === 'JAZZ'"
                    class="payment-info-jazzcash"
                  >
                    <div class="payment-info-jazzcash-content">
                      <img
                        class="jazzcash-icon"
                        src="@/assets/images/payment-methods-jazzcash@2x.png"
                        alt="Jazzcash"
                      />
                      <div class="payment-name">{{ option.label }}</div>
                    </div>
                    <div class="payment-limit">(Limit: {{ option.limits }} PKR)</div>
                  </div>

                  <!-- VISA 特殊处理 -->
                  <div v-else-if="option.value === 9" class="payment-info-visa">
                    <img
                      class="visa-icon"
                      src="@/assets/images/payment-methods-VISA@2x.png"
                      alt="VISA"
                    />
                  </div>

                  <!-- PayPal 特殊处理 -->
                  <div v-else-if="option.value === 11" class="payment-info-paypal">
                    <img
                      class="paypal-icon"
                      src="@/assets/images/payment-methods-paypal.png"
                      alt="PayPal"
                    />
                  </div>

                  <!-- 其他支付方式的信息显示 -->
                  <div v-else-if="![4, 19].includes(option.value)" class="payment-info">
                    <div class="payment-name">{{ option.label }}</div>
                    <div v-if="option.type === 0" class="payment-balance">
                      (Balance: {{ option.balance }} USD)
                    </div>
                    <div v-if="option.type === 2" class="payment-limit">
                      (Limit: {{ option.limits }} PKR)
                    </div>
                  </div>
                </div>
                <div
                  v-if="
                    formData.paymentMethod === option.value && formData.wayCode === option.wayCode
                  "
                  class="checked-con"
                >
                  <el-icon color="#fff" class="checked-icon"><Check /></el-icon>
                </div>
              </el-button>
            </div>
          </div>

          <!-- Platform -->
          <div class="form-section">
            <div class="form-label">{{ t('ADD_CHALLENGE.PLATFORM') }}</div>
            <div class="platform-selector">
              <div class="platform-option selected">
                <img
                  :src="shouldShowFortex ? fortexIcon : mt5Icon"
                  class="platform-icon"
                  :alt="shouldShowFortex ? 'Fortex' : 'MT5'"
                />
                <span>{{ shouldShowFortex ? 'Fortex' : 'MT5' }}</span>
              </div>
            </div>
          </div>

          <!-- Coupon -->
          <div class="form-section">
            <div class="form-label">{{ t('ADD_CHALLENGE.COUPON') }}</div>
            <div class="coupon-selector-wrapper">
              <div
                v-for="option in couponOptions"
                :key="option.value"
                :class="[
                  'coupon-item',
                  {
                    'is-selected': selectedCouponIds.includes(option.value),
                    'is-disabled': option.disabled
                  }
                ]"
                @click="handleSelectCoupon(option.value)"
              >
                <div v-if="selectedCouponIds.includes(option.value)" class="checked-con">
                  <el-icon color="#fff" class="checked-icon"><CircleCheckFilled /></el-icon>
                </div>
                <CouponCard
                  :coupon="option.coupon"
                  :disabled="option.disabled"
                  class="mini-coupon-card"
                  @click.stop
                />
              </div>
              <div v-if="!couponOptions.length" class="no-data">
                <img class="coupon-icon" src="@/assets/images/choose-coupon@2x.png" alt="Coupon" />
                <span>{{ t('ADD_CHALLENGE.NO_COUPONS_AVAILABLE') }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container-card pay-container">
        <div class="container-title">
          <div>summary</div>
          <div class="container-header">
            <img class="logo-item" src="@/assets/images/logo/logo-blue.png" alt="" />
            <div class="logo-info">
              <div class="logo-info-top">V prop trader {{ challengeTypeText }} challenge</div>
              <div class="logo-info-desc">${{ formData.balance }} account</div>
            </div>
          </div>
        </div>
        <div class="container-content">
          <div class="money-con">
            <div class="price-amounts">
              <span class="current-price">
                {{ displayPrice }}
                <span
                  v-if="
                    formData.paymentMethod !== 0 &&
                    formData.paymentMethod !== 9 &&
                    formData.paymentMethod !== 11
                  "
                  class="currency-text"
                >
                  {{ currentCurrency }}
                </span>
              </span>
              <span
                v-if="Number(discountedPrice) !== originalPrice && formData.challengeType !== 4"
                class="original-price"
              >
                {{ displayOriginalPrice }}
                <span
                  v-if="
                    formData.paymentMethod !== 0 &&
                    formData.paymentMethod !== 9 &&
                    formData.paymentMethod !== 11
                  "
                  class="currency-text"
                >
                  {{ currentCurrency }}
                </span>
              </span>
            </div>
            <div class="price-item">
              <div class="item-label">Trading Account Currency:</div>
              <div>USD</div>
            </div>
            <div class="price-item">
              <div class="item-label">Platform:</div>
              <div>{{ shouldShowFortex ? 'Fortex' : 'MT5' }}</div>
            </div>
            <div class="price-item">
              <div class="item-label">Account Type:</div>
              <div>{{ accountTypeText }}</div>
            </div>
            <!-- Terms and Conditions -->
            <div class="agree-section">
              <fieldset
                class="terms-fieldset"
                ref="termsSectionRef"
                :class="{ 'error-highlight': showTermsError }"
              >
                <legend class="terms-legend">
                  <el-checkbox v-model="agreeToTerms" class="terms-checkbox">
                    <span class="agreement-text">
                      {{ t('ADD_CHALLENGE.I_AGREE_WITH_ALL_TERMS') }}
                    </span>
                  </el-checkbox>
                </legend>

                <div class="terms-links">
                  <div class="terms-item">
                    <span>
                      {{ t('ADD_CHALLENGE.I_HAVE_READ_TERMS') }}
                      <a href="javascript:void(0)" @click="openTermsOfUse" class="terms-link">
                        {{ t('ADD_CHALLENGE.TERMS_OF_USE') }} </a
                      >.
                    </span>
                  </div>

                  <div class="terms-item">
                    <span>{{ t('ADD_CHALLENGE.ALL_INFO_CORRECT') }}.</span>
                  </div>

                  <div class="terms-item">
                    <span>
                      {{ t('ADD_CHALLENGE.I_HAVE_READ_TERMS_CONDITIONS') }}
                      <a
                        href="javascript:void(0)"
                        @click="openTermsAndConditions"
                        class="terms-link"
                      >
                        {{ t('ADD_CHALLENGE.TERMS_AND_CONDITIONS') }} </a
                      >.
                    </span>
                  </div>

                  <div class="terms-item">
                    <span>{{ t('ADD_CHALLENGE.CONFIRM_NOT_US_CITIZEN') }}.</span>
                  </div>
                </div>
              </fieldset>
            </div>

            <!-- 价格和确认按钮 -->
            <el-button
              size="large"
              class="confirm-button"
              type="primary"
              :loading="addChallengeLoading"
              :disabled="addChallengeLoading || confirmButtonDisabled"
              @click="handleConfirm"
            >
              {{ confirmButtonText }}
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <!-- KYC验证弹窗 -->
    <kyc-verification-dialog
      v-model:visible="showKycDialog"
      :kyc-status="kycStatus"
      @go-to-kyc="handleKycConfirm"
    />

    <!-- PDF预览弹窗 -->
    <PdfPreviewDialog
      v-model:visible="showPdfDialog"
      :pdf-url="currentPdfUrl"
      :title="currentPdfTitle"
      :confirm-text="t('ADD_CHALLENGE.I_UNDERSTAND')"
      @close="showPdfDialog = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick, reactive, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElDialog } from 'element-plus'
import { WarningFilled, Back, Check, Close, CircleCheckFilled } from '@element-plus/icons-vue'
import { ROUTES } from '@/constants/routes'
import { BACK_ORIGIN_IFRAME_KEYS } from '@/constants/texts'
import { useAccountPriceStore } from '@/stores/account-price'
import { useCreateRealAccountAndConfirmPayStore } from '@/stores/create-real-account-and-confirm-pay'
import { useActualAmountStore } from '@/stores/actual-amount'
import { useMyCouponsStore } from '@/stores/get-my-coupons'
import { getPaymentMethodsApi } from '@/server/api/get-payment-methods'
import { COUPON_STATE, POPUP_EVENTS, POPUP_CODE } from '@/constants/enums'
import { asyncWindowOpen } from '@/utils/window-utils'
import {
  triggerPopup,
  addPopupListener,
  removePopupListener,
  POPUP_CLOSED_EVENT
} from '@/utils/popup-event'
import { updatePopupApi } from '@/server/api/update-popup'
import { useConfirmPayStore } from '@/stores/confirm-pay'

import CouponCard from '@/pc/components/common/CouponCard.vue'
import KycVerificationDialog from '@/pc/components/common/KycVerificationDialog.vue'
import LoadingSlot from '@/pc/components/common/LoadingSlot.vue'
import PdfPreviewDialog from '@/pc/components/common/PdfPreviewDialog.vue'
import { trackType1 } from '@/server/api/save-event-tracking-log'

const router = useRouter()
const route = useRoute()
const { t, tm } = useI18n()

// Stores
const accountPriceStore = useAccountPriceStore()
const createRealAccountAndConfirmPayStore = useCreateRealAccountAndConfirmPayStore()
const actualAmountStore = useActualAmountStore()
const myCouponsStore = useMyCouponsStore()
const confirmPayStore = useConfirmPayStore()

// Loading states
const balanceAmountsLoading = ref(false)
const addChallengeLoading = ref(false)
const actualAmountLoading = ref(false)
const paymentMethodsLoading = ref(false)

// 添加一个标志位，用于防止watch触发多次
const isInitializing = ref(false)

// KYC相关状态
const showKycDialog = ref(false)
const kycStatus = ref(0)

// PDF预览弹窗状态
const showPdfDialog = ref(false)
const currentPdfUrl = ref('')
const currentPdfTitle = ref('')

// 条款定位与高亮
const termsSectionRef = ref(null)
const showTermsError = ref(false)
const agreeToTerms = ref(true)
const scrollToTermsAndHighlight = () => {
  nextTick(() => {
    const el = termsSectionRef.value
    if (!el) return
    try {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    } catch (e) {
      const rect = el.getBoundingClientRect()
      const top = rect.top + window.pageYOffset - 120
      window.scrollTo({ top, behavior: 'smooth' })
    }
    showTermsError.value = true
  })
}

// 勾选协议后，移除红框
watch(
  () => agreeToTerms.value,
  val => {
    if (val) showTermsError.value = false
  }
)

// Form data
const formData = reactive({
  currency: 'USD',
  challengeType: 0, // 将在 initializeFormData 中设置
  balance: '',
  accountType: 'basic',
  paymentMethod: 0,
  wayCode: '',
  couponsIds: [],
  platform: 'MT5',
  referralCode: ''
})

// Challenge types
const challengeTypes = computed(() => [
  { label: 'Instant', value: 3 },
  { label: '1 Step', value: 1 },
  { label: '2 Step', value: 0 },
  { label: 'Climber', value: 4 }
])
const challengeTypeText = computed(
  () => challengeTypes.value.find(item => item.value === formData.challengeType)?.label
)

// Account types
const accountTypes = computed(() => [
  {
    label: 'V Basic',
    value: 'basic',
    badge: ''
  },
  {
    label: 'V Pro',
    value: 'pro',
    badge: ''
  }
])

const accountTypeText = computed(
  () => accountTypes.value.find(item => item.value === formData.accountType)?.label
)

const filteredAccountTypes = computed(() => {
  if (formData.challengeType === 3) {
    return accountTypes.value.filter(type => type.value === 'pro')
  }

  if (formData.challengeType === 0 && formData.balance === 1000) {
    return accountTypes.value.filter(type => type.value === 'basic')
  }
  return accountTypes.value
})

// 挑战类型对应的PDF文件映射
const challengeTypePdfMap = {
  0: '/Vprop Trader 2-Step Account PTC (Updated 18082025).pdf',
  1: '/Vprop Trader 1-Step Account PTC (Updated 18082025).pdf',
  3: '/Vprop Trader Instant Account PTC (Updated 14082025).pdf',
  4: '/Vprop Trader Climber Account PTC (Updated 14082025).pdf'
}

// 显示不同PDF预览弹窗
const openTermsOfUse = () => {
  // 根据challengeType选择对应的PDF文件
  const pdfFileName =
    challengeTypePdfMap[formData.challengeType] ||
    '/VProp Trader Terms and Conditions (Updated 21072025).pdf'

  currentPdfUrl.value = pdfFileName
  currentPdfTitle.value = t('ADD_CHALLENGE.TERMS_OF_USE')
  showPdfDialog.value = true
}

const openTermsAndConditions = () => {
  currentPdfUrl.value = '/VProp Trader Terms and Conditions (Updated 21072025).pdf'
  currentPdfTitle.value = t('ADD_CHALLENGE.TERMS_AND_CONDITIONS')
  showPdfDialog.value = true
}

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
  // 当选择Climber时，使用firstStepPrice或secondStepPrice；否则使用price
  if (formData.challengeType === 4) {
    // 如果是从PayLaterPay进入，使用第二阶段价格
    if (isFromPayLaterPay.value) {
      return selectedPriceInfo.value?.secondStepPrice || 0
    }
    // 否则使用第一阶段价格
    return selectedPriceInfo.value?.firstStepPrice || 0
  }
  return selectedPriceInfo.value?.price || 0
})

// 确认按钮文案：原生价格为0时显示 Free Challenge
const confirmButtonText = computed(() => {
  // 如果选择的2Step的1K产品，根据接口的receiveState的值来判断
  if (formData.challengeType === 0 && formData.balance === 1000) {
    const receiveState = getBalanceOption(formData.balance)?.receiveState
    return (
      {
        0: 'Participated',
        1: 'Free Challenge',
        2: 'Contact account manager',
        3: 'Already Claimed on This Device'
      }[receiveState] || 'Free Challenge'
    )
  }
  return Number(currentPrice.value) === 0
    ? t('ADD_CHALLENGE.BUTTON.FREE_CHALLENGE')
    : t('ADD_CHALLENGE.BUTTON.CONFIRM')
})
// 确认按钮文案是否disabled
const confirmButtonDisabled = computed(() => {
  // 如果选择的2Step的1K产品，根据接口的receiveState的值来判断
  if (formData.challengeType === 0 && formData.balance === 1000) {
    const receiveState = getBalanceOption(formData.balance)?.receiveState
    return [0, 3].includes(receiveState)
  }
  return false
})

// Platform 图标资源
const mt5Icon = new URL('@/assets/images/platform-mt5@2x.png', import.meta.url).href
const fortexIcon = new URL('@/assets/images/home/trading-platform-5.png', import.meta.url).href

// 判断是否应该显示Fortex平台
const shouldShowFortex = computed(() => {
  // return (
  //   formData.challengeType === 0 && // 两步挑战
  //   formData.balance === 1000 && // 1000账户
  //   currentPrice.value === 0 // 价格为0
  // )

  // 暂时屏蔽上面逻辑，不返回显示Fortex平台
  return false
})

// 支付方式相关
const paymentMethods = ref([])

const fetchPaymentMethods = async accountPrice => {
  try {
    paymentMethodsLoading.value = true
    const params = accountPrice ? { accountPrice } : {}
    const response = await getPaymentMethodsApi(params)
    if (response?.data?.length) {
      paymentMethods.value = response.data.map(item => ({
        label: item.paymentMethodsName,
        // value: item.paymentMethods,
        value: item.paymentMethods,
        type: item.paymentMethods,
        balance: item.balance,
        limits: item.limits,
        wayCode: item.wayCode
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

// 检查并更新支付方式选择
const checkAndUpdatePaymentMethod = async () => {
  await nextTick() // 等待 filteredPaymentMethods 计算属性更新
  const availablePaymentMethods = filteredPaymentMethods.value
  const currentPaymentExists = availablePaymentMethods.some(
    method => method.value === formData.paymentMethod
  )

  // 如果当前选中的支付方式不存在，选择第一个可用的支付方式
  if (!currentPaymentExists && availablePaymentMethods.length > 0) {
    const selectedOption = availablePaymentMethods[0]
    formData.paymentMethod = selectedOption.value
    formData.wayCode = selectedOption.wayCode || ''
    // 清空之前的实际金额并重新获取
    actualAmountStore.resetState()
    await fetchActualAmount()
  }
}

// 优惠券相关
const selectedCoupons = ref([])
const selectedCouponIds = ref([])

const handleSelectCoupon = value => {
  // 单选卷需要去掉其他
  const option = couponOptions.value.find(opt => opt.value === value)
  if (option.disabled) {
    option.disabled = false
    selectedCouponIds.value = [value]
    handleCouponChange(selectedCouponIds.value)
    return
  }
  if (selectedCouponIds.value.includes(value)) {
    selectedCouponIds.value = selectedCouponIds.value.filter(id => id !== value)
  } else {
    selectedCouponIds.value.push(value)
  }
  handleCouponChange(selectedCouponIds.value)
}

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
  // 如果售价低于10，不允许使用优惠券
  if (currentPrice.value < 10) {
    return []
  }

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

  if (couponOptions.value.length === 0) {
    return t('ADD_CHALLENGE.NO_COUPONS_AVAILABLE')
  }

  return 'Choose coupon'
})

const handleKycConfirm = () => {
  showKycDialog.value = false
  kycStatus.value = 1 // 设置为完成 KYC 状态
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
  let selectedOption = null

  if (Number(discountedPrice.value) === 0) {
    // 如果支付金额为0,默认选择钱包支付方式
    selectedOption = filteredPaymentMethods.value.find(option => option.type === 0)
    formData.paymentMethod = selectedOption ? selectedOption.value : 0
  } else if (filteredPaymentMethods.value.length > 0) {
    selectedOption = filteredPaymentMethods.value[0]
    formData.paymentMethod = selectedOption.value
  }

  // 设置对应的wayCode
  formData.wayCode = selectedOption?.wayCode || ''

  await fetchActualAmount()
}

// 获取当前货币单位
const currentCurrency = computed(() => {
  return currencyMap[formData.paymentMethod] || '$'
})

// 判断是否显示实际金额
const shouldShowActualAmount = computed(() => {
  return needActualAmountPayments.includes(formData.paymentMethod) && actualAmountStore.actualAmount
})

// 获取显示价格
const displayPrice = computed(() => {
  if (shouldShowActualAmount.value) {
    return actualAmountStore.actualAmount
  }
  return formData.paymentMethod === 1 ? discountedPrice.value : `$${discountedPrice.value}`
})

// 获取原始价格显示
const displayOriginalPrice = computed(() => {
  if (shouldShowActualAmount.value) {
    return (
      (originalPrice.value * actualAmountStore.actualAmount) /
      Number(discountedPrice.value)
    ).toFixed(2)
  }
  return formData.paymentMethod === 1 ? originalPrice.value : `$${originalPrice.value}`
})

// 获取实际支付金额
const fetchActualAmount = async () => {
  if (!needActualAmountPayments.includes(formData.paymentMethod)) return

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
  7: 4, // IDR
  8: 6, // NGN
  10: 12, // KES
  12: 14, // EGP
  15: 15, // BDT
  16: 16, // PHP
  17: 17, // MXN
  18: 18, // GHS
  19: 19 // ETB
  // 9: VISA, 11: PayPal 都是美元，不需要货币转换
}

// 判断是否需要获取实际金额的支付方式
const needActualAmountPayments = [2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 16, 17, 18, 19]

// 货币符号映射
const currencyMap = {
  1: 'U',
  2: 'PKR',
  3: 'PKR',
  4: 'MYR',
  5: 'INR',
  6: 'THB',
  7: 'IDR',
  8: 'NGN',
  9: 'VISA',
  10: 'KES',
  11: '',
  12: 'E£',
  15: 'BDT',
  16: 'PHP',
  17: 'MXN',
  18: 'GHS',
  19: 'ETB'
}

// Form validation
const isFormValid = computed(() => {
  return formData.challengeType !== '' && formData.balance && formData.accountType
})

// Get balance option
const getBalanceOption = amount => {
  return accountPriceStore.accountPriceData?.options?.find(opt => opt.value === amount)
}

// 判断是否来自PayLaterPay
const isFromPayLaterPay = computed(() => {
  return route.query.popupCode === POPUP_CODE.PAY_LATER_ACCOUNT_PAY
})

// 判断是否显示促销提示 - 参照移动版tooltip逻辑
const shouldShowPromotionNotice = computed(() => {
  return (
    (isFromPayLaterPay.value ||
      getBalanceOption(formData.balance)?.isBuyOneGetOneCoupon ||
      getBalanceOption(formData.balance)?.promotions?.includes('First')) &&
    formData.balance
  )
})

// Buy One Get One 信息
const getBuyOneGetOneInfo = amount => {
  const giftAmountMap = new Map([
    [10000, 1000],
    [25000, 2000],
    [50000, 5000],
    [100000, 10000],
    [200000, 10000]
  ])

  const giftAmount = giftAmountMap.get(amount)
  return `Buy a $${amount?.toLocaleString()} account and get an additional $${giftAmount?.toLocaleString()} account for free!`
}

// 格式化金额，使用空格分隔
const formatAmount = amount => {
  if (!amount) return ''
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

// Event handlers
const handleBack = () => {
  router.back()
}

const handleChallengeTypeChange = value => {
  // 添加挑战类型选择埋点 - 与formData.challengeType保持一致
  trackType1._trackType(value.toString())

  formData.challengeType = value
  // 设置对应的账户类型
  setAccountType()
}

const handleBalanceChange = async value => {
  // 添加账户余额选择埋点 - 与formData.balance保持一致
  trackType1._trackBalance(value.toString())

  formData.balance = value
  // 清空已选择的优惠券
  selectedCoupons.value = []
  selectedCouponIds.value = []
  formData.couponsIds = []

  // 余额变化时重新获取支付方式，因为价格发生了变化
  const currentPrice = selectedPriceInfo.value?.price || 0
  await fetchPaymentMethods(currentPrice)

  // 检查并更新支付方式选择
  await checkAndUpdatePaymentMethod()
}

const handleAccountTypeChange = value => {
  // 添加账户类型选择埋点 - 与formData.accountType保持一致
  trackType1._trackAccountType(value)

  formData.accountType = value
}

const handlePaymentMethodChange = async option => {
  // 添加支付方式选择埋点 - 与formData.paymentMethod保持一致
  trackType1._trackPaymentMethod(option.value.toString())

  formData.paymentMethod = Number(option.value)
  formData.wayCode = option.wayCode || null

  // 清空之前的实际金额
  actualAmountStore.resetState()
  // 获取新的实际金额
  await fetchActualAmount()
}

const handleConfirm = async () => {
  if (addChallengeLoading.value) return

  try {
    // 参数验证
    if (!agreeToTerms.value) {
      // 未勾选条款：滚动并高亮红框
      scrollToTermsAndHighlight()
      return
    }

    // 添加免费挑战或确认支付埋点
    if (Number(currentPrice.value) === 0) {
      trackType1._trackFree()
    } else {
      trackType1._trackConfirmPayment()
    }

    // 如果选择的2Step的1K产品，receiveState=2则跳转到字段contactLink返回的链接
    const receiveState = getBalanceOption(formData.balance)?.receiveState
    const contactLink = getBalanceOption(formData.balance)?.contactLink
    if (formData.challengeType === 0 && formData.balance === 1000 && receiveState === 2) {
      contactLink && window.open(contactLink, '_blank')
      return
    }

    addChallengeLoading.value = true

    if (!formData.balance) {
      ElMessage.warning(t('ADD_CHALLENGE.VALIDATION.SELECT_BALANCE'))
      return
    }

    // 如果支付金额为0，强制使用钱包支付方式
    if (Number(discountedPrice.value) === 0) {
      const walletOption = filteredPaymentMethods.value.find(option => option.type === 0)
      formData.paymentMethod = walletOption ? walletOption.value : 0
      formData.wayCode = walletOption ? walletOption.wayCode || '' : ''
    }

    // 如果支付方式未选择，提示请选择支付方式
    if (formData.paymentMethod !== 0 && !formData.paymentMethod) {
      ElMessage.warning(t('ADD_CHALLENGE.VALIDATION.SELECT_PAYMENT_METHOD'))
      return
    }

    let result

    // 判断是否是从PayLaterPay页面进入
    if (isFromPayLaterPay.value) {
      // 使用 confirmPay 接口
      const confirmPayParams = {
        id: route.query.ftmoChallengeOrderId, // 从路由获取 ftmoChallengeOrderId 参数
        paymentMethods: formData.paymentMethod,
        couponsIds: formData.couponsIds,
        wayCode: formData.wayCode
      }

      result = await confirmPayStore.confirmPay(confirmPayParams)
    } else {
      // 准备创建账户和支付的统一参数
      const params = {
        balance: formData.balance,
        leverage: formData.accountType === 'basic' ? 100 : 30,
        paymentMethods: formData.paymentMethod,
        couponsIds: formData.couponsIds,
        popupCode: route.query.popupCode,
        challengeType: formData.challengeType,
        wayCode: formData.wayCode
      }

      // 如果有推荐码才添加到参数中
      if (formData.referralCode) {
        params.referralCode = formData.referralCode
      }

      // 调用统一接口
      try {
        result = await createRealAccountAndConfirmPayStore.createRealAccountAndConfirmPay(params)
      } catch (error) {
        // 处理错误码 1008，显示 KYC 验证弹窗
        if (error.code === '1008') {
          kycStatus.value = 0 // 设置为未完成 KYC 状态
          showKycDialog.value = true
          return
        }
        // 处理错误码 9999，显示接口报错信息提示
        if (error.code === '9999') {
          ElMessage.error(error.msg || error.message)
          return
        }
        throw error
      }
    }

    if (formData.paymentMethod === 0) {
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
      // 其他支付方式处理
      if (result.linkType === 0) {
        // 泰铢支付方式需要在新窗口打开 或者 FPX 、VISA 、PKR 、INR 、PayPal、EGP、PHP、MXN、GHS、BDT 支付方式需要在新窗口打开
        if (
          formData.paymentMethod === 6 ||
          formData.paymentMethod === 4 ||
          formData.paymentMethod === 9 ||
          formData.paymentMethod === 2 ||
          formData.paymentMethod === 5 ||
          formData.paymentMethod === 11 ||
          formData.paymentMethod === 12 ||
          formData.paymentMethod === 15 ||
          formData.paymentMethod === 16 ||
          formData.paymentMethod === 17 ||
          formData.paymentMethod === 18 ||
          formData.paymentMethod === 19
        ) {
          // await asyncWindowOpen(result.payLink)
          window.open(result.payLink, '_blank')
          return
        }
        // 外部链接 - USDT或其他第三方支付
        router.push({
          name: ROUTES.PC.ORIGIN_IFRAME,
          query: {
            title: t('ORIGIN_IFRAME.PAY'),
            key: BACK_ORIGIN_IFRAME_KEYS.PAY,
            link: result.payLink ? encodeURIComponent(result.payLink) : ''
          }
        })
        return
      } else if (result.linkType === 1) {
        // 内部链接 - Local Transfer
        if (formData.paymentMethod === 3) {
          router.push({
            name: ROUTES.PC.PROP_TRADER_BILLING,
            query: { id: result.login, amount: discountedPrice.value }
          })
        } else {
          router.push({
            name: ROUTES.PC.PROP_TRADER_BILLING,
            query: { amount: discountedPrice.value }
          })
        }
        return
      } else {
        router.push({ name: ROUTES.PC.ACCOUNTS_OVERVIEW })
      }
    } else {
      throw new Error('Payment link not found')
    }
  } catch (error) {
    ElMessage.error(error.message || t('ERRORS.ACCOUNT.CREATE_FAILED'))
    // 如果是钱包支付方式且错误码为1003（余额不足），跳转到入金页面
    if (formData.paymentMethod === 0 && error.code === '1003') {
      ElMessage.warning(t('ERRORS.ACCOUNT.INSUFFICIENT_BALANCE'))
      // 可以在这里添加跳转到充值页面的逻辑
      // router.push({ name: ROUTES.ADD_DEPOSIT_FUNDS })
    }
  } finally {
    addChallengeLoading.value = false
  }
}

// 添加路由参数处理函数 - 参考移动端实现
const setChallengeType = () => {
  if (route.query.popupCode === POPUP_CODE.PAY_LATER_ACCOUNT_PAY) {
    // 当来自PayLaterPay时，固定为climber挑战
    return 4
  }
  // 检查路由参数是否特别指定了instant类型
  if (route.query.challengeType === '3') {
    return 3
  }
  // 优先使用路由参数中的 challengeType
  return Number(route.query.challengeType) || 0
}

// 设置账户类型
const setAccountType = () => {
  // 当来自PayLaterPay时，根据accountPriceData设置账户类型
  if (route.query.popupCode === POPUP_CODE.PAY_LATER_ACCOUNT_PAY) {
    formData.accountType =
      accountPriceStore.accountPriceData?.options?.[0]?.accountType === 0 ? 'basic' : 'pro'
    return
  }

  // 如果是instant挑战，固定为pro账户类型
  if (formData.challengeType === 3) {
    formData.accountType = 'pro'
    return
  }

  if (formData.challengeType === 0 && formData.balance === 1000) {
    formData.accountType = 'basic'
    return
  }

  // 如果路由参数中有 accountType，则使用该值
  if (route.query.accountType && ['basic', 'pro'].includes(route.query.accountType)) {
    formData.accountType = route.query.accountType
  }
}

// 设置默认余额
const setDefaultBalance = () => {
  const availableAmounts = balanceAmounts.value || []
  const balanceFromQuery = Number(route.query.balance || 2000)

  // 如果 URL 中有余额参数且在可选范围内，则使用该余额
  if (balanceFromQuery && availableAmounts.includes(balanceFromQuery)) {
    formData.balance = balanceFromQuery
  } else {
    // 否则选择第一个可用选项
    if (availableAmounts.length > 0) {
      formData.balance = availableAmounts[0]
    }
  }
}

// 初始化表单数据
const initializeFormData = () => {
  formData.challengeType = setChallengeType()
  setAccountType()
}

// 设置选中的优惠券
const setSelectedCoupon = async couponId => {
  if (!couponId) return

  // 在优惠券列表中查找匹配的优惠券
  const matchedCoupon = myCouponsStore.myCoupons?.data?.find(coupon => coupon.id === couponId)
  if (matchedCoupon) {
    // 如果找到匹配的优惠券，设置对应的挑战类型
    if (matchedCoupon.challengeType !== undefined) {
      // 根据优惠券的challengeType设置正确的挑战类型
      if (matchedCoupon.challengeType === 2) {
        formData.challengeType = 0
      } else {
        formData.challengeType = matchedCoupon.challengeType
      }
    }

    // 根据设置的挑战类型获取价格数据
    const ftmoChallengeOrderId = route.query.ftmoChallengeOrderId
    await accountPriceStore.refreshAccountPriceData({
      challengeType: formData.challengeType,
      ftmoChallengeOrderId: ftmoChallengeOrderId
    })

    // 根据挑战类型设置合适的账户类型
    setAccountType()

    // 如果优惠券有适用产品，自动选择账户规格最小的那个价格
    if (matchedCoupon.applicableProduct) {
      // 从applicableProduct字段中解析出所有适用的账户规格并转为数字
      const applicableBalances = matchedCoupon.applicableProduct
        .split(',')
        .map(size => Number(size))

      // 找出其中最小的账户规格
      const minApplicableBalance = Math.min(...applicableBalances)

      // 检查最小账户规格是否在可选的余额列表中
      if (minApplicableBalance && balanceAmounts.value.includes(minApplicableBalance)) {
        formData.balance = minApplicableBalance
      }
    } else if (matchedCoupon.accountSize) {
      // 如果有accountSize字段，使用该值
      if (balanceAmounts.value.includes(matchedCoupon.accountSize)) {
        formData.balance = matchedCoupon.accountSize
      }
    }

    // 检查售价是否低于10，如果是则不使用优惠券
    if (currentPrice.value < 10) {
      return
    }

    // 自动选中这个优惠券
    const couponOption = couponOptions.value.find(option => option.value === couponId)
    if (couponOption) {
      selectedCoupons.value = [couponOption.coupon]
      selectedCouponIds.value = [couponId]
      formData.couponsIds = [couponId]
    }
  }
}

// Initialize data
const initializeData = async () => {
  try {
    isInitializing.value = true
    balanceAmountsLoading.value = true

    // 检查路由参数中是否有优惠券ID
    const couponId = route.query.couponId

    if (couponId) {
      // 如果有优惠券ID，先将challengeType设置为undefined以获取所有优惠券
      const originalChallengeType = formData.challengeType
      formData.challengeType = undefined

      // 获取所有优惠券列表
      await fetchValidCoupons()

      // 恢复原始challengeType
      formData.challengeType = originalChallengeType

      // 查找匹配的优惠券
      const matchedCoupon = myCouponsStore.myCoupons?.data?.find(coupon => coupon.id === couponId)

      if (matchedCoupon) {
        // 设置优惠券（这会自动设置正确的挑战类型和获取价格数据）
        await setSelectedCoupon(couponId)

        // 重新设置默认余额（因为可能已经通过优惠券设置了）
        if (!formData.balance) {
          setDefaultBalance()
        }

        // 获取当前选中账户的价格
        const currentPrice = selectedPriceInfo.value?.price || 0

        // 获取支付方式
        await fetchPaymentMethods(currentPrice)
      } else {
        // 如果没有找到匹配的优惠券，按照正常流程初始化
        await normalInitialization()
      }
    } else {
      // 如果没有优惠券ID，按照正常流程初始化
      await normalInitialization()
    }

    // 初始化支付方式
    await initializePaymentMethod()
  } catch (error) {
    ElMessage.error('Failed to load account data')
  } finally {
    balanceAmountsLoading.value = false
    isInitializing.value = false
  }
}

// 正常初始化流程
const normalInitialization = async () => {
  // 首先初始化表单数据（从路由参数设置）
  initializeFormData()

  // 先获取账户价格数据
  const ftmoChallengeOrderId = route.query.ftmoChallengeOrderId
  await accountPriceStore.refreshAccountPriceData({
    challengeType: formData.challengeType,
    ftmoChallengeOrderId: ftmoChallengeOrderId
  })

  // Set default balance based on route params
  setDefaultBalance()

  // 获取当前选中账户的价格
  const currentPrice = selectedPriceInfo.value?.price || 0

  // 然后并行获取支付方式和优惠券，支付方式需要传入价格参数
  await Promise.all([fetchPaymentMethods(currentPrice), fetchValidCoupons()])
}

// Watch challenge type changes
watch(
  () => formData.challengeType,
  async newType => {
    // 如果正在初始化，不触发监听器
    if (isInitializing.value) return

    try {
      balanceAmountsLoading.value = true
      // 清空已选择的优惠券
      selectedCoupons.value = []
      selectedCouponIds.value = []
      formData.couponsIds = []

      // 重新获取价格数据和优惠券
      const ftmoChallengeOrderId = route.query.ftmoChallengeOrderId
      await Promise.all([
        accountPriceStore.refreshAccountPriceData({
          challengeType: newType,
          ftmoChallengeOrderId: ftmoChallengeOrderId
        }),
        fetchValidCoupons()
      ])

      // Reset balance selection based on route params
      setDefaultBalance()

      // 挑战类型变化后重新获取支付方式，因为价格可能发生了变化
      const currentPrice = selectedPriceInfo.value?.price || 0
      await fetchPaymentMethods(currentPrice)

      // 检查并更新支付方式选择
      await checkAndUpdatePaymentMethod()
    } catch (error) {
      ElMessage.error('Failed to load account data')
    } finally {
      balanceAmountsLoading.value = false
    }
  }
)

watch([() => formData.challengeType, () => formData.balance], () => {
  if (formData.challengeType === 0 && formData.balance === 1000) {
    formData.accountType = 'basic'
    return
  }
})

// 监听路由参数变化
watch(
  () => route.query,
  () => {
    initializeFormData()
    setDefaultBalance()
  },
  { deep: true }
)

// 监听discountedPrice变化
watch(discountedPrice, async () => {
  await fetchActualAmount()
})

onMounted(async () => {
  // 添加货币选择埋点 (默认USD)
  trackType1._trackCurrency('USD')

  await initializeData()
})

defineOptions({
  name: 'PCAddChallenge'
})
</script>

<style lang="scss" scoped>
.pc-add-challenge {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 24px;
  font-family: Poppins;

  * {
    font-family: Poppins;
  }

  .back-con {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 400;
    font-style: regular;
    line-height: 100%;
    letter-spacing: 0%;
    text-transform: capitalize;
    margin-bottom: 20px;
    cursor: pointer;

    &:hover {
      opacity: 0.8;
    }
  }

  .add-challenge-container {
    display: flex;
    flex: 1;
    gap: 16px;
    overflow: hidden;

    .container-card {
      max-height: 100%;
      overflow: hidden auto;
      padding: 24px 20px;
      background: #1f242e;
      font-size: 0.52vw;

      .container-title {
        font-size: 2.4em;
        font-weight: 600;
        font-style: semibold;
        letter-spacing: 0%;
        text-transform: capitalize;
        line-height: 1.5;
        padding-bottom: 0.67em;
        border-bottom: 1px solid rgba(#fff, 0.1);
        margin-bottom: 1em;

        .container-desc {
          color: #97a3ba;
          font-size: 0.583em;
          font-weight: 400;
          font-style: regular;
          letter-spacing: 0%;
          text-transform: capitalize;
        }
      }
    }

    .form-container {
      flex: 1;
    }

    .pay-container {
      width: 34%;
      height: max-content;
      padding: 24em;
      padding: 2.4em 2em;
      font-size: 0.52vw;
      max-width: 55.6em;
      min-width: 40em;

      @media screen and (width >= 1920px) {
        font-size: 10px;
      }

      .container-title {
        font-size: 2.4em;
        padding-bottom: 0.67em;
        margin-bottom: 1em;
      }

      .container-header {
        display: flex;
        align-items: center;
        padding-top: 1.6em;

        .logo-item {
          height: 1.85em;
        }

        .logo-info {
          padding-left: 0.417em;
          line-height: 1.5;

          .logo-info-top {
            font-size: 0.67em;
            font-weight: 600;
            font-style: semibold;
            letter-spacing: 0%;
            text-transform: capitalize;
          }

          .logo-info-desc {
            color: #97a3ba;
            font-size: 0.583em;
            font-weight: 400;
            font-style: regular;
            letter-spacing: 0%;
            text-transform: capitalize;
          }
        }
      }

      .container-content {
        padding-top: 2em;

        .price-amounts {
          display: flex;
          justify-content: center;
          align-items: baseline;
          gap: 0.5em;
          line-height: 1.5;
          margin-bottom: 0.67em;
        }

        .current-price {
          color: #fff;
          font-size: 5em;
          font-weight: 700;

          .currency-text {
            font-size: 0.48em;
          }
        }

        .step-label {
          color: #fff;
          font-size: 1.6em;
          font-weight: 500;

          // opacity: 0.8;
        }

        .original-price {
          color: #fff;
          font-size: 2em;
          text-decoration: line-through;

          .currency-text {
            font-size: 0.9em;
          }
        }

        .price-item {
          display: flex;
          justify-content: space-between;
          font-size: 1.8em;
          font-weight: 600;
          text-align: right;
          font-style: semibold;
          letter-spacing: 0%;
          line-height: 1.5;
          margin-bottom: 0.56em;

          &:last-child {
            margin-bottom: 0;
          }

          .item-label {
            color: #97a3ba;
            font-size: 0.89em;
            font-weight: 400;
          }
        }

        .agree-section {
          padding-top: 4.4em;
          border-top: 1px solid rgba(#fff, 0.1);
          margin-top: 2.4em;
          margin-bottom: 4.4em;
        }

        .confirm-button {
          width: 100%;
          height: 2.875em;
          border-radius: 8px;
          font-size: 1.6em;
          background-color: $primary-color-pc;
        }
      }
    }
  }

  .form-section {
    margin-bottom: 32px;

    &:last-child {
      margin-bottom: 0;
    }

    .form-label {
      display: flex;
      align-items: center;
      font-size: 16px;
      font-weight: 600;
      font-style: semibold;
      line-height: 100%;
      letter-spacing: 0%;
      text-transform: capitalize;
      margin-bottom: 8px;

      .info-icon {
        color: #fff;
        cursor: pointer;
        margin-left: 8px;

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
      width: calc(25% - 9px);
      height: 46px;
      padding: 12px 20px;
      background: $bg-dark-17;
      color: #fff;
      font-size: 16px;
      font-weight: 600;
      gap: 2.25px;
      min-width: 156px;
      border-radius: 6px;

      .flag-icon {
        width: 26px;
        height: 20px;
      }

      &.selected {
        background: $primary-color-pc;
      }
    }
  }

  .option-group {
    display: flex;
    gap: 19px;
    flex-wrap: wrap;

    :deep(.account-type-button) {
      > span {
        display: block;
        width: 100%;
      }
    }

    .option-button {
      margin-left: 0;

      &.account-type-button {
        align-items: flex-start;
        height: unset;
        padding: 10px 16px;

        .account-type-content {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 4px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(#fff, 0.1);

          .type-icon {
            width: 18px;
            height: 15px;
            object-fit: contain;
          }

          .type-name {
            font-weight: 600;
          }
        }

        .account-features {
          padding-top: 10px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          align-items: center;

          .feature-item {
            display: flex;
            align-items: center;
            font-size: 10px;
            font-weight: 400;
            font-style: regular;
            line-height: 1.5;
            letter-spacing: 0%;
            text-transform: capitalize;

            .success-icon {
              font-size: 14px;
            }

            .error-icon {
              font-size: 14px;
            }

            &.disabled-item {
              opacity: 0.5;
            }

            &.error-item {
              opacity: 0.7;
            }
          }
        }
      }
    }
  }

  .balance-container {
    display: flex;
    flex-wrap: wrap;
    gap: 19px;
    margin-top: 16px;
    justify-content: flex-start;

    .balance-item-wrapper {
      position: relative;
      width: calc(25% - 17px);
      height: fit-content;
      min-width: 156px;

      .promotion-tag {
        position: absolute;
        top: -10.5px;
        left: 0;
        z-index: 10;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 68.5px;
        height: 29.5px;
        color: #fff;
        font-size: 10px;
        font-weight: 700;
        padding-bottom: 10px;
        box-sizing: border-box;
        background-image: url('@/assets/images/account/subtract-blue.png');
        background-size: cover;
        background-repeat: no-repeat;
        background-position: center;
        white-space: nowrap;
        pointer-events: none;
        font-style: italic;
        letter-spacing: 0%;
        text-transform: capitalize;

        &.tag-green {
          background-image: url('@/assets/images/account/subtract-yellow.png');

          span {
            // 文字颜色渐变
            background: linear-gradient(90deg, #350904 0%, #9b1a0c 33.29%, #350904 100%);
            background-clip: text;
            -webkit-text-fill-color: transparent;
          }
        }

        &.tag-red {
          background-image: url('@/assets/images/account/subtract-red.png');
        }

        &.tag-yellow-1 {
          background-image: url('@/assets/images/account/subtract-yellow1.png');

          span {
            // 文字颜色渐变
            background: linear-gradient(90deg, #fdfce5 0%, #fff 100%);
            background-clip: text;
            -webkit-text-fill-color: transparent;
          }
        }

        &.tag-red-1 {
          background-image: url('@/assets/images/account/subtract-red1.png');

          span {
            // 文字颜色渐变
            background: linear-gradient(180deg, #c40058 0%, #ff6759 100%);
            background-clip: text;
            -webkit-text-fill-color: transparent;
          }
        }
      }
    }
  }

  .tip-info {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    background: #fff3e0;
    border: 1px solid #ffcc80;
    border-radius: 6px;
    color: $primary-color-pc;
    font-size: 14px;
    margin-top: 16px;

    .notice-icon-container {
      margin: 5px 8px 0 0;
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
}

// Custom button styling to match our brand colors
:deep(.option-button) {
  width: calc(25% - 17px);
  min-width: 156px;
  height: 46px;
  border-radius: 8px;
  font-weight: 600;
  background-color: $bg-dark-17;

  &.el-button--primary {
    color: #fff;
    background-color: $primary-color-pc;
    border-color: $primary-color-pc;

    // &:hover,
    // &:focus {
    //   background-color: $primary-color-pc-2;
    //   border-color: $primary-color-pc-2;
    // }
  }

  &.el-button--default {
    color: #fff;
    background-color: $bg-dark-13;
    border: none;

    &:hover,
    &:focus {
      background-color: $bg-dark-14;
      border: none;
      color: #fff;
    }
  }
}

:deep(.balance-button) {
  width: 100%;
  height: 46px;
  font-weight: 600;
  border-radius: 8px;

  &.el-button--primary {
    color: #fff;
    background-color: $primary-color-pc;
    border-color: $primary-color-pc;
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgb(59 118 236 / 30%);

    // &:hover,
    // &:focus {
    //   background-color: $primary-color-pc-2;
    //   border-color: $primary-color-pc-2;
    // }
  }

  &.el-button--default {
    background-color: $bg-dark-17;
    border-color: transparent;
    color: #fff;

    &:hover,
    &:focus {
      background-color: $bg-dark-17;
      border-color: transparent;
      color: #fff;
    }
  }
}

.payment-methods {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 19px;
  min-height: 46px;

  .payment-button {
    width: calc(25% - 17px);
    min-width: 156px;
    height: 46px;
    border-radius: 8px;
    border-width: 2px;
    background-color: #fff;
    border-color: transparent;
    color: #000;
    margin-left: 0;

    &:hover,
    &:focus {
      border-color: $primary-color-pc;
    }

    &.el-button--primary {
      position: relative;
      color: #97a3ba;
      border-color: $primary-color-pc;
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgb(59 118 236 / 30%);
      overflow: hidden;

      .checked-con {
        position: absolute;
        top: 0;
        right: 0;
        z-index: 1;
        width: 37px;
        height: 37px;
        color: #fff;
        background-color: $primary-color-pc;
        transform: translate(50%, -50%) rotate(45deg);

        .checked-icon {
          position: absolute;
          bottom: 0;
          left: 50%;
          font-size: 10px;
          transform: translate(-50%, -3px) rotate(-45deg);
        }
      }

      // &:hover,
      // &:focus {
      //   background-color: $primary-color-pc-2;
      //   border-color: $primary-color-pc-2;
      // }

      .payment-method-content {
        .payment-name {
          color: #000 !important;
        }

        .payment-balance {
          color: #97a3ba !important;
        }
      }
    }

    .payment-method-content {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      gap: 4px;

      .payment-icon {
        width: 26px;
        height: 26px;
        border-radius: 50%;
      }

      .fpx-icon {
        width: 58px;
        height: 58px;
      }

      .inr-icon {
        width: 30px;
        height: 30px;
        border-radius: 50%;
      }

      .idr-icon {
        width: 26px;
        height: 26px;
        border-radius: 50%;
      }

      .ngn-icon {
        width: 26px;
        height: 26px;
        border-radius: 50%;
      }

      .kes-icon {
        width: 26px;
        height: 26px;
        border-radius: 50%;
      }

      .egp-icon {
        width: 26px;
        height: 26px;
        border-radius: 50%;
      }

      .php-icon {
        width: 26px;
        height: 26px;
        border-radius: 50%;
      }

      .maya-icon {
        width: 32px;
        height: 32px;
        object-fit: contain;
      }

      .grabpay-icon {
        width: 32px;
        height: 32px;
        object-fit: contain;
      }

      .gcash2-icon {
        width: 26px;
        height: 26px;
        object-fit: contain;
      }

      .qrph-icon {
        width: 50px;
        height: 50px;
        object-fit: contain;
      }

      .mxn-icon {
        width: 26px;
        height: 26px;
        border-radius: 50%;
      }

      .ghs-icon {
        width: 26px;
        height: 26px;
        border-radius: 50%;
      }

      .bdt-icon {
        width: 26px;
        height: 26px;
        border-radius: 50%;
      }

      .etb-icon {
        width: 48px;
        height: 32px;
      }

      .vebson-icon {
        width: 28px;
        height: 28px;
        object-fit: contain;
      }

      .payment-info-easypaisa,
      .payment-info-jazzcash {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 46px;
        gap: 8px;

        .payment-info-jazzcash-content,
        .payment-info-easypaisa-content {
          display: flex;
          justify-content: center;
          align-items: center;

          .payment-name {
            margin-top: -15px;
            color: #000;
            font-size: 16px;
            font-weight: 500;
            font-style: normal;
            line-height: normal;
            text-transform: capitalize;
          }
        }

        .easypaisa-icon {
          margin-top: -15px;
          width: 22px;
          height: 22px;
        }

        .jazzcash-icon {
          margin-top: -15px;
          width: 36px;
          height: 18px;
        }

        .payment-limit {
          position: absolute;
          bottom: 5px;
          color: $primary-light-blue;
          font-family: Poppins;
          font-size: 10px;
          font-weight: 400;
          text-align: center;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;
        }
      }

      .payment-info-visa {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;

        .visa-icon {
          width: 60px;
          height: 24px;
          object-fit: contain;
        }
      }

      .payment-info-paypal {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;

        .paypal-icon {
          width: 80px;
          height: 28px;
          object-fit: contain;
        }
      }

      .payment-info {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;

        .payment-name {
          color: #000;
          font-size: 16px;
          font-weight: 600;
          line-height: 20px;
        }

        .payment-balance {
          color: #97a3ba;
          font-size: 10px;
          line-height: 14px;
        }

        .payment-limit {
          color: #97a3ba;
          font-size: 10px;
          line-height: 14px;
        }
      }
    }
  }
}

.coupon-selector-wrapper {
  display: flex;
  gap: 19px;

  --el-fill-color-blank: #172542;
  --el-border-color: #172542;

  .coupon-item {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 260px;
    height: 150px;
    padding: 28px 14px 15px;
    border-radius: 8px;
    border: 2px solid #212938;
    overflow: hidden;

    &.is-selected {
      border-color: $primary-color-pc;
    }

    .checked-con {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
      width: 82.3px;
      height: 82.3px;
      color: #fff;
      background-color: $primary-color-pc;
      transform: translate(-50%, -50%) rotate(-45deg);
      cursor: pointer;

      .checked-icon {
        position: absolute;
        bottom: 0;
        left: 50%;
        color: #fff;
        font-size: 20px;
        transform: translate(-50%, -8px) rotate(45deg);
      }
    }

    .mini-coupon-card {
      width: 360px;
      min-width: 360px;
      transform: scale(0.65) translateX(27%);
      transform-origin: left center;
      pointer-events: none;
      margin: 0;
    }
  }

  .no-data {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #a8abb2;
    font-size: 12px;

    .coupon-icon {
      width: 50px;
    }
  }

  .coupon-select-styled {
    width: 375px;

    :deep(.el-tag) {
      height: 38px;
      font-size: 13px;
      font-weight: 600;
    }

    :deep(.el-input__wrapper) {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 12px 16px;
      background-color: #f9f9f9;
      transition: all 0.3s ease;
      cursor: pointer;

      &:hover {
        border-color: $primary-color-pc;
      }
    }

    :deep(.el-input__prefix) {
      display: flex;
      align-items: center;
      margin-right: 8px;
    }

    :deep(.coupon-icon) {
      width: 50px;
      height: 50px;
    }

    :deep(.el-input__inner) {
      padding: 0;
      background: transparent;
      color: #666;
      font-size: 14px;
      border: none;

      &::placeholder {
        color: #666;
      }
    }

    :deep(.el-input__suffix) {
      .el-input__suffix-inner {
        .el-select__icon {
          color: #999;
          font-size: 14px;
        }
      }
    }

    // 当有选中项时，改变颜色
    &.has-selection {
      :deep(.el-input__inner) {
        color: $primary-color-pc;
        font-weight: 500;
      }
    }
  }

  // 优惠券下拉选项样式
  .coupon-option-content {
    width: 100%;
    margin: 8px 0;

    .mini-coupon-card {
      transform: scale(0.95);
      transform-origin: left center;
      pointer-events: none;
      margin: 0;
    }
  }
}

.platform-selector {
  .platform-option {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 175px;
    height: 46px;
    padding: 12px 20px;
    background: $bg-dark-17;
    font-size: 16px;
    font-weight: 600;
    gap: 4px;
    border-radius: 8px;

    .platform-icon {
      width: 18px;
      height: 18px;
    }

    &.selected {
      background: $primary-color-pc;
      color: #fff;
    }
  }
}

.terms-fieldset {
  margin: 0;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 0;

  .terms-legend {
    padding: 0;
    color: #fff;
    font-size: 16px;
    font-weight: 600;
    margin-left: 0;

    .terms-checkbox {
      height: 20px;
      margin: 0;
      margin-bottom: 8px;

      :deep(.el-checkbox__inner) {
        width: 20px;
        height: 20px;
        border-radius: 4px;

        &::after {
          position: absolute;
          top: 3px;
          left: 6px;
          width: 4px;
          height: 8px;
          border: 2px solid #fff;
          border-left: 0;
          border-top: 0;
          box-sizing: content-box;
          content: '';
          transform-origin: center;
          transition: -webkit-transform 0.15s ease-in 0.05s;
          transition: transform 0.15s ease-in 0.05s;
          transition:
            transform 0.15s ease-in 0.05s,
            -webkit-transform 0.15s ease-in 0.05s;
          transform: rotate(45deg) scaleY(1);
        }
      }

      :deep(.el-checkbox__label) {
        .agreement-text {
          color: #fff;
          font-size: 13px;
          font-weight: 600;
        }
      }

      :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
        background-color: $primary-color-pc;
        border-color: $primary-color-pc;
      }

      :deep(.el-checkbox__inner:hover) {
        border-color: $primary-color-pc;
      }
    }
  }

  .terms-links {
    display: flex;
    flex-direction: column;
    gap: 0;
    margin-left: 24px;

    .terms-item {
      display: flex;
      align-items: center;
      color: #97a3ba;
      font-size: 12px;
      line-height: 18px;
      padding-left: 8px;

      .check-icon {
        color: #07b67a;
        font-size: 14px;
        flex-shrink: 0;
        margin-right: 8px;
      }

      span {
        .terms-link {
          color: $primary-color-pc;
          text-decoration: underline;
          cursor: pointer;
          transition: color 0.3s ease;

          &:hover {
            color: #c44721;
            text-decoration: none;
          }
        }
      }
    }
  }
}

// 条款未勾选时的高亮样式
.error-highlight {
  border-color: $error-color !important;
  box-shadow: 0 0 0 2px rgb(255 77 79 / 20%);
  transition:
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

// 价格加载样式
.price-loading-wrapper {
  display: flex;
  align-items: center;
  flex: 1;
}

.price-loading {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 66px;
  gap: 12px;

  .price-loading-spinner {
    width: 24px;
    height: 24px;
    border: 3px solid #f3f3f3;
    border-top: 3px solid $primary-color-pc;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  .price-loading-text {
    color: #666;
    font-size: 14px;
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

// 禁用状态样式
.disabled-option {
  opacity: 0.6 !important;
  cursor: not-allowed !important;
  position: relative;

  &::after {
    position: absolute;
    inset: 0;
    background: rgb(0 0 0 / 10%);
    content: '';
    pointer-events: none;
    border-radius: inherit;
  }
}
</style>

<style lang="scss">
.custom-tooltip {
  max-width: 300px;
}

// 全局样式，用于优惠券下拉选择框的弹出层
.coupon-select-dropdown {
  width: 500px !important;

  .el-select-dropdown__item {
    height: auto !important;
    line-height: normal !important;
    padding: 8px 12px !important;

    // 隐藏默认的勾选图标
    .el-select-dropdown__item-icon {
      display: none !important;
    }

    // 隐藏选中状态的勾选样式
    &.selected::after,
    &.is-selected::after {
      display: none !important;
    }

    .coupon-option-content {
      display: flex;
      justify-content: center;
      align-items: center;
      width: auto;
      height: 100%;
      padding: 10px;

      .mini-coupon-card {
        width: 100%;
        pointer-events: none;
        margin: 4px 0;
        border-radius: 8px;
        overflow: hidden;
      }
    }

    &.selected {
      background-color: rgb(242 100 67 / 10%) !important;
    }

    &:hover {
      background-color: rgb(242 100 67 / 5%) !important;
    }
  }
}
</style>
