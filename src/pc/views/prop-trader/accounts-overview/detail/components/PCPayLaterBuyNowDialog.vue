<template>
  <el-dialog
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    :title="title"
    width="500px"
    destroy-on-close
    center
    :align-center="true"
    custom-class="pc-pay-later-buy-now-dialog"
  >
    <div class="dialog-content">
      <div class="description" v-html="formattedDescription"></div>
      <div class="button-group">
        <el-button type="primary" size="large" @click="handleBuyNow">
          {{ primaryButtonText }}
        </el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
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
    name: ROUTES.PC.ADD_CHALLENGE,
    query
  })

  emit('confirm')
}
</script>

<style lang="scss" scoped>
.dialog-content {
  padding: 20px 0;
  text-align: center;

  .description {
    color: #303133;
    font-size: 16px;
    line-height: 24px;
    margin-bottom: 30px;

    :deep(.dialog-highlight) {
      color: #f15c43;
      font-weight: bold;
    }
  }

  .button-group {
    display: flex;
    justify-content: center;

    .el-button {
      min-width: 120px;
      height: 40px;
      font-size: 16px;
      font-weight: 600;
    }
  }
}
</style>

<style lang="scss">
/* 全局样式 */
.pc-pay-later-buy-now-dialog {
  .el-dialog__header {
    padding: 20px 20px 10px;
    text-align: center;

    .el-dialog__title {
      color: #303133;
      font-size: 22px;
      font-weight: 800;
    }
  }

  .el-dialog__body {
    padding: 10px 20px 30px;
  }

  .el-dialog__header.show-close {
    padding-right: 0 !important;
  }
}
</style>
