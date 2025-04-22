<template>
  <CommonDialog
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    :title="dialogTitle"
    :title-class="resultClass"
    :description="dialogDescription"
    :primary-button-text="primaryButtonText"
    :secondary-button-text="secondaryButtonText"
    :highlight-color="'#FF6060'"
    @primary-action="handlePrimaryAction"
    @secondary-action="handleSecondaryAction"
  />
</template>

<script setup>
import { usePayLaterStore } from '@/stores/pay-later'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { computed } from 'vue'
import CommonDialog from '@/components/common/CommonDialog.vue'
import { ROUTES } from '@/constants/routes'

const { t } = useI18n()
const router = useRouter()
const payLaterStore = usePayLaterStore()

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  resultType: {
    type: Number,
    default: 0
  },
  selectedAccountSize: {
    type: Number,
    default: 2000
  }
})

const emit = defineEmits(['update:modelValue', 'primary-action', 'secondary-action'])

// 处理描述文本的方法
const formatDescriptionText = text => {
  return text
    .replace(
      /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
      '<span class="dialog-highlight">$1</span>'
    )
    .replace(/\[\[tip\]\](.*?)\[\[\/tip\]\]/g, '<span class="dialog-tip">$1</span>')
    .replace(/\n/g, '<br>')
}

// 使用Map对象集中管理所有弹窗配置
const dialogConfigMap = computed(() => ({
  [payLaterStore.USER_CLAIM_RESULT.SUCCESS]: {
    resultClass: 'congratulations',
    title: t('PAY_LATER.RESULT_DIALOG.CONGRATULATIONS'),
    description: formatDescriptionText(t('PAY_LATER.RESULT_DIALOG.SUCCESS_DESCRIPTION')),
    primaryButtonText: t('PAY_LATER.RESULT_DIALOG.CHECK_IT_NOW'),
    secondaryButtonText: t('PAY_LATER.RESULT_DIALOG.LATER'),
    onPrimaryAction: () => {
      router.push({ name: ROUTES.ACCOUNT })
    }
  },
  [payLaterStore.USER_CLAIM_RESULT.EXISTS]: {
    resultClass: 'sorry',
    title: t('PAY_LATER.RESULT_DIALOG.SORRY'),
    description: formatDescriptionText(
      t('PAY_LATER.RESULT_DIALOG.EXISTS_DESCRIPTION', {
        accountSize: `$${props?.selectedAccountSize?.toLocaleString()}`
      })
    ),
    primaryButtonText: t('PAY_LATER.RESULT_DIALOG.CHALLENGE_NOW'),
    secondaryButtonText: t('PAY_LATER.RESULT_DIALOG.LATER'),
    onPrimaryAction: () => {
      router.push({ name: ROUTES.ACCOUNT })
    }
  },
  [payLaterStore.USER_CLAIM_RESULT.SOLD_OUT]: {
    resultClass: 'sorry',
    title: t('PAY_LATER.RESULT_DIALOG.SORRY'),
    description: formatDescriptionText(t('PAY_LATER.RESULT_DIALOG.SOLD_OUT_DESCRIPTION')),
    primaryButtonText: t('PAY_LATER.RESULT_DIALOG.CLOSE'),
    onPrimaryAction: () => {}
  },
  [payLaterStore.USER_CLAIM_RESULT.FAIL]: {
    resultClass: 'failed',
    title: t('PAY_LATER.RESULT_DIALOG.FAILED'),
    description: formatDescriptionText(t('PAY_LATER.RESULT_DIALOG.FAIL_DESCRIPTION')),
    primaryButtonText: t('PAY_LATER.RESULT_DIALOG.TRY_AGAIN'),
    secondaryButtonText: t('PAY_LATER.RESULT_DIALOG.CLOSE'),
    onPrimaryAction: () => {}
  }
}))

// 获取当前弹窗配置
const currentDialogConfig = computed(() => {
  // 如果配置中没有对应的类型，返回默认配置（失败状态）
  return (
    dialogConfigMap.value[props.resultType] ||
    dialogConfigMap.value[payLaterStore.USER_CLAIM_RESULT.FAIL]
  )
})

// 根据结果类型获取样式类名
const resultClass = computed(() => currentDialogConfig.value.resultClass)

// 根据结果类型获取标题
const dialogTitle = computed(() => currentDialogConfig.value.title)

// 根据结果类型获取描述文本
const dialogDescription = computed(() => currentDialogConfig.value.description)

// 根据结果类型获取主按钮文本
const primaryButtonText = computed(() => currentDialogConfig.value.primaryButtonText)

// 根据结果类型获取次要按钮文本
const secondaryButtonText = computed(() => currentDialogConfig.value.secondaryButtonText)

// 主按钮点击事件
const handlePrimaryAction = () => {
  const config = currentDialogConfig.value
  if (config.onPrimaryAction) {
    config.onPrimaryAction()
  }
  emit('primary-action', props.resultType)
}

// 次要按钮点击事件
const handleSecondaryAction = () => {
  emit('secondary-action', props.resultType)
}
</script>

<style lang="scss"></style>
