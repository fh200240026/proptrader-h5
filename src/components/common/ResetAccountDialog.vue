<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <div class="reset-account-dialog-content">
        <div class="title">{{ t('RESET_ACCOUNT.RESET_DIALOG.TITLE') }}</div>
        <div class="message">
          <p>{{ dialogMessage }}</p>
          <p class="reset-price">{{ t('RESET_ACCOUNT.RESET_DIALOG.PAY_TEXT', { resetAmount }) }}</p>
        </div>
        <div class="buttons">
          <van-button
            class="btn confirm"
            :loading="loading"
            :disabled="loading"
            @click="handleConfirm"
          >
            {{ t('BUTTONS.CONFIRM') }}
          </van-button>
          <div
            class="btn cancel"
            :class="{ disabled: loading }"
            @click="!loading && handleCancel()"
          >
            {{ t('BUTTONS.CANCEL') }}
          </div>
        </div>
      </div>
    </base-dialog>
  </teleport>
</template>

<script setup>
import BaseDialog from './BaseDialog.vue'
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { t } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  account: {
    type: Object,
    default: null
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

// 根据账户步骤确定弹窗消息
// const dialogMessage = computed(() => {
//   if (!props.account) return ''

//   const rate = `${(props.account.resetPriceRate * 100).toFixed(0)}%`

//   // 根据失败的步骤显示不同的消息
//   if (props.account.step === 2) {
//     // 第二步失败
//     return t('RESET_ACCOUNT.RESET_DIALOG.MESSAGE.STEP_2', { rate })
//   } else {
//     // 第一步失败（一步挑战或两步挑战的第一步）
//     return t('RESET_ACCOUNT.RESET_DIALOG.MESSAGE.STEP_1', { rate })
//   }
// })
const dialogMessage = computed(() => {
  if (!props.account) return ''

  const rate = `${(props.account.resetPriceRate * 100).toFixed(0)}%`
  // 根据失败的步骤显示不同的消息
  if (props.account.step === 2) {
    // 第二步失败
    return t('RESET_ACCOUNT.RESET_DIALOG.MESSAGE.STEP_2', { resetAmount: resetAmount.value })
  } else {
    // 第一步失败（一步挑战或两步挑战的第一步）
    return t('RESET_ACCOUNT.RESET_DIALOG.MESSAGE.STEP_1', { rate })
  }
})

// 复活金额
const resetAmount = computed(() => {
  if (!props.account) return '$0.00'
  return `$${props.account.resetPrice}`
})

const handleCancel = () => {
  emit('cancel')
}

const handleConfirm = () => {
  emit('confirm')
}
</script>

<style lang="scss" scoped>
.reset-account-dialog-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 300px;
  min-height: 300px;
  padding: 20px 16px 16px;
  background: url('@/assets/images/continue-dialog-background@2x.png') 100% no-repeat;
  background-size: 100% 100%;
  opacity: 1;
  transition: opacity 0.3s ease-out;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .title {
    top: 25px;
    width: 200px;
    color: #f15c43;
    font-family: $font-family-sf-black;
    font-size: 22px;
    font-weight: 900;
    text-align: center;
    margin-bottom: 15px;
    flex-shrink: 0;
    line-height: 24px;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
    text-shadow:
      -2px -2px 0 #fff,
      2px -2px 0 #fff,
      -2px 2px 0 #fff,
      2px 2px 0 #fff;
  }

  .message {
    color: $text-black-2;
    font-size: 15px;
    font-weight: 600;
    line-height: 20px;
    text-align: left;

    p {
      margin-bottom: 12px;
    }

    .reset-price {
      color: #f15b44;
      font-size: 16px;
      font-weight: bold;
      text-align: center;
    }
  }

  .buttons {
    display: flex;
    flex-direction: column;
    margin-top: 10px;
    width: 250px;

    .btn {
      width: 100%;
      height: 44px;
      font-family: $font-family-sf-medium;
      font-size: 16px;
      border: none;
      border-radius: 10px;
      transition: opacity 0.2s ease;

      &:active {
        opacity: 0.8;
      }

      &.cancel {
        margin-top: 10px;
        height: auto;
        background: transparent;
        color: $text-gray-3;
        text-align: center;
        cursor: pointer;

        &.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }

      &.confirm {
        background: $primary-color;
        color: $text-white-0;
        font-family: $font-family-sf-bold;
        font-size: 18px;
        font-weight: bold;
      }
    }
  }
}
</style>
