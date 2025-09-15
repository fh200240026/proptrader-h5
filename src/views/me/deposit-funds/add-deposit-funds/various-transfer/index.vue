<template>
  <div class="various-transfer">
    <sub-page-layout :title="t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.TITLE')">
      <div class="various-transfer-content-container" v-pseudo-class:before="'gradient-bg-header'">
        <!-- 币种图标 -->
        <div class="currency-logo">
          <div class="currency-icons">
            <template v-for="icon in currentCurrency?.icons" :key="icon.key">
              <img :class="{ 'fpx-logo': icon.key === 3 }" :src="icon.img" :alt="currencyName" />
            </template>
          </div>
        </div>

        <!-- 转账说明 -->
        <div class="transfer-notice" v-pseudo-class:before="'gradient-border-2'">
          <div class="notice-title">
            {{ t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.HOW_TO_DEPOSIT') }}
          </div>
          <div class="notice-items">
            <div class="notice-item">
              {{ t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.NOTICE_ITEMS.STEP_1') }}
            </div>
            <div class="notice-item">
              {{ t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.NOTICE_ITEMS.STEP_2') }}
            </div>
            <div class="notice-item">
              {{ t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.NOTICE_ITEMS.STEP_3') }}
            </div>
          </div>
        </div>

        <!-- 表单区域 -->
        <div class="form-wrapper">
          <!-- 转账金额 -->
          <div class="amount-wrapper">
            <div class="amount-label">
              <span class="required">*</span>
              {{ t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.AMOUNT.LABEL') }}
              <img
                class="icon-detail"
                src="@/assets/images/icon_tips@2x.png"
                :class="{ disabled: showInfoLoading }"
                @click="showInfoDialog"
              />
            </div>
            <div class="amount-input-wrapper">
              <number-input
                v-model="formData.amount"
                type="number"
                :placeholder="
                  t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.AMOUNT.PLACEHOLDER', {
                    minAmount: minAmount
                  })
                "
                :error="!!amountError"
                :error-message="amountError"
                @input="handleAmountInput"
                @blur="handleAmountValidate"
              />
              <div class="currency-tag">USD</div>
              <!-- <div class="currency-tag">{{ getCurrencyUnit(currentCurrency?.currency) }}</div> -->
              <!-- <div v-if="amountError" class="error-message">{{ amountError }}</div> -->
            </div>
          </div>

          <!-- 汇率和实际金额 -->
          <div class="exchange-info">
            <div class="exchange-rate">
              {{ t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.EXCHANGE_RATE') }}
              <span class="value">{{ exchangeRate }}</span>
            </div>
            <div class="real-amount" v-loading="actualAmountLoading">
              {{ t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.REAL_AMOUNT') }}
              <span class="value" v-if="actualAmount">{{ actualAmount }} {{ currencyUnit }}</span>
              <span class="value" v-else>—{{ currencyUnit }}</span>
            </div>
          </div>
        </div>
        <!-- 金额提示弹窗 -->
        <info-dialog
          v-model="dialogVisible"
          :title="dialogContent.title"
          :message="dialogContent.message"
          :type="dialogConfig.type"
          :height="dialogConfig.height"
        />

        <!-- 数字键盘 -->
        <!-- <number-keyboard
          v-model="formData.amount"
          v-model:show="numKeyboardActive"
          :max-length="10"
          :max-decimal="2"
          :minAmount="minAmount"
          @validate="handleAmountValidate"
          @input="handleAmountInput"
        /> -->
      </div>

      <!-- 提交按钮 -->
      <van-button
        block
        type="primary"
        class="submit-btn"
        :loading="submitLoading"
        :disabled="!canSubmit || submitLoading"
        @click="handleSubmit"
      >
        {{ t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.SUBMIT') }}
      </van-button>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onActivated, onUnmounted } from 'vue'
import { showToast } from 'vant'
import { useRouter, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import InfoDialog from '@/components/common/InfoDialog.vue'
import NumberInput from '@/components/common/NumberInput.vue'
import { ROUTES } from '@/constants/routes'
import { BACK_ORIGIN_IFRAME_KEYS } from '@/constants/texts'
import { FUNDS_OPERATION_TYPE } from '@/constants/enums'
import { useCurrencyTypeStore } from '@/stores/currency-type'
import { useActualAmountStore } from '@/stores/actual-amount'
import { useAppsFlyerStore } from '@/stores/appsFlyer'

import { depositApi } from '@/server/api/deposit'
import { asyncWindowOpen } from '@/utils/window-utils'
import { getCurrencyUnit } from '@/constants/currency-units'

const router = useRouter()
const route = useRoute()
const currencyTypeStore = useCurrencyTypeStore()
const actualAmountStore = useActualAmountStore()
const appsFlyerStore = useAppsFlyerStore()
const { currentCurrency } = storeToRefs(currencyTypeStore)
const { actualAmount, loading: actualAmountLoading } = storeToRefs(actualAmountStore)
const { isApp, packageName } = storeToRefs(appsFlyerStore)
const { t } = useI18n()

// 获取币种信息
const currencyIcon = computed(() => currentCurrency.value?.icon || '')
const currencyName = computed(() => currentCurrency.value?.currencyName || '')
const minAmount = computed(() => currentCurrency.value?.minDepositAmount || 0)
const exchangeRate = computed(() => currentCurrency.value?.exchangeRate || 1)

// 添加货币单位显示的计算属性
const currencyUnit = computed(() => {
  // 获取当前币种的货币单位
  const currentUnit = getCurrencyUnit(currentCurrency.value?.currency)

  // 对于特定应用包名，可能需要特殊处理
  if (isApp.value && packageName.value === 'com.prop.vebson') {
    return 'USD'
  }

  return currentUnit
})

const submitLoading = ref(false)
const amountError = ref('')
const dialogVisible = ref(false)
const showInfoLoading = ref(false)

const DIALOG_CONFIG = {
  amount: {
    type: 'short',
    height: 135
  }
}

const dialogConfig = computed(() => DIALOG_CONFIG.amount)

const dialogContent = computed(() => ({
  title: t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.AMOUNT.LABEL'),
  message: t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.ERRORS.MINIMUM_AMOUNT', {
    minAmount: minAmount.value
  })
}))

const showInfoDialog = async () => {
  if (showInfoLoading.value) return

  try {
    showInfoLoading.value = true
    dialogVisible.value = true
  } finally {
    showInfoLoading.value = false
  }
}

// 表单数据
const formData = reactive({
  amount: ''
})

// 是否可提交
const canSubmit = computed(() => {
  const amount = parseFloat(formData.amount)
  return amount >= minAmount.value
})

// 验证表单
const validateForm = () => {
  let isValid = true

  if (!formData.amount) {
    amountError.value = t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.ERRORS.AMOUNT_REQUIRED')
    isValid = false
  } else {
    const amount = parseFloat(formData.amount)
    if (amount < minAmount.value) {
      amountError.value = t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.ERRORS.MINIMUM_AMOUNT', {
        minAmount: minAmount.value
      })
      isValid = false
    }
  }

  return isValid
}

// 提交
const handleSubmit = async () => {
  if (!validateForm()) return
  if (submitLoading.value) return

  try {
    submitLoading.value = true
    const response = await depositApi({
      currency: currentCurrency.value?.currency,
      usdtAmount: parseFloat(formData.amount)
    })

    if (response.data.type === 0 && response.data.payLink) {
      // 如果是链接类型，使用asyncWindowOpen打开支付链接
      if (!response.data.payLink) {
        throw new Error('Payment link not found')
      }
      window.open(response.data.payLink, '_blank')
      // if (
      //   currentCurrency.value?.currency === 3 ||
      //   currentCurrency.value?.currency === 14 ||
      //   currentCurrency.value?.currency === 15 ||
      //   currentCurrency.value?.currency === 16 ||
      //   currentCurrency.value?.currency === 17 ||
      //   currentCurrency.value?.currency === 18
      // ) {
      //   window.open(response.data.payLink, '_blank')
      //   return
      // }
      // router.push({
      //   name: ROUTES.ORIGIN_IFRAME,
      //   query: {
      //     title: t('ORIGIN_IFRAME.PAY'),
      //     key: BACK_ORIGIN_IFRAME_KEYS.PAY,
      //     link: response.data.payLink ? encodeURIComponent(response.data.payLink) : ''
      //   }
      // })
    } else if (response.data.type === 1 && response.data.html) {
      // 如果是HTML类型，创建一个新的div来显示HTML内容
      const div = document.createElement('div')
      div.innerHTML = response.data.html
      document.body.appendChild(div)
      router.back()
    }

    showToast(t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.SUCCESS'))
  } catch (error) {
    showToast(error.message || t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.FAILED'))
  } finally {
    submitLoading.value = false
  }
}

// 移除数字键盘相关逻辑
// const { numKeyboardActive, activeTranslateY, handleInputClick, reset } = useNumberKeyboard({
//   extraPadding: 180,
//   forceUp: true
// })

// 处理金额输入
const handleAmountInput = async event => {
  // 从事件对象中获取输入值
  const amount = event.target ? event.target.value : event
  console.log('amount: ', amount)
  // 如果金额为空，直接重置实际金额
  if (!amount) {
    actualAmountStore.resetState()
    return
  }

  // 发起请求获取实际金额
  try {
    await actualAmountStore.fetchActualAmount({
      currency: currentCurrency.value?.currency,
      amount: parseFloat(amount),
      type: FUNDS_OPERATION_TYPE.DEPOSIT
    })
  } catch (error) {
    actualAmountStore.resetState()
  }
}

// 处理金额校验
const handleAmountValidate = event => {
  // 从事件对象中获取输入值，或者直接使用当前表单数据
  const amount = event.target ? event.target.value : formData.amount
  if (amount && parseFloat(amount) < minAmount.value) {
    amountError.value = t('ADD_DEPOSIT_FUNDS.VARIOUS_TRANSFER.ERRORS.MINIMUM_AMOUNT', {
      minAmount: minAmount.value
    })
  } else {
    amountError.value = ''
  }
}

// 组件卸载时重置状态
onUnmounted(() => {
  actualAmountStore.resetState()
  // reset() // 移除数字键盘重置逻辑
})
</script>

<style lang="scss" scoped>
.various-transfer {
  height: 100%;
  background: $bg-dark-1;
  overflow: hidden;

  .various-transfer-content-container {
    position: relative;
    z-index: 1;
    margin: 10px 20px 25px;
    padding: 20px 8px;
    min-height: calc(100% - var(--van-nav-bar-height) - 25px);
    background: $bg-dark-4;
    border-radius: 12px;
    transition: transform 0.3s ease-out;

    // 移除键盘激活时的样式
    // &.keyboard-active {
    //   transform: translateY(v-bind('`${-activeTranslateY}px`'));
    // }

    .currency-logo {
      display: flex;
      justify-content: center;
      margin: 5px 0 25px;

      .currency-icons {
        display: flex;
        gap: 12px;
        align-items: center;

        img {
          width: 90px;
          height: 90px;
          object-fit: contain;
        }

        .fpx-logo {
          width: 120px;
          height: 90px;
          object-fit: contain;
        }
      }
    }

    .transfer-notice {
      padding: 16px;
      margin-bottom: 20px;
      background: rgb(255 255 255 / 10%);
      color: $text-white-0;
      border-radius: 12px;
      text-align: left;

      .notice-title {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 12px;
      }

      .notice-items {
        .notice-item {
          font-size: 13px;
          line-height: 20px;
        }
      }
    }

    .form-wrapper {
      .amount-wrapper {
        position: relative;
        margin-bottom: 20px;

        .amount-label {
          display: flex;
          align-items: center;
          margin: 0 0 8px 6px;
          color: $text-white-0;
          font-size: 14px;

          .required {
            color: $primary-color;
            margin-right: 4px;
          }

          .icon-detail {
            width: 16px;
            height: 16px;
            margin-left: 7px;
            cursor: pointer;

            &.disabled {
              opacity: 0.5;
              pointer-events: none;
            }
          }
        }

        .amount-input-wrapper {
          display: flex;
          gap: 8px;

          .currency-tag {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 80px;
            height: 44px;
            background: $bg-white-0;
            color: $primary-color;
            font-size: 14px;
            border-radius: 8px;
          }
        }

        .error-message {
          position: absolute;
          bottom: -20px;
          left: 5px;
          color: $error-color;
          font-size: 12px;
          white-space: nowrap;
        }
      }

      .exchange-info {
        // margin-top: 16px;

        .exchange-rate,
        .real-amount {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 44px;
          padding: 0 16px;
          margin-bottom: 20px;
          background: rgb(255 255 255 / 10%);
          color: $text-white-0;
          font-size: 14px;
          border-radius: 8px;

          &:last-child {
            margin-bottom: 0;
          }

          .value {
            // color: $primary-color;
            color: $text-white-0;
            font-family: $font-family-bold;
          }
        }
      }
    }
  }

  .submit-btn {
    width: calc(100% - 40px);
    margin: 25px 20px;
    border-radius: 10px;
  }
}
</style>
