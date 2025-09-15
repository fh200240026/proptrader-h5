<!-- Add Challenge Page -->
<template>
  <div class="add-challenge">
    <sub-page-layout
      :title="t('ADD_CHALLENGE.TITLE')"
      nav-bar-bg-color="#0e1117"
      :callback="handleBack"
      background="#0e1117"
    >
      <div class="add-challenge-container">
        <div class="content-container">
          <div class="content">
            <!-- Trading Account Currenc -->
            <div class="currency-section section">
              <div class="section-title">
                {{ t('ADD_CHALLENGE.TRADING_ACCOUNT_CURRENCY') }}
                <img
                  class="icon-detail"
                  src="@/assets/images/info-mark.png"
                  @click="showInfoDialog(tm('ADD_CHALLENGE.TRADING_ACCOUNT_CURRENCY_INFO'))"
                />
              </div>
              <div class="currency-types">
                <div class="currency-type active" data-option="usd">
                  <div class="flag us-flag"></div>
                  {{ t('ADD_CHALLENGE.CURRENCY.USD') }}
                </div>
              </div>
            </div>

            <!-- Challenge Type -->
            <div class="challenge-type-section section">
              <div class="section-title">{{ t('ADD_CHALLENGE.CHALLENGE_TYPE.TITLE') }}</div>
              <div
                class="challenge-types"
                data-v-option-group-2
                v-option-group="{
                  value: formData.challengeType,
                  onChange: isFromPayLaterPay ? undefined : handleChallengeTypeChange,
                  showSelectedIcon: true,
                  disabled: isFromPayLaterPay
                }"
              >
                <div
                  class="challenge-type"
                  :class="{
                    active: formData.challengeType === 3,
                    disabled: isFromPayLaterPay
                  }"
                  :data-option="3"
                >
                  {{ t('ADD_CHALLENGE.CHALLENGE_TYPE.INSTANT') }}
                </div>
                <div
                  class="challenge-type"
                  :class="{
                    active: formData.challengeType === 1,
                    disabled: isFromPayLaterPay
                  }"
                  :data-option="1"
                >
                  {{ t('ADD_CHALLENGE.CHALLENGE_TYPE.ONE_STEP') }}
                </div>
                <div
                  class="challenge-type"
                  :class="{
                    active: formData.challengeType === 0,
                    disabled: isFromPayLaterPay
                  }"
                  :data-option="0"
                >
                  {{ t('ADD_CHALLENGE.CHALLENGE_TYPE.TWO_STEP') }}
                </div>
                <div
                  class="challenge-type"
                  :class="{
                    active: formData.challengeType === 4,
                    disabled: isFromPayLaterPay
                  }"
                  :data-option="4"
                >
                  {{ t('HOME.ACCOUNTSIZE.CLIMBER') }}
                </div>
              </div>
            </div>

            <!-- Account Balance -->
            <div class="section">
              <div class="section-title section-title-balance">
                {{ t('ADD_CHALLENGE.ACCOUNT_BALANCE') }}
              </div>
              <div
                class="balance-options-wrapper"
                data-v-option-group-2
                v-option-group="{
                  value: formData.balance,
                  onChange: handleBalanceChange,
                  showSelectedIcon: true
                }"
                v-loading="{
                  show: balanceAmountsLoading,
                  height: '100%'
                }"
              >
                <div class="balance-grid">
                  <template v-for="(amount, index) in balanceAmounts" :key="amount">
                    <div class="balance-option-container">
                      <!-- 标记显示 -->
                      <div
                        class="balance-tags"
                        v-if="getBalanceOption(amount) && !isFromPayLaterPay"
                      >
                        <template v-if="getBalanceOption(amount).isBuyOneGetOneCoupon">
                          <div class="tag tag-orange">
                            {{ t('HOME.ACCOUNTSIZE.BUY_ONE_GET_ONE_FREE') }}
                          </div>
                        </template>
                        <template v-else-if="getBalanceOption(amount).isAvailableCoupon">
                          <div class="tag tag-green">
                            {{ t('HOME.ACCOUNTSIZE.AVAILABLE_COUPON') }}
                          </div>
                        </template>
                        <template v-else-if="getBalanceOption(amount).promotions">
                          <div
                            v-if="
                              ['first', 'Just $9.99'].find(key =>
                                getBalanceOption(amount).promotions.includes(key)
                              ) || [1, 2].includes(getBalanceOption(amount)?.receiveState)
                            "
                            class="tag tag-green"
                            style="pointer-events: auto"
                          >
                            {{ getBalanceOption(amount).promotions }}
                          </div>
                          <div
                            v-else-if="[0, 3].includes(getBalanceOption(amount)?.receiveState)"
                            class="tag tag-red"
                            style="pointer-events: auto"
                          >
                            {{ getBalanceOption(amount).promotions }}
                          </div>
                          <div v-else class="tag tag-blue" style="pointer-events: auto">
                            {{ getBalanceOption(amount).promotions }}
                          </div>
                        </template>
                      </div>
                      <div
                        class="balance-card"
                        :class="{
                          active: formData.balance === amount,
                          'no-tags-row': shouldApplyNoTagsMargin(index)
                        }"
                        :data-option="amount"
                      >
                        <div class="balance-value">
                          {{ amount }} {{ t('ADD_CHALLENGE.CURRENCY.USD') }}
                        </div>
                      </div>
                    </div>
                    <!-- 每3个按钮后添加一个tip容器 -->
                    <!-- <div
                      v-if="
                        ((index + 1) % 3 === 0 || index === balanceAmounts.length - 1) &&
                        originalPrice !== currentPrice
                      "
                      class="info-tooltip"
                      :data-position="(balanceAmounts.indexOf(formData.balance) % 3) + 1"
                      v-show="
                        (isFromPayLaterPay ||
                          getBalanceOption(formData.balance)?.isBuyOneGetOneCoupon ||
                          getBalanceOption(formData.balance)?.promotions?.includes('First')) &&
                        (formData.balance === balanceAmounts[index - (index % 3)] ||
                          formData.balance === balanceAmounts[index - (index % 3) + 1] ||
                          formData.balance === balanceAmounts[index - (index % 3) + 2])
                      "
                    >
                      <div class="tooltip-content">
                        <template v-if="isFromPayLaterPay">
                          <span>{{
                            t('PAY_LATER.COMPLETE_STEP_TIP', {
                              accountSize: `$${balanceAmounts[index - (index % 3)]?.toLocaleString()}`
                            })
                          }}</span>
                        </template>
                        <template
                          v-else-if="
                            getBalanceOption(formData.balance)?.promotions?.includes('First')
                          "
                        >
                          <span>
                            {{
                              t('ADD_CHALLENGE.PROMOTION_INFO', {
                                balance: formData.balance,
                                price: currentPrice,
                                balance2: formData.balance
                              })
                            }}</span
                          >
                        </template>
                        <template
                          v-else-if="getBalanceOption(formData.balance)?.isBuyOneGetOneCoupon"
                        >
                          <span>{{ getBuyOneGetOneInfo(formData.balance) }}</span>
                        </template>
                        <template v-else> </template>
                      </div>
                    </div> -->
                  </template>
                </div>
              </div>
            </div>

            <!-- Account Type -->
            <div class="section">
              <div class="section-title">
                {{ t('ADD_CHALLENGE.ACCOUNT_TYPE') }}
              </div>
              <div
                class="account-types"
                data-v-option-group-2
                v-option-group="{
                  value: formData.accountType,
                  onChange: isFromPayLaterPay ? undefined : handleAccountTypeChange,
                  showSelectedIcon: true,
                  disabled: isFromPayLaterPay
                }"
              >
                <div
                  v-if="formData.challengeType !== 3"
                  class="account-type"
                  :class="{
                    active: formData.accountType === 'basic',
                    disabled: isFromPayLaterPay
                  }"
                  data-option="basic"
                >
                  <div class="option-value">
                    <img
                      class="option-logo"
                      src="@/assets/images/logo/logo-v-gradient.png"
                      alt=""
                    />
                    <span>{{ t('ADD_CHALLENGE.ACCOUNT_TYPES.BASIC.NAME') }}</span>
                  </div>
                  <div class="option-detail">
                    <van-icon name="success" class="success-icon" />
                    {{ t('ADD_CHALLENGE.ACCOUNT_TYPES.BASIC.DETAIL') }}
                  </div>
                  <div v-if="formData.challengeType !== 3" class="option-detail cross">
                    <van-icon name="cross" class="success-icon" />
                    {{ t('HOME.ACCOUNTSIZE.OVERNIGHT_WEEKEND') }}
                  </div>
                  <div v-if="formData.challengeType !== 3" class="option-detail cross">
                    <van-icon name="cross" class="success-icon" />
                    {{ t('HOME.ACCOUNTSIZE.DURING_NEWS_RELEASES') }}
                  </div>
                </div>
                <div
                  v-if="formData.challengeType !== 0 || formData.balance !== 1000"
                  class="account-type"
                  :class="{
                    active: formData.accountType === 'pro',
                    disabled: isFromPayLaterPay
                  }"
                  data-option="pro"
                >
                  <div class="option-value">
                    <img
                      class="option-logo"
                      src="@/assets/images/logo/logo-v-gradient.png"
                      alt=""
                    />
                    <span>{{ t('ADD_CHALLENGE.ACCOUNT_TYPES.PRO.NAME') }}</span>
                    <img
                      class="icon-question"
                      src="@/assets/images/question-mark@2x.png"
                      @click.stop="showProAccountInfo"
                    />
                  </div>
                  <div class="option-detail">
                    <van-icon name="success" class="success-icon" />
                    {{ t('ADD_CHALLENGE.ACCOUNT_TYPES.PRO.DETAIL') }}
                  </div>
                  <div v-if="formData.challengeType !== 3" class="option-detail">
                    <van-icon name="success" class="success-icon" />
                    {{ t('HOME.ACCOUNTSIZE.OVERNIGHT_WEEKEND') }}
                  </div>
                  <div v-if="formData.challengeType !== 3" class="option-detail">
                    <van-icon name="success" class="success-icon" />
                    {{ t('HOME.ACCOUNTSIZE.DURING_NEWS_RELEASES') }}
                  </div>
                </div>
              </div>
            </div>

            <!-- 账户特性说明 -->
            <!-- <div v-if="formData.accountType === 'basic'" class="account-features">
              <van-icon name="success" class="success-icon" />
              {{ t('HOME.ACCOUNTSIZE.LEVERAGE_1_100') }}
            </div>
            <div v-else class="account-features pro-features">
              <div v-if="formData.challengeType !== 3" class="feature-item">
                <van-icon name="success" class="success-icon" />
                {{ t('HOME.ACCOUNTSIZE.OVERNIGHT_WEEKEND') }}
              </div>
              <div v-if="formData.challengeType !== 3" class="feature-item">
                <van-icon name="success" class="success-icon" />
                {{ t('HOME.ACCOUNTSIZE.DURING_NEWS_RELEASES') }}
              </div>
              <div class="feature-item">
                <van-icon name="success" class="success-icon" />
                {{ t('HOME.ACCOUNTSIZE.LEVERAGE_1_30') }}
              </div>
            </div> -->

            <!-- Payment Method -->
            <div class="section payment-method-section">
              <div class="section-title">{{ t('ADD_CHALLENGE.PAYMENT_METHOD') }}</div>
              <div
                class="payment-methods"
                data-v-option-group-2
                v-option-group="{
                  value: `${formData.paymentMethod}-${formData.wayCode}`,
                  onChange: handlePaymentMethodChange,
                  showSelectedIcon: true
                }"
                v-loading="{
                  show: paymentMethodsLoading,
                  height: '50px'
                }"
              >
                <div
                  v-for="option in filteredPaymentMethods"
                  :key="`${option.value}-${option.wayCode}`"
                  class="payment-method-card"
                  :class="{ active: formData.paymentMethod === option.value }"
                  :data-option="`${option.value}-${option.wayCode}`"
                >
                  <img
                    v-if="option.value === 1"
                    class="payment-icon"
                    src="@/assets/images/payment-methods-usdt@2x.png"
                  />
                  <!-- <img
                  v-else-if="option.value === 2"
                  class="easypaisa-jazzcash-icon"
                  src="@/assets/images/payment-methods-easypaisa-jazzcash@2x.png"
                /> -->
                  <img
                    v-else-if="option.value === 3"
                    class="payment-icon"
                    src="@/assets/images/payment-methods-local-transfer@2x.png"
                  />
                  <img
                    v-else-if="option.value === 4"
                    class="fpx-icon"
                    src="@/assets/images/payment-methods-FPX_color@2x.png"
                  />
                  <img
                    v-else-if="option.value === 5"
                    class="inr-icon"
                    src="@/assets/images/payment-methods-inr@2x.png"
                  />
                  <img
                    v-else-if="option.value === 6"
                    class="payment-icon"
                    src="@/assets/images/payment-methods-THB@2x.png"
                  />
                  <img
                    v-else-if="option.value === 7"
                    class="idr-icon"
                    src="@/assets/images/payment-methods-idr.png"
                  />
                  <img
                    v-else-if="option.value === 8"
                    class="ngn-icon"
                    src="@/assets/images/payment-methods-NGN@2x.png"
                  />
                  <img
                    v-else-if="option.value === 10"
                    class="kes-icon"
                    src="@/assets/images/payment-methods-kes.png"
                  />
                  <img
                    v-else-if="option.value === 12"
                    class="egp-icon"
                    src="@/assets/images/payment-methods-egp.png"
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
                  <img
                    v-else-if="option.value === 16"
                    class="php-icon"
                    src="@/assets/images/payment-methods-php.png"
                    alt="PHP"
                  />
                  <img
                    v-else-if="option.value === 17"
                    class="mxn-icon"
                    src="@/assets/images/payment-methods-mxn.png"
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
                  <img
                    v-else-if="option.value === 2 && option.wayCode === 'JAZZ'"
                    class="jazzcash-icon"
                    src="@/assets/images/payment-methods-jazzcash@2x.png"
                  />
                  <img
                    v-else-if="option.value === 2 && option.wayCode === 'EASY'"
                    class="easypaisa-icon"
                    src="@/assets/images/payment-methods-easypaisa@2x.png"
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
                  <div v-else-if="option.value === 9" class="payment-info-visa">
                    <img class="visa-icon" src="@/assets/images/payment-methods-VISA@2x.png" />
                  </div>
                  <div v-else-if="option.value === 11" class="payment-info-paypal">
                    <img class="paypal-icon" src="@/assets/images/payment-methods-paypal.png" />
                  </div>
                  <div v-if="!isOnlyShowPaymentMethodIcon(option)" class="payment-info-container">
                    <img
                      v-if="option.value === 0"
                      class="vebson-icon"
                      src="@/assets/images/logo/logo-v-gradient_dark.png"
                    />
                    <div class="payment-info">
                      <div class="payment-name">{{ option.label }}</div>
                      <div v-if="option.type === 0" class="payment-balance">
                        (Balance: {{ option.balance }} USD)
                      </div>
                      <div v-if="option.type === 2" class="payment-limit">
                        (Limit: {{ option.limits }} PKR)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- Platform -->
            <div class="currency-section section">
              <div class="section-title">
                {{ t('ADD_CHALLENGE.PLATFORM') }}
              </div>
              <div class="currency-types">
                <div
                  class="currency-type active"
                  :data-option="shouldShowFortex ? 'Fortex' : 'MT5'"
                >
                  <img
                    :src="shouldShowFortex ? fortexIcon : mt5Icon"
                    class="platform-icon"
                    :alt="shouldShowFortex ? 'Fortex' : 'MT5'"
                  />
                  <span class="platform-text">{{ shouldShowFortex ? 'Fortex' : 'MT5' }}</span>
                </div>
              </div>
            </div>

            <!-- Coupon -->
            <div class="section coupon-section">
              <div class="section-title">
                <span>{{ t('ADD_CHALLENGE.COUPON') }}</span>
              </div>
              <div class="coupon-selector">
                <template v-if="couponOptions.length">
                  <div
                    v-for="option in couponOptions"
                    :key="option.value"
                    :class="[
                      'coupon-item',
                      {
                        'is-selected': selectedCoupons.some(c => c.id === option.coupon.id),
                        'is-disabled': option.disabled
                      }
                    ]"
                    @click="handleCouponSelect(option)"
                  >
                    <div
                      v-if="selectedCoupons.some(c => c.id === option.coupon.id)"
                      class="checked-con"
                    ></div>
                    <div v-else class="no-checked-con"></div>
                    <CouponCard
                      :coupon="option.coupon"
                      :disabled="option.disabled"
                      class="mini-coupon-card"
                      @click.stop
                    />
                  </div>
                </template>
                <span v-else class="no-coupon">{{ t('ADD_CHALLENGE.NO_COUPONS_AVAILABLE') }}</span>
              </div>
            </div>

            <!-- Terms and Conditions Agreement -->
            <div class="terms-agreement-section">
              <div
                class="terms-agreement-box"
                data-title=""
                ref="termsSectionRef"
                :class="{ 'error-highlight': showTermsError }"
              >
                <div class="agreement-header">
                  <van-checkbox v-model="agreeToTerms" class="terms-checkbox">
                    {{ t('ADD_CHALLENGE.I_AGREE_WITH_ALL_TERMS') }}
                  </van-checkbox>
                </div>

                <div class="terms-items">
                  <div class="terms-item">
                    <span class="terms-text">
                      {{ t('ADD_CHALLENGE.I_HAVE_READ_TERMS') }}
                      <span class="terms-link" @click="openTermsOfUse">
                        {{ t('ADD_CHALLENGE.TERMS_OF_USE') }} </span
                      >.
                    </span>
                  </div>

                  <div class="terms-item">
                    <span class="terms-text">{{ t('ADD_CHALLENGE.ALL_INFO_CORRECT') }}.</span>
                  </div>

                  <div class="terms-item">
                    <span class="terms-text">
                      {{ t('ADD_CHALLENGE.I_HAVE_READ_TERMS_CONDITIONS') }}
                      <span class="terms-link" @click="openTermsAndConditions">
                        {{ t('ADD_CHALLENGE.TERMS_AND_CONDITIONS') }} </span
                      >.
                    </span>
                  </div>

                  <div class="terms-item">
                    <span class="terms-text">{{ t('ADD_CHALLENGE.CONFIRM_NOT_US_CITIZEN') }}.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </sub-page-layout>
    <div class="bottom-buttons" v-touch>
      <div v-loading="actualAmountLoading" class="estimated-price">
        <div class="price">
          <div class="price-amounts">
            <span class="current-price">
              <span v-if="!shouldShowActualAmount && formData.paymentMethod !== 1" class="dollar"
                >$</span
              >
              {{ displayPrice }}
              <span
                v-if="
                  formData.paymentMethod !== 0 &&
                  formData.paymentMethod !== 9 &&
                  formData.paymentMethod !== 11
                "
                class="currency-text"
                >{{ currentCurrency }}</span
              >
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
                >{{ currentCurrency }}</span
              >
            </span>
          </div>

          <!-- Climber特殊显示 -->
          <div v-if="formData.challengeType === 4" class="step-label">
            <template v-if="isFromPayLaterPay"> {{ t('HOME.ACCOUNTSIZE.STEP') }} 2 </template>
            <template v-else> {{ t('HOME.ACCOUNTSIZE.STEP') }} 1 </template>
          </div>
        </div>
        <div class="label">{{ t('ADD_CHALLENGE.ESTIMATED_PRICE.LABEL') }}</div>
      </div>
      <van-button
        class="confirm-button"
        :loading="addChallengeLoading"
        :disabled="addChallengeLoading || confirmButtonDisabled"
        @click="onConfirm"
      >
        {{ confirmButtonText }}
      </van-button>
    </div>

    <!-- <van-button class="pay-button" @click="onTestPay"> Test Pay 99999</van-button> -->

    <info-dialog
      v-model="dialogVisible"
      :title="currentDialogInfo?.title"
      :message="currentDialogInfo?.message"
      :type="dialogConfig.type"
      :height="dialogConfig.height"
    />

    <!-- 优惠券选择弹窗 -->
    <bottom-action-sheet
      v-model="showCouponSheet"
      :show-header-btns="true"
      :title="t('PAY_ORDER.SHEETS.COUPON.TITLE')"
      :multiple="true"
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
            @click="handleCouponSelect(option)"
          />
        </template>
        <div v-else class="empty-content">
          {{ t('PAY_ORDER.SHEETS.COUPON.EMPTY_TEXT') }}
        </div>
      </div>
    </bottom-action-sheet>

    <!-- 添加 RetentionDialog -->
    <!-- <retention-dialog v-model="showContinueDialog" @cancel="handleContinueCancel" /> -->

    <!-- 添加 PayLaterContinueDialog -->
    <pay-later-continue-dialog
      v-model="showPayLaterContinueDialog"
      :challenge-amount="formData.balance"
      @confirm="handleContinueConfirm"
      @cancel="handleContinueCancel"
    />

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
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { useAccountPriceStore } from '@/stores/account-price'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import InfoDialog from '@/components/common/InfoDialog.vue'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import CouponCard from '@/components/common/CouponCard.vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { POPUP_NAMES, COUPON_STATE, POPUP_CODE } from '@/constants/enums'
import { useMyCouponsStore } from '@/stores/get-my-coupons'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { storeToRefs } from 'pinia'
import { getPaymentMethodsApi } from '@/server/api/get-payment-methods'
import { asyncWindowOpen } from '@/utils/window-utils'
import {
  triggerPopup,
  addPopupListener,
  removePopupListener,
  POPUP_CLOSED_EVENT
} from '@/utils/popup-event'
import { updatePopupApi } from '@/server/api/update-popup'
import { useCreateRealAccountAndConfirmPayStore } from '@/stores/create-real-account-and-confirm-pay'
import RetentionDialog from '@/components/common/RetentionDialog.vue'
import { useActualAmountStore } from '@/stores/actual-amount'
import PayLaterContinueDialog from '@/components/common/PayLaterContinueDialog.vue'
import { useConfirmPayStore } from '@/stores/confirm-pay'
import { useHomeNewStore } from '@/stores/home-new'
import { useHomeDataStore } from '@/stores/home-data'
import KycVerificationDialog from '@/components/common/KycVerificationDialog.vue'
import PdfPreviewDialog from '@/components/common/PdfPreviewDialog.vue'
import { trackType1 } from '@/server/api/save-event-tracking-log'

