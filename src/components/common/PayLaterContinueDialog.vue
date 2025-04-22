<template>
  <common-dialog
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    :title="title"
    :description="formattedDescription"
    :primary-button-text="primaryButtonText"
    :secondary-button-text="secondaryButtonText"
    :custom-class="'pay-later-continue-dialog-content'"
    highlight-color="#F15C43"
    @primary-action="$emit('confirm')"
    @secondary-action="$emit('cancel')"
    type="'type1'"
  />
</template>

<script setup>
import CommonDialog from './CommonDialog.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  // 挑战金额
  challengeAmount: {
    type: [Number, String],
    default: 2000
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

// 标题文本
const title = computed(() => {
  return t('PAY_LATER.PAY_LATER_CONTINUE_DIALOG.TITLE')
})

// 处理文本高亮的方法
const formatHighlightText = text => {
  return text.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="dialog-highlight">$1</span>'
  )
}

// 描述文本，包含高亮部分
const formattedDescription = computed(() => {
  const rawText = t('PAY_LATER.PAY_LATER_CONTINUE_DIALOG.DESCRIPTION', {
    amount: `$${props.challengeAmount?.toLocaleString()}`
  })
  return formatHighlightText(rawText)
})

// 主按钮文本
const primaryButtonText = computed(() => {
  return t('PAY_LATER.PAY_LATER_CONTINUE_DIALOG.CONTINUE', 'Continue')
})

// 次要按钮文本
const secondaryButtonText = computed(() => {
  return t('PAY_LATER.PAY_LATER_CONTINUE_DIALOG.LEAVE', 'Leave')
})
</script>

<style lang="scss">
.pay-later-continue-dialog-content {
  width: 300px !important;

  .title {
    width: 212px;
    font-size: 22px;
    font-weight: 800;
    line-height: 24px;
  }
}
</style>
