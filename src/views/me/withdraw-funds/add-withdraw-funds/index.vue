<template>
  <div class="add-withdraw-funds">
    <sub-page-layout :title="t('ADD_WITHDRAW_FUNDS.TITLE')">
      <div
        class="add-withdraw-funds-content-container"
        v-pseudo-class:before="'gradient-bg-header'"
        :class="{ 'keyboard-active': numKeyboardActive }"
      >
        <!-- 账户 -->
        <div class="form-wrapper">
          <div class="account-wrapper">
            <div class="account-label">
              <span class="required">*</span>
              {{ t('ADD_WITHDRAW_FUNDS.ACCOUNT.LABEL') }}
            </div>
            <div class="account-input" @click="showAccountSheet = true">
              <span v-if="selectedAccount">{{
                selectedAccount.usdtUrl || selectedAccount.accountNo
              }}</span>
              <span v-else class="placeholder">{{
                t('ADD_WITHDRAW_FUNDS.ACCOUNT.PLACEHOLDER')
              }}</span>
              <van-icon name="arrow-down" color="#fff" size="14" />
            </div>
          </div>

          <!-- 金额输入 -->
          <div class="amount-wrapper">
            <div class="amount-label">
              <span class="required">*</span>
              {{ t('ADD_WITHDRAW_FUNDS.AMOUNT.LABEL') }}
            </div>
            <div class="amount-input-wrapper">
              <number-input
                v-model="formData.amount"
                :placeholder="t('ADD_WITHDRAW_FUNDS.AMOUNT.PLACEHOLDER')"
                :error="!!amountError"
                :error-message="amountError"
                :is-active="numKeyboardActive"
                @click="handleInputClick"
              />
              <div class="currency-tag">{{ getCurrencyUnit(selectedAccount?.currency) }}</div>
            </div>

            <!-- <div v-if="amountError" class="error-message">{{ amountError }}</div> -->
          </div>

          <!-- 汇率和实际金额 -->
          <div class="exchange-info">
            <div class="exchange-rate">
              {{ t('ADD_WITHDRAW_FUNDS.EXCHANGE_RATE') }}
              <span class="value">{{ exchangeRate }}</span>
            </div>
            <div class="real-amount" v-loading="actualAmountLoading">
              {{ t('ADD_WITHDRAW_FUNDS.REAL_AMOUNT') }}
              <span class="value" v-if="actualAmount"
                >{{ actualAmount }} {{ getCurrencyUnit(selectedAccount?.currency) }}</span
              >
              <span class="value" v-else>--{{ getCurrencyUnit(selectedAccount?.currency) }}</span>
            </div>
          </div>
        </div>

        <!-- 数字键盘 -->
        <number-keyboard
          v-model="formData.amount"
          v-model:show="numKeyboardActive"
          :max-length="10"
          :max-decimal="2"
          @validate="handleAmountValidate"
          @input="handleAmountInput"
        />

        <!-- 提现手续费提示 -->
        <div v-if="withdrawFee > 0" class="withdraw-fee-tip">
          {{ t('ADD_WITHDRAW_FUNDS.WITHDRAW_FEE', { withdrawFee }) }}
        </div>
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
        {{ t('ADD_WITHDRAW_FUNDS.SUBMIT') }}
      </van-button>
    </sub-page-layout>

    <!-- 账户选择弹窗 -->
    <bottom-action-sheet v-model="showAccountSheet" :title="t('ADD_WITHDRAW_FUNDS.ACCOUNT.LABEL')">
      <template #default>
        <div class="account-list">
          <div
            v-for="account in withdrawAccountList"
            :key="account.id"
            class="account-item"
            :class="{ active: selectedAccount?.id === account.id }"
            @click="handleAccountSelect(account)"
          >
            <div class="account-info">
              <div v-if="account.type === 1" class="account-info-item">
                <p class="account-type">{{ account.typeStr }}</p>
                <p class="account-bank-name">{{ account.bankName }}</p>
              </div>
              <div v-else class="account-info-item">
                <p class="account-type">{{ account.typeStr }}</p>
              </div>
            </div>
            <div class="account-number">
              <p v-if="account.type === 1">{{ account.accountNo }}</p>
              <p v-else>{{ account.usdtUrl }}</p>
            </div>
          </div>
        </div>
      </template>
    </bottom-action-sheet>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { showToast } from 'vant'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import NumberKeyboard from '@/components/common/NumberKeyboard.vue'