const { t, tm } = useI18n()
const accountPriceStore = useAccountPriceStore()
const myCouponsStore = useMyCouponsStore()
const { loading: balanceAmountsLoading } = storeToRefs(accountPriceStore)
const appsFlyerStore = useAppsFlyerStore()
const { isApp, packageName } = storeToRefs(appsFlyerStore)

const selectCurrencyLoading = ref(false)
const selectAccountTypeLoading = ref(false)

// 监听路由参数，设置默认选中的余额
const route = useRoute()

// 添加计算属性
const isBuyOneGetOne = computed(() => {
  return (
    route.query.type === POPUP_NAMES.BUY_ONE_GET_ONE ||
    route.query.bannerId === '1889995516967895042'
  )
})

const isOnlyShowPaymentMethodIcon = option => {
  return option.value === 9 || option.value === 11 || option.value === 4 || option.value === 19
}

const setChallengeType = () => {
  if (route.query.popupCode === POPUP_CODE.PAY_LATER_ACCOUNT_PAY) {
    // 当来自PayLaterPay时，固定为climber挑战
    return 4
  }
  if (route.query.bannerId === '1897639122125926401') {
    return 1
  }
  // 检查路由参数是否特别指定了instant类型
  if (route.query.challengeType === '3') {
    return 3
  }
  // 优先使用路由参数中的 challengeType
  return Number(route.query.challengeType) || 0
}

