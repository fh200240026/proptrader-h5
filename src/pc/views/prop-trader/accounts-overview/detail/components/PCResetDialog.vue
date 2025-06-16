<template>
  <el-dialog
    :model-value="visible"
    @update:model-value="$emit('update:visible', $event)"
    :title="t('RESET_ACCOUNT.RESET_DIALOG.TITLE')"
    width="400px"
    :before-close="handleClose"
    center
    :align-center="true"
  >
    <div class="reset-dialog-content">
      <div class="message">
        <p>{{ dialogMessage }}</p>
        <p class="reset-price">{{ t('RESET_ACCOUNT.RESET_DIALOG.PAY_TEXT', { resetAmount }) }}</p>
      </div>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleCancel" :disabled="loading">
          {{ t('BUTTONS.CANCEL') }}
        </el-button>
        <el-button type="primary" @click="handleConfirm" :loading="loading">
          {{ t('BUTTONS.CONFIRM') }}
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { t } = useI18n()

const props = defineProps({
  visible: {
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

const emit = defineEmits(['update:visible', 'confirm', 'cancel'])

// 根据账户步骤确定弹窗消息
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

const handleClose = () => {
  if (!props.loading) {
    emit('update:visible', false)
  }
}

const handleCancel = () => {
  if (!props.loading) {
    emit('cancel')
    emit('update:visible', false)
  }
}

const handleConfirm = () => {
  emit('confirm')
}
</script>

<style lang="scss" scoped>
.reset-dialog-content {
  padding: 20px 0;
  text-align: center;

  .message {
    color: #606266;
    font-size: 14px;
    line-height: 1.5;

    p {
      margin-bottom: 12px;
    }

    .reset-price {
      color: #f56c6c;
      font-size: 16px;
      font-weight: bold;
      text-align: center;
    }
  }
}

.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 20px;
}
</style>
