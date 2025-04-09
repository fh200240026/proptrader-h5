<template>
  <CommonDialog
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    :title="title"
    :title-class="resultClass"
    :description="description"
    :primary-button-text="primaryButtonText"
    :secondary-button-text="secondaryButtonText"
    @primary-action="handlePrimaryAction"
    @secondary-action="handleSecondaryAction"
  />
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import CommonDialog from '@/components/common/CommonDialog.vue'
import { USER_GIVE_RESULT } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'

const { t } = useI18n()
const router = useRouter()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  // 结果类型：成功、失败、促销
  resultType: {
    type: Number,
    required: true,
    validator: value => Object.values(USER_GIVE_RESULT).includes(value)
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
  [USER_GIVE_RESULT.SUCCESS]: {
    resultClass: 'congratulations',
    title: t('FREE_ACCOUNT.RESULT_DIALOG.CONGRATULATIONS'),
    description: formatDescriptionText(t('FREE_ACCOUNT.RESULT_DIALOG.SUCCESS_DESCRIPTION')),
    primaryButtonText: t('FREE_ACCOUNT.RESULT_DIALOG.CHECK_IT_NOW'),
    secondaryButtonText: t('FREE_ACCOUNT.RESULT_DIALOG.LATER'),
    onPrimaryAction: () => {
      router.push({ name: ROUTES.ACCOUNT })
    }
  },
  [USER_GIVE_RESULT.ALREADY_EXIST]: {
    resultClass: 'promot',
    title: t('FREE_ACCOUNT.RESULT_DIALOG.PROMOT'),
    description: t('FREE_ACCOUNT.RESULT_DIALOG.ALREADY_EXIST_DESCRIPTION'),
    primaryButtonText: t('FREE_ACCOUNT.RESULT_DIALOG.CHALLENGE_NOW'),
    secondaryButtonText: t('FREE_ACCOUNT.RESULT_DIALOG.LATER'),
    onPrimaryAction: () => {
      router.push({ name: ROUTES.ACCOUNT })
    }
  },
  [USER_GIVE_RESULT.SOLD_OUT]: {
    resultClass: 'sorry',
    title: t('FREE_ACCOUNT.RESULT_DIALOG.SORRY'),
    description: t('FREE_ACCOUNT.RESULT_DIALOG.SOLD_OUT_DESCRIPTION'),
    primaryButtonText: t('FREE_ACCOUNT.RESULT_DIALOG.INVITE_FRIEND'),
    onPrimaryAction: () => {}
  },
  [USER_GIVE_RESULT.FAIL]: {
    resultClass: 'failed',
    title: t('FREE_ACCOUNT.RESULT_DIALOG.FAILED'),
    description: t('FREE_ACCOUNT.RESULT_DIALOG.FAIL_DESCRIPTION'),
    primaryButtonText: t('FREE_ACCOUNT.RESULT_DIALOG.LATER'),
    onPrimaryAction: () => {}
  }
}))

// 获取当前弹窗配置
const currentDialogConfig = computed(() => {
  // 如果配置中没有对应的类型，返回默认配置（失败状态）
  return dialogConfigMap.value[props.resultType] || dialogConfigMap.value[USER_GIVE_RESULT.FAIL]
})

// 根据结果类型获取样式类名
const resultClass = computed(() => currentDialogConfig.value.resultClass)

// 根据结果类型获取标题
const title = computed(() => currentDialogConfig.value.title)

// 根据结果类型获取描述文本
const description = computed(() => currentDialogConfig.value.description)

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

<style lang="scss" scoped></style>