// 添加新函数设置账户类型
const setAccountType = () => {
  // 当来自PayLaterPay时，固定为基础账户类型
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

  // 如果路由参数中有 accountType，则使用该值
  if (route.query.accountType && ['basic', 'pro'].includes(route.query.accountType)) {
    formData.accountType = route.query.accountType
  }
}

// 修改setDefaultBalance函数
const setDefaultBalance = () => {
  let availableAmounts =
    accountPriceStore.accountPriceData?.options?.map(option => option.value) || []

  // 如果是 BUY_ONE_GET_ONE 类型，过滤掉小于 5000 的选项
  if (isBuyOneGetOne.value) {
    availableAmounts = availableAmounts.filter(amount => amount > 5000)
  }

  const balanceFromQuery = Number(route.query.balance)

  // 如果 URL 中有余额参数且在可选范围内，则使用该余额
  if (balanceFromQuery && availableAmounts.includes(balanceFromQuery)) {
    formData.balance = balanceFromQuery
  } else {
    // 否则根据类型选择默认值
    if (isBuyOneGetOne.value) {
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
const fetchPaymentMethods = async accountPrice => {
  try {
    paymentMethodsLoading.value = true
    const params = accountPrice ? { accountPrice } : {}
    const response = await getPaymentMethodsApi(params)
    if (response?.data?.length) {
      paymentMethods.value = response.data.map(item => ({
        label: item.paymentMethodsName,
        value: item.paymentMethods,
        type: item.paymentMethods,
        balance: item.balance,
        limits: item.limits,
        wayCode: item.wayCode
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
  if (Number(discountedPrice.value) === 0) {
    return paymentMethods.value.filter(option => option.type === 0)
  }

  // 如果是app且包名为com.prop.vebson，则过滤掉USDT选项
  if (isApp && packageName === 'com.prop.vebson') {
    return paymentMethods.value.filter(option => option.type !== 1)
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

// 初始化支付方式
const initializePaymentMethod = async () => {
  let selectedOption = null

  if (Number(discountedPrice.value) === 0) {
    // 如果支付金额为0,默认选择钱包支付方式
    selectedOption = filteredPaymentMethods.value.find(option => option.type === 0)
    formData.paymentMethod = selectedOption ? selectedOption.value : 0
  } else if (isApp && packageName === 'com.prop.vebson') {
    // 选择钱包支付方式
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

// 表单数据
const formData = reactive({
  currency: t('ADD_CHALLENGE.CURRENCY.USD'),
  balance: '',
  accountType: 'basic',
  challengeType: setChallengeType(),
  referralCode: '',
  paymentMethod: '',
  wayCode: '',
  couponsIds: [],
  platform: 'MT5'
})

// 修改balanceAmounts计算属性
const balanceAmounts = computed(() => {
  let amounts = accountPriceStore.accountPriceData?.options?.map(option => option.value) || []

  // 如果是 BUY_ONE_GET_ONE 类型，过滤掉小于等于 5000 的选项
  if (isBuyOneGetOne.value) {
    amounts = amounts.filter(amount => amount > 5000)
  }

  return amounts
})

const router = useRouter()
const homeNewStore = useHomeNewStore()
const homeDataStore = useHomeDataStore()

const addChallengeLoading = ref(false)

// 条款定位与高亮（移动端）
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
      const top = rect.top + window.pageYOffset - 80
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

const createRealAccountAndConfirmPayStore = useCreateRealAccountAndConfirmPayStore()

const actualAmountStore = useActualAmountStore()
const { actualAmount, loading: actualAmountLoading } = storeToRefs(actualAmountStore)

// 初始化 confirmPayStore
const confirmPayStore = useConfirmPayStore()

const onConfirm = async () => {
  if (addChallengeLoading.value) return

  try {
    if (!agreeToTerms.value) {
      // 定位到条款区域并红框高亮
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
      // contactLink && window.open(contactLink, '_blank')
      contactLink && window.open(contactLink, '_self')
      return
    }

    addChallengeLoading.value = true

    // 参数验证
    if (!formData.balance) {
      showToast('Please select account balance')
      return
    }

    // 如果支付金额为0，强制使用钱包支付方式
    if (Number(discountedPrice.value) === 0) {
      const walletOption = filteredPaymentMethods.value.find(option => option.type === 0)
      if (walletOption) {
        formData.paymentMethod = walletOption.value
        formData.wayCode = walletOption.wayCode || null
      } else {
        formData.paymentMethod = 0
        formData.wayCode = null
      }
    }

    // 如果支付方式未选择，提示请选择支付方式
    if (formData.paymentMethod !== 0 && !formData.paymentMethod) {
      showToast('Please select payment method')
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
          showToast(error.msg || error.message)
          return
        }
      }
    }

    // 根据支付方式和返回结果处理不同的跳转逻辑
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
        router.push({ name: ROUTES.ACCOUNT })
      }
    } else if (result.payLink) {
      if (result.linkType === 0) {
        // 泰铢支付方式需要在新窗口打开 或者 FPX 、VISA 、PKR 、INR 、PayPal、EGP、PHP、MXN、GHS、BDT、IDR 支付方式需要在新窗口打开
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
          formData.paymentMethod === 19 ||
          formData.paymentMethod === 7
        ) {
          // await asyncWindowOpen(result.payLink)
          // window.open(result.payLink, '_blank')
          window.open(result.payLink, '_self')
          return
        }
        // 外部链接 - USDT或Easypaisa/Jazzcash
        router.push({
          name: ROUTES.ORIGIN_IFRAME,
          query: {
            title: t('ORIGIN_IFRAME.PAY'),
            key: t('BACK_ORIGIN_IFRAME_KEYS.PAY'),
            link: result.payLink ? encodeURIComponent(result.payLink) : ''
          }
        })
        return
      } else if (result.linkType === 1) {
        // 内部链接 - Local Transfer
        if (formData.paymentMethod === 3) {
          router.push({
            name: ROUTES.LOCAL_TRANSFER,
            query: { id: result.login, amount: discountedPrice.value }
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
    showToast(error.message || t('ERRORS.ACCOUNT.CREATE_FAILED'))
    // 如果是钱包支付方式且错误码为1003（余额不足），跳转到入金页面
    if (formData.paymentMethod === 0 && error.code === '1003') {
      router.push({ name: ROUTES.ADD_DEPOSIT_FUNDS })
    }
  } finally {
    addChallengeLoading.value = false
  }
}

// 定义不同类型内容的弹窗配置
const DIALOG_CONFIG = {
  [t('ADD_CHALLENGE.TRADING_ACCOUNT_CURRENCY')]: {
    type: 'long',
    height: 200
  },
  'Buy 1 Get 1 Free': {
    type: 'long',
    height: 200
  },
  'Special Offer': {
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

const dialogConfig = computed(() => {
  if (!currentDialogInfo.value?.title) return DIALOG_CONFIG.default

  // 根据标题获取对应配置
  const config = DIALOG_CONFIG[currentDialogInfo.value.title]
  if (config) {
    return {
      ...config,
      // 如果是余额相关的弹窗,添加tag标记
      tag: currentDialogInfo.value.balance ? `$${currentDialogInfo.value.balance}` : undefined
    }
  }

  return DIALOG_CONFIG.default
})

const showInfoDialog = info => {
  dialogVisible.value = true
  currentDialogInfo.value = {
    ...info,
    type: info.type || 'default' // 确保有 type 属性
  }
}

// 移除原来的PDF容器相关代码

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

// 计算折扣后的价格
const discountedPrice = computed(() => {
  if (selectedCoupons.value.length === 0) return currentPrice.value

  // 计算最终折扣率
  const finalDiscount = selectedCoupons.value.reduce((total, coupon) => {
    return total * coupon.discountRate
  }, 1)

  const finalPrice = currentPrice.value * finalDiscount
  return Math.max(finalPrice, 0).toFixed(2)
})

onMounted(async () => {
  // 添加货币选择埋点 (默认USD)
  trackType1._trackCurrency('USD')

  await initializeData()

  // 预加载挽留弹窗所需的数据
  preloadHomeData()
})

onBeforeUnmount(() => {
  removePopupListener(POPUP_CLOSED_EVENT, handleInstantPopupClosed)
})

const handleInstantPopupClosed = () => {
  // 弹窗关闭后的处理逻辑
  router.push({ name: ROUTES.ACCOUNT })
}

const handleBalanceChange = async value => {
  // 添加账户余额选择埋点 - 与formData.balance保持一致
  trackType1._trackBalance(value.toString())

  formData.balance = Number(value)
  // 清空已选择的优惠券
  selectedCoupons.value = []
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

const handleChallengeTypeChange = value => {
  // 添加挑战类型选择埋点 - 与formData.challengeType保持一致
  trackType1._trackType(value.toString())

  formData.challengeType = Number(value)

  // 如果切换到instant类型，强制使用pro账户类型
  if (formData.challengeType === 3) {
    formData.accountType = 'pro'
  }
}

const handlePaymentMethodChange = async value => {
  const [paymentMethod, wayCode] = value.split('-')
  // 添加支付方式选择埋点 - 与formData.paymentMethod保持一致
  trackType1._trackPaymentMethod(value.toString())

  formData.paymentMethod = Number(paymentMethod)
  formData.wayCode = wayCode || null

  // 清空之前的实际金额
  actualAmountStore.resetState()
  // 获取新的实际金额
  await fetchActualAmount()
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
    setChallengeType()
    setDefaultBalance()
    setAccountType() // 添加调用新函数
    if (route.query.couponId) {
      setSelectedCoupon(route.query.couponId)
    }
  },
  { deep: true }
)

// 优惠券相关
const showCouponSheet = ref(false)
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
    return t('ADD_CHALLENGE.COUPON_TEXT.SELECTED_COUPONS', { count: selectedCoupons.value.length })
  }

  const availableCouponsCount = couponOptions.value?.length || 0
  if (availableCouponsCount > 0) {
    return t('ADD_CHALLENGE.COUPON_TEXT.AVAILABLE_COUPONS', { count: availableCouponsCount })
  }

  return t('ADD_CHALLENGE.COUPON_TEXT.CHOOSE')
})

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

// 设置选中的优惠券
const setSelectedCoupon = async couponId => {
  if (!couponId) return

  // 在优惠券列表中查找匹配的优惠券
  const matchedCoupon = myCouponsStore.myCoupons?.data?.find(coupon => coupon.id === couponId)
  if (matchedCoupon) {
    console.log('matchedCoupon: ', matchedCoupon)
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
    }

    // 检查售价是否低于10，如果是则不使用优惠券
    if (currentPrice.value < 10) {
      return
    }

    // 自动选中优惠券
    selectedCoupons.value = [matchedCoupon]
    formData.couponsIds = [matchedCoupon.id]
  }
}

// 添加一个标志位，用于防止watch触发多次fetchValidCoupons
const isInitializing = ref(false)

// 正常初始化流程
const normalInitialization = async () => {
  const ftmoChallengeOrderId = route.query.ftmoChallengeOrderId
  // 先获取账户价格数据
  await accountPriceStore.refreshAccountPriceData({
    challengeType: formData.challengeType,
    ftmoChallengeOrderId: ftmoChallengeOrderId
  })

  // 设置默认余额
  setDefaultBalance()
  setAccountType() // 添加初始化账户类型

  // 获取当前选中账户的价格
  const currentPrice = selectedPriceInfo.value?.price || 0
  // 然后并行获取支付方式和优惠券，支付方式需要传入价格参数
  await Promise.all([fetchPaymentMethods(currentPrice), fetchValidCoupons()])
}

// 在初始化函数中添加获取优惠券列表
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

    initializePaymentMethod()
  } catch (error) {
    showToast(error.message || 'Failed to fetch account price data')
  } finally {
    balanceAmountsLoading.value = false
    isInitializing.value = false
  }
}

// 添加 challengeType 变化的监听
watch(
  () => formData.challengeType,
  async newType => {
    // 如果正在初始化，不触发监听器
    if (isInitializing.value) return

    try {
      balanceAmountsLoading.value = true
      // 清空已选择的优惠券
      selectedCoupons.value = []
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
      setDefaultBalance()

      // 挑战类型变化后重新获取支付方式，因为价格可能发生了变化
      const currentPrice = selectedPriceInfo.value?.price || 0
      await fetchPaymentMethods(currentPrice)

      // 检查并更新支付方式选择
      await checkAndUpdatePaymentMethod()
    } catch (error) {
      showToast(error.message || 'Failed to fetch account price data')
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

// 在 script setup 部分添加处理函数
const handleCouponSelectorClick = () => {
  if (couponOptions.value.length > 0) {
    showCouponSheet.value = true
  }
}

// 获取余额选项的标记
const getBalanceOption = amount => {
  const option = accountPriceStore.accountPriceData.options.find(opt => opt.value === amount)
  return option
}

// 定义赠送金额映射关系
const giftAmountMap = new Map([
  [10000, 1000], // 10k赠送1k
  [25000, 2000], // 25k赠送2k
  [50000, 5000], // 50k赠送5k
  [100000, 10000], // 100k赠送10k
  [200000, 10000] // 200k赠送10k
])

const getBuyOneGetOneInfo = amount => {
  const buyOneGetOneInfo = t('ADD_CHALLENGE.BUY_ONE_GET_ONE_INFO', {
    amount: amount,
    giftAmount: giftAmountMap.get(amount)
  })
  return buyOneGetOneInfo
}

const showBuyOneGetOneInfo = amount => {
  console.log('showBuyOneGetOneInfo called with amount:', amount)
  dialogVisible.value = true
  currentDialogInfo.value = {
    title: t('ADD_CHALLENGE.BUY_ONE_GET_ONE_TITLE'),
    message: t('ADD_CHALLENGE.BUY_ONE_GET_ONE_INFO', {
      amount: amount,
      giftAmount: giftAmountMap.get(amount)
    })
  }
}

const showProAccountInfo = () => {
  dialogVisible.value = true
  currentDialogInfo.value = {
    title: t('ADD_CHALLENGE.ACCOUNT_TYPES.PRO.NAME'),
    message:
      formData.challengeType === 3
        ? t('ADD_CHALLENGE.INSTANT_PRO_INFO')
        : t('ADD_CHALLENGE.PRO_INFO'),
    type: 'default'
  }
}

const handlePlatformChange = platform => {
  formData.platform = platform
}

// 添加状态
const showContinueDialog = ref(false)
const showPayLaterContinueDialog = ref(false) // 新增支付后返回确认弹窗的状态
const backCallback = ref(null)

// 添加计算属性，判断是否是从支付后弹窗跳转过来的
const isFromPayLaterPay = computed(() => {
  return route.query.popupCode === POPUP_CODE.PAY_LATER_ACCOUNT_PAY
})

// 添加处理函数
// const handleBack = async next => {
//   // 保存 next 函数以便后续调用
//   backCallback.value = next

//   // 根据来源路由判断显示哪种确认对话框
//   if (isFromPayLaterPay.value) {
//     showPayLaterContinueDialog.value = true
//     return
//   }

//   // 如果数据尚未加载，则先加载数据
//   if (!homeDataLoaded.value && !homeDataLoading.value) {
//     await preloadHomeData()
//   }

//   // 判断是否有内容可显示
//   const payLaterAccountList = homeNewStore.homeData?.payLaterAccountList || []
//   const popUps = homeNewStore.homeData?.popUps || []

//   const hasContentToShow =
//     payLaterAccountList.length > 0 ||
//     popUps.some(popup =>
//       [
//         POPUP_NAMES.FIRST_1000,
//         POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE,
//         POPUP_NAMES.FREE_500,
//         POPUP_NAMES.COMBINED_COUPON,
//         POPUP_NAMES.FIRST_2000
//       ].includes(popup)
//     )

//   // 如果没有内容可显示，直接执行返回操作
//   if (!hasContentToShow) {
//     if (backCallback.value) {
//       backCallback.value()
//     }
//     return
//   }

//   // 有内容可显示，才展示挽留弹窗
//   showContinueDialog.value = true
// }
const handleBack = async next => {
  backCallback.value = next
  backCallback.value()
}

const handleContinueConfirm = () => {
  showContinueDialog.value = false
  showPayLaterContinueDialog.value = false
}

const handleContinueCancel = () => {
  showContinueDialog.value = false
  showPayLaterContinueDialog.value = false
  if (backCallback.value) {
    backCallback.value()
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
  // PayPal 和 VISA 都是美元，不需要汇率转换
}

// 判断是否需要获取实际金额的支付方式
const needActualAmountPayments = [2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 16, 17, 18, 19]

// 获取当前支付方式对应的货币类型
const currentPaymentCurrency = computed(() => {
  return paymentCurrencyMap[formData.paymentMethod]
})

// 获取实际支付金额
const fetchActualAmount = async () => {
  if (!needActualAmountPayments.includes(formData.paymentMethod)) return

  try {
    await actualAmountStore.fetchActualAmount({
      amount: discountedPrice.value,
      type: 0,
      currency: currentPaymentCurrency.value
    })
  } catch (error) {
    console.error('Failed to fetch actual amount:', error)
  }
}

// 监听discountedPrice变化
watch(discountedPrice, async () => {
  await fetchActualAmount()
})

// const onTestPay = () => {
//   router.push({
//     name: ROUTES.ORIGIN_IFRAME,
//     query: {
//       link: encodeURIComponent(`https://test.xxx.com/#/payout-result?proformaNo=12345`)
//       // link: encodeURIComponent(`http://192.168.1.125:5173/#/payout-result?proformaNo=12345`)
//     }
//   })
// }

const onTestPay = () => {
  router.push({
    name: ROUTES.ORIGIN_IFRAME,
    query: {
      link: encodeURIComponent(`https://test.xxx.com/#/test-pay`),
      // link: encodeURIComponent(`http://192.168.1.125:5173/#/test-pay`),
      amount: '100',
      proformaNo: '12345',
      returnUrl: 'https://test.xxx.com/#/payout-result'
    }
  })
}

const currencyMap = {
  1: 'U',
  2: 'PKR',
  3: 'PKR',
  4: 'MYR',
  5: 'INR',
  6: 'THB',
  7: 'IDR',
  8: 'NGN',
  10: 'KES',
  11: '',
  12: 'E£',
  15: 'BDT',
  16: 'PHP',
  17: 'MXN',
  18: 'GHS',
  19: 'ETB'
}

// 获取当前货币单位
const currentCurrency = computed(() => {
  return currencyMap[formData.paymentMethod] || '$'
})

// 判断是否显示实际金额
const shouldShowActualAmount = computed(() => {
  return needActualAmountPayments.includes(formData.paymentMethod) && actualAmount.value
})

// 获取显示价格
const displayPrice = computed(() => {
  if (shouldShowActualAmount.value) {
    return actualAmount.value
  }
  return discountedPrice.value
})

// 获取原始价格
const displayOriginalPrice = computed(() => {
  if (shouldShowActualAmount.value) {
    return ((originalPrice.value * actualAmount.value) / Number(discountedPrice.value)).toFixed(2)
  }
  return formData.paymentMethod === 1 ? originalPrice.value : `$${originalPrice.value}`
})

// 确认按钮文案：当原生价格(currentPrice)为0时显示 Free Challenge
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

// 添加一个新的计算函数来检查同一行是否所有卡片都没有标签
const shouldApplyNoTagsMargin = index => {
  const rowStartIndex = index - (index % 3)
  const rowEndIndex = Math.min(rowStartIndex + 2, balanceAmounts.value.length - 1)

  // 检查这一行的所有卡片是否都没有标签
  for (let i = rowStartIndex; i <= rowEndIndex; i++) {
    const amount = balanceAmounts.value[i]
    const option = getBalanceOption(amount)
    if (option && (option.isBuyOneGetOneCoupon || option.isAvailableCoupon || option.promotions)) {
      // 如果有任何卡片有标签，返回false
      return false
    }
  }
  // 如果所有卡片都没有标签，返回true
  return true
}

// 添加状态跟踪数据加载情况
const homeDataLoaded = ref(false)
const homeDataLoading = ref(false)

// 添加预加载数据的函数
const preloadHomeData = async () => {
  if (homeDataLoaded.value || homeDataLoading.value) return

  try {
    homeDataLoading.value = true
    // 同时获取homeNewStore和homeDataStore的数据
    await Promise.all([homeNewStore.fetchHomeData(), homeDataStore.fetchHomeData()])
    homeDataLoaded.value = true
  } catch (error) {
    console.error('Failed to preload home data:', error)
  } finally {
    homeDataLoading.value = false
  }
}

const showKycDialog = ref(false)
const kycStatus = ref(0)

// PDF预览弹窗状态
const showPdfDialog = ref(false)
const currentPdfUrl = ref('')
const currentPdfTitle = ref('')

const handleKycConfirm = () => {
  showKycDialog.value = false
  kycStatus.value = 1 // 设置为完成 KYC 状态
}

const handleKycCancel = () => {
  showKycDialog.value = false
  kycStatus.value = 0 // 设置为未完成 KYC 状态
}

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

// Platform 图标资源
const mt5Icon = new URL('@/assets/images/platform-mt5@2x.png', import.meta.url).href
const fortexIcon = new URL('@/assets/images/home/trading-platform-5.png', import.meta.url).href
</script>

<style lang="scss" scoped>
.add-challenge {
  position: relative;
  height: 100%;

  // background: $bg-dark-1-3;
  background: $bg-dark-1;
  overflow: hidden;
  font-family: Poppins;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }

  &::-webkit-scrollbar {
    display: none;
  }

  // 添加 CSS 变量
  --transition-duration: 0.12s;
  --active-opacity: 0.8;
  --hover-opacity: 0.8;
}

.add-challenge-container {
  position: relative;
  flex: 1;

  // height: calc(100% - var(--van-nav-bar-height) - 25px);
  height: calc(100%);

  // background: $bg-dark-1-3;
  background: $bg-dark-1;
  overflow: hidden auto;

  // padding-bottom: env(safe-area-inset-bottom);
  // padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
}

.content-container {
  display: flex;
  flex-direction: column;
  padding: 0 14px 102px;

  // background: $bg-dark-1-3;
  background: $bg-dark-1;

  .content {
    padding: 16px 12px;
    background: #141a24;
    color: #fff;
    border-radius: 8px;

    // 每个区块的通用
    .section {
      margin-bottom: 16px;

      .section-title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #fff;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 8px;
        gap: 4px;
        font-style: semibold;
        line-height: 100%;
        letter-spacing: 0%;
        text-transform: capitalize;

        h3 {
          margin: 0;
          color: #fff;
          font-size: 16px;
        }

        .icon-detail {
          width: 12px;
          height: 12px;
          cursor: pointer;
        }
      }

      .coupon-selector {
        .coupon-item {
          position: relative;
          width: 100%;
          height: 98px;
          padding: 8px 14px;
          border-radius: 8px;
          border: 1px solid #212938;
          overflow: hidden;

          &.is-selected {
            border-color: $primary-color-pc;
            border-width: 2px;
          }

          .checked-con {
            position: absolute;
            top: 0;
            right: 0;
            width: 44px;
            height: 44px;
            background-image: url('@/assets/images/selected_blue1.png');
            background-size: cover;
            background-position: center;
          }

          .no-checked-con {
            position: absolute;
            top: 6px;
            right: 6px;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background-color: #212938;
          }

          .mini-coupon-card {
            width: 323px;
            pointer-events: none;
            transform: scale(0.74) translate(-19.5%, -19.5%);
            margin: 0;
          }
        }
      }

      .section-title-balance {
        margin-bottom: 8px;
      }
    }

    // 货币选择区域
    .currency-options {
      display: flex;
      gap: 10px;

      .currency-item {
        // flex: 1;
        width: 157.5px;
        height: 46px;
        background: #fff;
        border: none;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 500;
        line-height: 1.5;

        &.active {
          background: $primary-color-pc;
          color: #fff;
          opacity: 1;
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
      min-height: 45px;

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
        grid-template-columns: repeat(2, 1fr);
        gap: 8px;

        .balance-option-container {
          position: relative;
          z-index: 1;
          width: 157.5px;

          .balance-tags {
            position: absolute;
            top: 0;
            left: 0;
            z-index: 2;
            display: flex;
            pointer-events: none; // 修改为none，让点击事件穿透到底层

            .tag {
              display: flex;
              justify-content: center;
              align-items: center;
              height: 16px;
              padding: 0 4px;
              background: linear-gradient(96.2deg, #05f -6.89%, #a353ff 101.52%);
              color: #fff;
              font-size: 10px;
              font-weight: 700;
              text-align: center;
              text-align: left;
              min-width: 58px;
              font-style: italic;
              letter-spacing: 0%;
              text-transform: capitalize;
              line-height: 14px;
              white-space: nowrap;
              border-radius: 8px 0;

              // &.tag-orange {
              //   width: fit-content;
              //   background: url('@/assets/images/tag-orange-background@2x.png') no-repeat left/100%
              //     100%;
              // }
              &.tag-orange {
                width: fit-content;
                background: linear-gradient(96.2deg, #05f -6.89%, #a353ff 101.52%);
                color: #fff;
                font-size: 9px;
              }

              // &.tag-green {
              //   width: fit-content;
              //   background: url('@/assets/images/tag-green-background@2x.png') no-repeat left/100%
              //     100%;
              //   color: #010300;
              // }

              &.tag-green {
                width: fit-content;
                background: linear-gradient(96.2deg, #05f -6.89%, #a353ff 101.52%);
                color: #fff;
                font-size: 9px;
              }

              &.tag-red {
                width: fit-content;
                background: linear-gradient(96.2deg, #05f -6.89%, #a353ff 101.52%);
                color: #fff;
                font-size: 9px;
              }

              // &.tag-blue {
              //   width: fit-content;
              //   background: url('@/assets/images/tag-blue-background@2x.png') no-repeat left/100%
              //     100%;
              // }
              &.tag-blue {
                width: fit-content;
                background: linear-gradient(96.2deg, #05f -6.89%, #a353ff 101.52%);
                color: #fff;
                font-size: 9px;
              }
            }
          }

          .balance-card {
            position: relative;
            z-index: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            width: 157.5px;
            height: 46px;
            background: $bg-dark-17;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            transition: all var(--transition-duration) ease;

            // 添加新的样式类
            &.no-tags-row {
              // margin-top: -8px;
            }

            &:active {
              opacity: var(--active-opacity);
            }

            .balance-value {
              color: $text-white-0;
              font-size: 16px;
              font-weight: 500;
              line-height: 20px;
              transition: color var(--transition-duration) ease;
            }

            .balance-promotion {
              color: $text-white-0;
              font-size: 12px;
              line-height: 14px;
              transition: color var(--transition-duration) ease;
              margin-top: 4px;
            }

            &.active {
              background: $primary-color;
              border: 1px solid $primary-color;
              opacity: 1;

              :deep(.v-option-selected-icon) {
                display: none;
              }
            }
          }
        }

        .info-tooltip {
          position: relative;
          z-index: 1;
          margin: -8px 0 8px;
          padding: 12px;
          background: $bg-dark-4-2;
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
            background: $bg-dark-4-2;
            content: '';
            border-right: 0.5px solid rgb(255 255 255 / 16%);
            border-top: 0.5px solid rgb(255 255 255 / 16%);
            transform: rotate(-45deg);
            margin-left: -6px;
          }

          &[data-position='1']::before {
            left: 15%;
          }

          &[data-position='2']::before {
            left: 50%;
          }

          &[data-position='3']::before {
            left: 85%;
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
              font-size: 10px;
              font-weight: 500;
              line-height: 14px;
              text-align: center;
            }
          }
        }
      }
    }

    .platform-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-top: -10px;
      padding-top: 15px;
      border-top: 0.5px solid rgb(255 255 255 / 40%);
      border-radius: 0;

      .right-part {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .platform-icon {
        width: 24px;
        height: 24px;
        object-fit: contain;
      }

      .platform-text {
        color: #fff;
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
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
      gap: 8px;

      .account-type {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        width: 157.5px;
        height: unset;
        padding: 10px 16px;
        background: $bg-dark-17;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        transition: all var(--transition-duration) ease;

        .option-value {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          gap: 3px;
          padding-bottom: 8px;
          border-bottom: 1px solid rgb(255 255 255 / 10%);
          margin-bottom: 8px;

          .option-logo {
            width: 18px;
          }

          span {
            font-size: 14px;
            font-weight: 500;
            line-height: normal;
            transition: color var(--transition-duration) ease;
          }

          .icon-question {
            width: 13.5px;
            height: 15px;
            margin-left: 2px;
            cursor: pointer;
            transition: opacity var(--transition-duration) ease;
          }
        }

        .option-detail {
          display: flex;
          align-items: center;
          color: $text-gray-2;
          font-size: 10px;
          line-height: 1.5;
          transition: color var(--transition-duration) ease;
          gap: 5px;
          white-space: nowrap;

          .success-icon {
            font-size: 10px;
          }

          &.cross {
            opacity: 0.7;
          }
        }

        &.active {
          background-color: $primary-color;
          border-color: $primary-color;
          opacity: 1;

          :deep(.v-option-selected-icon) {
            display: none;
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

      .icon-tips {
        width: 16px;
        height: 16px;
      }
    }

    // 账户特性说明
    .account-features {
      display: flex;
      justify-content: start;
      align-items: center;
      color: #07b67a;
      font-size: 9px;
      text-align: center;
      margin-bottom: 16px;
      margin-top: 8px;

      .success-icon {
        margin-right: 4px;
        font-size: 12px;
      }
    }

    // Pro特性
    .pro-features {
      display: flex;
      justify-content: start;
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

    // Terms Agreement 部分
    .terms-agreement-section {
      position: relative;
      z-index: 0;

      .terms-agreement-box {
        position: relative;

        .agreement-header {
          position: relative;
          z-index: 2;
          margin-bottom: 8px;

          .terms-checkbox {
            color: #fff;
            font-size: 14px;
            font-weight: 600;

            :deep(.van-checkbox__label) {
              color: #fff;
              font-size: 13px;
              font-weight: 400;
              line-height: 20px;
              margin-left: 4px;
            }

            :deep(.van-checkbox__icon) {
              .van-icon {
                border-color: rgb(255 255 255 / 40%);
                background-color: transparent;
                width: 20px;
                height: 20px;
              }
            }

            :deep(.van-checkbox__icon--checked) {
              .van-icon {
                width: 20px;
                height: 20px;
                color: #fff;
                background-color: $primary-color;
                border-color: $primary-color;
              }
            }
          }
        }

        .terms-items {
          display: flex;
          flex-direction: column;

          .terms-item {
            display: flex;
            align-items: flex-start;
            padding-left: 24px;

            .terms-text {
              flex: 1;
              color: #97a3ba;
              font-size: 12px;
              line-height: 16px;

              .terms-link {
                color: $primary-color;
                text-decoration: underline;
                cursor: pointer;
                transition: color 0.3s ease;

                &:active {
                  opacity: 0.8;
                }
              }
            }
          }
        }

        // 添加顶部标签样式
        &::before {
          content: attr(data-title);
          position: absolute;
          top: -8px;
          left: 12px;
          z-index: 3;
          padding: 0 6px;
          background: $bg-dark-1-3;
          color: $primary-color;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
      }
    }

    // 支付方式选择
    .payment-methods {
      position: relative;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8.5px;
      margin-top: 16px;
      min-height: 60px;

      // 添加loading样式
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

      .payment-method-card {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 8px;
        width: 157.5px;
        height: 53px;
        padding: 12px;
        background: #fff;
        border: none;
        border-radius: 6px;
        color: #000;
        overflow: hidden;

        &.active {
          border: 2px solid $primary-color;
          opacity: 1;

          :deep(.v-option-selected-icon) {
            width: 26px;
            height: 26px;

            .selected-icon-inner {
              background-image: url('@/assets/images/actived-blue.png');
            }
          }
        }

        .payment-icon {
          width: 24px;
          height: 24px;
          border-radius: 50%;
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

        .fpx-icon {
          width: 68px;
          height: 48px;
        }

        .vebson-icon {
          width: 18px;
          height: 18px;
        }

        .jazzcash-icon {
          width: 36px;
          height: 18px;
        }

        .easypaisa-icon {
          width: 22px;
          height: 22px;
        }

        .payment-info-easypaisa-jazzcash {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 162px;
          height: 44px;
          padding: 12px;
          gap: 8px;

          .easypaisa-jazzcash-icon {
            position: absolute;
            top: -85px;
            width: 200px;
          }

          .payment-limit {
            position: absolute;
            bottom: 3px;
            font-size: 10px;
            opacity: 0.8;
          }
        }

        .payment-info-visa {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 162px;
          height: 44px;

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
          width: 162px;
          height: 44px;

          .paypal-icon {
            width: 80px;
            height: 28px;
            object-fit: contain;
          }
        }

        .payment-info-container {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .payment-info {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: #000;
          text-align: center;
          overflow: hidden;

          .payment-name {
            color: #000;
            font-size: 12px;
            font-weight: 500;
            transition: color var(--transition-duration) ease;
            font-style: normal;
            line-height: normal;
            text-transform: capitalize;
          }

          .payment-balance,
          .payment-limit {
            color: #97a3ba;
            font-size: 10px;
            line-height: 14px;
            transition: color var(--transition-duration) ease;
          }
        }
      }
    }
  }

  .currency-section {
    overflow: hidden;

    .section-title {
      justify-content: flex-start !important;
      font-size: 14px;
      font-weight: 600;
      gap: 4px;
      font-style: semibold;
      line-height: 100%;
      letter-spacing: 0%;
      text-transform: capitalize;
    }

    .currency-types {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;

      .currency-type {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 157.5px;
        height: 46px;
        background: $bg-dark-17;
        font-size: 12px;
        font-weight: 500;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        transition: all var(--transition-duration) ease;
        gap: 4px;

        &.active {
          background: $primary-color;
          border: 1px solid $primary-color;
          opacity: 1;
        }

        .flag {
          width: 25.65px;
          height: 13.5px;

          &.us-flag {
            background: url('@/assets/images/us-flag.png') no-repeat center center / cover;
          }
        }
      }

      .platform-icon {
        height: 18px;
      }
    }
  }

  .challenge-type-section {
    .challenge-types {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;

      .challenge-type {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 157.5px;
        height: 46px;
        background: $bg-dark-17;
        font-size: 12px;
        font-weight: 500;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        transition: all var(--transition-duration) ease;
        gap: 4px;

        &.active {
          background: $primary-color;
          border: 1px solid $primary-color;
          opacity: 1;

          :deep(.v-option-selected-icon) {
            display: none;
          }
        }
      }
    }
  }
}

// 优惠券列表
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

.bottom-buttons {
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 999;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100vw;
  height: 78px;
  margin: 0 0 calc(env(safe-area-inset-bottom) + 10px);
  padding: 16px 18px;
  background: #141a24;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;

  .estimated-price {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    flex: 1;
    height: 100%;
    padding: 0 4px;

    .label {
      color: #fff;
      font-size: 10px;
      font-weight: 500;
      line-height: 17px;
    }

    .price {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: $primary-color;

      .price-amounts {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        flex-wrap: wrap;
      }

      .current-price {
        display: flex;
        align-items: baseline;
        color: $primary-color;
        font-size: 24px;
        font-weight: 700;
        line-height: 1;
        flex-wrap: nowrap;

        .dollar {
          font-size: 12px;
        }

        .currency-text {
          font-size: 12px;
          margin-left: 2px;
        }
      }

      .step-label {
        color: #fff;
        font-size: 10px;
        font-weight: 500;

        // opacity: 0.8;
      }

      .original-price {
        margin: 6px 0 0 5px;
        color: #fff;
        font-size: 11px;
        font-weight: 500;
        text-decoration: line-through;
        opacity: 0.6;
        line-height: 1;

        .currency-text {
          margin-left: -2px;
          font-size: 10px;
        }
      }
    }
  }

  .confirm-button {
    width: 188px;
    height: 52px;
    background: linear-gradient(90.01deg, #9cabff 0.01%, #006de1 85.57%);
    color: #fff;
    font-size: 16px;
    font-weight: 500;
    line-height: 17px;
    border-radius: 49px;

    :deep(.van-button__text) {
      font-size: 16px;
      font-weight: 500;
    }
  }
}

.pay-button {
  position: absolute;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%);
  width: 190px;
  height: 50px;
  padding: 0 20px;
  background: $primary-color;
}

.challenge-type.disabled,
.account-type.disabled {
  opacity: 0.6;
  pointer-events: none;
  position: relative;
}

.challenge-type.disabled::after,
.account-type.disabled::after {
  position: absolute;
  inset: 0;
  background: rgb(0 0 0 / 10%);
  content: '';
  pointer-events: none;
}

/* 条款未勾选时的高亮样式（移动端） */
.error-highlight {
  border: 1px solid $error-color !important;
  box-shadow: 0 0 0 2px rgb(255 77 79 / 20%);
  transition:
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}
</style>