import NumberInput from '@/components/common/NumberInput.vue'
import { useI18n } from 'vue-i18n'
import { FUNDS_OPERATION_TYPE } from '@/constants/enums'
import { useActualAmountStore } from '@/stores/actual-amount'
import { useWithdrawAccountFilterListStore } from '@/stores/withdraw-account-filter-list'
import { useNumberKeyboard } from '@/composables/useNumberKeyboard'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import { withdrawFundsApi } from '@/server/api/withdraw-funds'
import { getWithdrawalFeeApi } from '@/server/api/withdraw-fee'
import { getCurrencyUnit } from '@/constants/currency-units'

const router = useRouter()
const actualAmountStore = useActualAmountStore()
const { actualAmount, loading: actualAmountLoading } = storeToRefs(actualAmountStore)
const { t } = useI18n()

const withdrawAccountFilterListStore = useWithdrawAccountFilterListStore()
const { withdrawAccountList } = storeToRefs(withdrawAccountFilterListStore)

const exchangeRate = ref(1)
const submitLoading = ref(false)
const amountError = ref('')
const withdrawFee = ref(0)

// 表单数据
const formData = reactive({
  amount: ''
})

// 是否可提交
const canSubmit = computed(() => {
  return !!formData.amount && !!selectedAccount.value
})

// 验证表单
const validateForm = () => {
  let isValid = true

  if (!formData.amount) {
    amountError.value = t('ADD_WITHDRAW_FUNDS.ERRORS.AMOUNT_REQUIRED')
    isValid = false
  }

  return isValid
}

// 提交
const handleSubmit = async () => {
  if (!validateForm()) return
  if (submitLoading.value) return

  try {
    submitLoading.value = true
    await withdrawFundsApi({
      withdrawAccountId: selectedAccount.value.id,
      usdtAmount: parseFloat(formData.amount),
      currency: selectedAccount.value.currency
    })

    showToast(t('ADD_WITHDRAW_FUNDS.SUCCESS'))
    router.back()
  } catch (error) {
    showToast(error.message || t('ADD_WITHDRAW_FUNDS.FAILED'))
  } finally {
    submitLoading.value = false
  }
}

// 使用数字键盘组合式函数
const { numKeyboardActive, activeTranslateY, handleInputClick, reset } = useNumberKeyboard({
  extraPadding: 180,
  forceUp: true
})

// 处理金额输入
const handleAmountInput = async amount => {
  // 如果金额为空，直接重置实际金额并显示提示
  if (!amount) {
    actualAmountStore.resetState()
    amountError.value = t('ADD_WITHDRAW_FUNDS.ERRORS.PLEASE_SELECT_CURRENCY')
    return
  }

  // 清除错误提示
  amountError.value = ''

  // 发起请求获取实际金额
  try {
    await actualAmountStore.fetchActualAmount({
      amount: parseFloat(amount),
      type: FUNDS_OPERATION_TYPE.WITHDRAW,
      currency: selectedAccount.value?.currency || 0
    })
  } catch (error) {
    actualAmountStore.resetState()
  }
}

// 处理金额校验
const handleAmountValidate = amount => {
  if (!amount) {
    amountError.value = t('ADD_WITHDRAW_FUNDS.ERRORS.PLEASE_SELECT_CURRENCY')
  } else {
    amountError.value = ''
  }
}

// 账户选择相关
const showAccountSheet = ref(false)
const selectedAccount = ref(null)

// 获取账户列表
onMounted(async () => {
  try {
    await withdrawAccountFilterListStore.fetchWithdrawAccountList()
    // 获取提现手续费
    try {
      const { data } = await getWithdrawalFeeApi()
      withdrawFee.value = data?.fee ?? 0
    } catch (error) {
      withdrawFee.value = 0
    }
  } catch (error) {
    console.error('Error fetching withdraw account list:', error)
  }
  reset()
})

