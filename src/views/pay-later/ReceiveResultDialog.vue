<template>
  <div class="receive-result-dialog">
    <van-dialog
      v-model:show="show"
      :title="dialogTitle"
      :showConfirmButton="false"
      :showCancelButton="false"
      :closeOnClickOverlay="false"
      className="result-dialog"
    >
      <div class="dialog-content">
        <div class="result-message">{{ dialogMessage }}</div>
        <div class="result-description">{{ dialogDescription }}</div>

        <div class="action-buttons">
          <div class="primary-button" @click="handlePrimaryAction">
            {{ primaryButtonText }}
          </div>

          <div v-if="showSecondaryButton" class="secondary-button" @click="handleSecondaryAction">
            {{ secondaryButtonText }}
          </div>
        </div>
      </div>
    </van-dialog>
  </div>
</template>

<script setup>
import { usePayLaterStore } from '@/stores/pay-later'
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { t } = useI18n()
const payLaterStore = usePayLaterStore()

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  resultType: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['update:modelValue', 'primary-action', 'secondary-action'])

// 计算属性：对话框是否显示
const show = computed({
  get: () => props.modelValue,
  set: value => emit('update:modelValue', value)
})

// 计算属性：对话框标题
const dialogTitle = computed(() => {
  switch (props.resultType) {
    case payLaterStore.USER_CLAIM_RESULT.SUCCESS:
      return t('PAY_LATER.RESULT_DIALOG.SUCCESS_TITLE')
    case payLaterStore.USER_CLAIM_RESULT.FAIL:
      return t('PAY_LATER.RESULT_DIALOG.FAIL_TITLE')
    case payLaterStore.USER_CLAIM_RESULT.EXISTS:
      return t('PAY_LATER.RESULT_DIALOG.EXISTS_TITLE')
    case payLaterStore.USER_CLAIM_RESULT.SOLD_OUT:
      return t('PAY_LATER.RESULT_DIALOG.SOLD_OUT_TITLE')
    default:
      return ''
  }
})

// 计算属性：对话框消息
const dialogMessage = computed(() => {
  switch (props.resultType) {
    case payLaterStore.USER_CLAIM_RESULT.SUCCESS:
      return t('PAY_LATER.RESULT_DIALOG.SUCCESS_MESSAGE')
    case payLaterStore.USER_CLAIM_RESULT.FAIL:
      return t('PAY_LATER.RESULT_DIALOG.FAIL_MESSAGE')
    case payLaterStore.USER_CLAIM_RESULT.EXISTS:
      return t('PAY_LATER.RESULT_DIALOG.EXISTS_MESSAGE')
    case payLaterStore.USER_CLAIM_RESULT.SOLD_OUT:
      return t('PAY_LATER.RESULT_DIALOG.SOLD_OUT_MESSAGE')
    default:
      return ''
  }
})

// 计算属性：对话框描述
const dialogDescription = computed(() => {
  switch (props.resultType) {
    case payLaterStore.USER_CLAIM_RESULT.SUCCESS:
      return t('PAY_LATER.RESULT_DIALOG.SUCCESS_DESCRIPTION')
    case payLaterStore.USER_CLAIM_RESULT.FAIL:
      return t('PAY_LATER.RESULT_DIALOG.FAIL_DESCRIPTION')
    case payLaterStore.USER_CLAIM_RESULT.EXISTS:
      return t('PAY_LATER.RESULT_DIALOG.EXISTS_DESCRIPTION')
    case payLaterStore.USER_CLAIM_RESULT.SOLD_OUT:
      return t('PAY_LATER.RESULT_DIALOG.SOLD_OUT_DESCRIPTION')
    default:
      return ''
  }
})

// 计算属性：主按钮文本
const primaryButtonText = computed(() => {
  switch (props.resultType) {
    case payLaterStore.USER_CLAIM_RESULT.SUCCESS:
      return t('PAY_LATER.RESULT_DIALOG.GO_TO_ACCOUNT')
    case payLaterStore.USER_CLAIM_RESULT.FAIL:
      return t('PAY_LATER.RESULT_DIALOG.TRY_AGAIN')
    case payLaterStore.USER_CLAIM_RESULT.EXISTS:
      return t('PAY_LATER.RESULT_DIALOG.GO_TO_ACCOUNT')
    case payLaterStore.USER_CLAIM_RESULT.SOLD_OUT:
      return t('PAY_LATER.RESULT_DIALOG.CLOSE')
    default:
      return t('PAY_LATER.RESULT_DIALOG.CLOSE')
  }
})

// 计算属性：是否显示次要按钮
const showSecondaryButton = computed(() => {
  return props.resultType === payLaterStore.USER_CLAIM_RESULT.FAIL
})

// 计算属性：次要按钮文本
const secondaryButtonText = computed(() => {
  return t('PAY_LATER.RESULT_DIALOG.CLOSE')
})

// 主按钮点击事件
const handlePrimaryAction = () => {
  emit('primary-action', props.resultType)
  show.value = false
}

// 次要按钮点击事件
const handleSecondaryAction = () => {
  emit('secondary-action')
  show.value = false
}
</script>

<style lang="scss" scoped>
:deep(.result-dialog) {
  border-radius: 16px;
  overflow: hidden;

  .van-dialog__header {
    padding: 24px 16px 0;
    font-size: 18px;
    font-weight: 600;
    text-align: center;
  }
}

.dialog-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;

  .result-message {
    color: #333;
    font-size: 18px;
    font-weight: 600;
    text-align: center;
    margin-bottom: 8px;
  }

  .result-description {
    color: #666;
    font-size: 14px;
    text-align: center;
    margin-bottom: 24px;
  }

  .action-buttons {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;

    .primary-button {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 44px;
      background-color: #066df1;
      color: white;
      font-size: 16px;
      font-weight: 500;
      border-radius: 22px;
      cursor: pointer;
    }

    .secondary-button {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 44px;
      background-color: #f5f5f5;
      color: #333;
      font-size: 16px;
      font-weight: 500;
      border-radius: 22px;
      cursor: pointer;
    }
  }
}
</style>
