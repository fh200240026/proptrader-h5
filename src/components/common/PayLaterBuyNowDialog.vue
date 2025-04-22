<template>
  <common-dialog
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    :title="title"
    :description="formattedDescription"
    :primary-button-text="primaryButtonText"
    :secondary-button-text="secondaryButtonText"
    highlight-color="#F15C43"
    custom-class="pay-later-buy-now-dialog-content"
    @primary-action="handleBuyNow"
    @secondary-action="$emit('cancel')"
  />
</template>

<script setup>
import CommonDialog from './CommonDialog.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { POPUP_CODE } from '@/constants/enums'

const { t } = useI18n()
const router = useRouter()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  // 挑战金额
  challengeAmount: {
    type: [Number, String],
    default: 2000
  },
  // 挑战订单ID
  ftmoChallengeOrderId: {
    type: [Number, String],
    default: 0
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

// 处理文本高亮的方法
const formatHighlightText = text => {
  if (!text) return ''

  // 先处理高亮文本
  const highlightedText = text.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="dialog-highlight">$1</span>'
  )

  // 再处理换行符
  return highlightedText.replace(/\n/g, '<br>')
}

// 标题文本
const title = computed(() => {
  return t('PAY_LATER.PAY_NOW_DIALOG.TITLE')
})

// 描述文本，包含高亮部分
const formattedDescription = computed(() => {
  const rawText = t('PAY_LATER.PAY_NOW_DIALOG.DESCRIPTION', {
    amount: `$${props.challengeAmount?.toLocaleString()}`
  })
  return formatHighlightText(rawText)
})

// 主按钮文本
const primaryButtonText = computed(() => {
  return t('PAY_LATER.PAY_NOW_DIALOG.BUY_NOW')
})

// 次要按钮文本
const secondaryButtonText = computed(() => {
  return ''
})

// 处理Buy Now按钮点击
const handleBuyNow = () => {
  // 准备查询参数
  const query = {
    popupCode: POPUP_CODE.PAY_LATER_ACCOUNT_PAY
  }

  // 只有在ftmoChallengeOrderId有效时才添加到查询参数中
  if (props.ftmoChallengeOrderId !== undefined && props.ftmoChallengeOrderId !== null) {
    query.ftmoChallengeOrderId = props.ftmoChallengeOrderId
  }

  // 跳转到购买挑战页面
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query
  })

  emit('confirm')
}
</script>

<style lang="scss">
/* 移除 scoped，使用全局样式 */
.pay-later-buy-now-dialog-content {
  width: 294px !important;

  .title {
    width: 212px;
    font-size: 22px;
    font-weight: 800;
    line-height: 24px;
  }

  .description {
    width: 256px;
    line-height: 20px;
    margin-bottom: 75px !important;
    max-height: none !important;
  }
}
</style>