// 处理账户选择
const handleAccountSelect = async account => {
  selectedAccount.value = account
  exchangeRate.value = account.exchangeRate
  showAccountSheet.value = false

  // 如果已有金额输入，则重新获取实际金额
  if (formData.amount) {
    try {
      await actualAmountStore.fetchActualAmount({
        amount: parseFloat(formData.amount),
        type: FUNDS_OPERATION_TYPE.WITHDRAW,
        currency: account.currency || 0
      })
    } catch (error) {
      actualAmountStore.resetState()
    }
  }
}
</script>

<style lang="scss" scoped>
.add-withdraw-funds {
  height: 100%;
  background: $bg-dark-1;
  overflow: hidden;

  .add-withdraw-funds-content-container {
    position: relative;
    z-index: 1;
    margin: 10px 20px 25px;
    padding: 20px 8px;
    min-height: calc(100% - var(--van-nav-bar-height) - 60px);
    background: $bg-dark-4;
    border-radius: 12px;
    transition: transform 0.3s ease-out;

    &.keyboard-active {
      transform: translateY(v-bind('`${-activeTranslateY}px`'));
    }

    .form-wrapper {
      .account-wrapper {
        margin-bottom: 20px;

        .account-label {
          display: flex;
          align-items: center;
          margin: 0 0 8px 6px;
          color: $text-white-0;
          font-size: 14px;

          .required {
            color: $primary-color;
            margin-right: 4px;
          }
        }

        .account-input {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 44px;
          padding: 0 16px;
          background: rgb(255 255 255 / 10%);
          color: $text-white-0;
          font-family: $font-family-bold;
          font-size: 14px;
          border-radius: 8px;

          .placeholder {
            color: $text-gray-1;
            font-size: 13px;
          }
        }
      }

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
            font-size: 12px;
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

.withdraw-fee-tip {
  margin: 12px 0 0;
  padding: 12px;

  // border: 1px solid $error-color;
  border-radius: 8px;

  // background: rgb(255 77 79 / 8%);
  color: $error-color;
  font-size: 12px;
  line-height: 18px;
}

.account-list {
  .account-item {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 14px 16px;
    cursor: pointer;

    &:not(:last-child)::after {
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 335px;
      height: 1px;
      background: $text-gray-2;
      content: '';
      transform: translateX(-50%) scaleY(0.5);
    }

    &.active,
    &:active {
      .account-info {
        .account-info-item {
          .account-type {
            background: rgba($primary-color, 0.1);
            color: $primary-color;
          }

          .account-bank-name {
            color: $primary-color;
          }
        }
      }

      .account-number {
        p {
          color: $primary-color;
        }
      }
    }

    .account-info {
      display: flex;

      .account-info-item {
        display: flex;
        margin: 4px 0;
        color: $text-gray-1;
        font-size: 12px;
        line-height: 21px;

        .account-type {
          padding: 0 8px;
          background: $text-gray-4;
          color: $text-gray-3;
          font-size: 12px;
        }

        .account-bank-name {
          margin-left: 4px;
          color: $text-black-1;
          font-size: 12px;
        }
      }
    }

    .account-number {
      p {
        color: $text-black-3;
        font-family: $font-family-bold;
        font-size: 16px;
        line-height: 21px;
      }
    }
  }
}

// .custom-input {
//   display: flex;
//   align-items: center;
//   height: 100%;

//   .input-text {
//     color: $text-white-0;
//     font-family: $font-family-bold;
//     font-size: 14px;
//   }

//   .cursor-blink {
//     display: inline-block;
//     width: 2px;
//     height: 18px;
//     margin-left: 2px;
//     background-color: $text-white-0;
//     animation: blink 1s infinite;
//   }
// }

// @keyframes blink {
//   0%,
//   100% {
//     opacity: 1;
//   }

//   50% {
//     opacity: 0;
//   }
// }
</style>
