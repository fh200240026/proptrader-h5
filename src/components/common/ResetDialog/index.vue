<template>
  <!-- 动态组件根据账户类型渲染对应的重置弹窗 -->
  <component
    :is="currentDialogComponent"
    v-model="dialogVisible"
    :account="account"
    :loading="loading"
    :recommend-list="recommendListData"
    :recommend-loading="recommendLoading"
    @confirm="handleConfirm"
    @cancel="handleCancel"
  />
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { ACCOUNT_TYPE_METHOD, ACCOUNT_TASK_STATE } from '@/constants/enums'
import { useResetRecommendListStore } from '@/stores/reset-recommend-list'
import ResetAccountDialog from './ResetAccountDialog.vue'
import FreeAccountResetDialog from './ResetDialogFreeAccount.vue'
import ResetAccountDialogSkipStep from './ResetAccountDialogSkipStep.vue'
import ResetDialogFreeAccountSkipStep from './ResetDialogFreeAccountSkipStep.vue'
import ResetAccountDialogLowestPrice from './ResetAccountDialogLowestPrice.vue'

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

// 使用推荐产品Store
const resetRecommendStore = useResetRecommendListStore()
const { recommendListData, loading: recommendLoading } = storeToRefs(resetRecommendStore)

// 判断是否为第二阶段失败的账户
const isStep2Failed = computed(() => {
  //   return props.account?.step === 2
  //   return props.account?.step === 2 && props.account?.taskState === ACCOUNT_TASK_STATE.FAILED
  return props.account?.step === 2 || props.account?.step === 3
})

// 判断是否为最低价格挑战（无法优惠，需要引导重新挑战）
const isLowestPriceChallenge = computed(() => {
  const account = props.account
  if (!account) return false

  // 付费 1000 1-step 或 付费 2000 2-step 的最低价格挑战
  const is1Step1000 = account.challengeType === 1 && account.balance === 1000
  const is2Step2000 = account.challengeType === 0 && account.balance === 2000

  return is1Step1000 || is2Step2000
})

// 根据账户类型和失败阶段动态计算组件
const currentDialogComponent = computed(() => {
  const isFreeAccount = props.account?.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT
  const isSkipStep = isStep2Failed.value
  const isLowestPrice = isLowestPriceChallenge.value

  console.log('isFreeAccount: ', isFreeAccount)
  console.log('isSkipStep: ', isSkipStep)
  console.log('isLowestPrice: ', isLowestPrice)
  console.log('recommendListData: ', recommendListData.value)
  console.log('recommendLoading: ', recommendLoading.value)

  // 优先级判断逻辑调整：
  // 1. 最低价格挑战且第二阶段失败 -> 跳过阶段弹窗
  // 2. 最低价格挑战且第一阶段失败 -> 最低价格专用弹窗
  // 3. 其他情况按原逻辑处理

  if (isFreeAccount) {
    return isSkipStep ? ResetDialogFreeAccountSkipStep : FreeAccountResetDialog
  } else {
    // 最低价格挑战的处理
    if (isLowestPrice) {
      // 如果是第二阶段失败，使用跳过阶段弹窗
      if (isSkipStep) {
        return ResetAccountDialogSkipStep
      } else {
        // 第一阶段失败，使用最低价格专用弹窗
        return ResetAccountDialogLowestPrice
      }
    }

    // 非最低价格挑战的常规处理
    return isSkipStep ? ResetAccountDialogSkipStep : ResetAccountDialog
  }
})

// 处理确认事件
const handleConfirm = () => {
  emit('confirm')
}

// 处理取消事件
const handleCancel = () => {
  emit('cancel')
}

// 监听弹窗显示状态变化
const dialogVisible = computed({
  get: () => props.modelValue,
  set: value => {
    emit('update:modelValue', value)
  }
})

// 监听account变化，确保账户更新后也能获取推荐产品
watch(
  () => props.account,
  newAccount => {
    console.log('watch props.account changed:', newAccount)
    if (props.modelValue && newAccount?.currentStepLogin) {
      console.log('账户更新，重新获取推荐产品列表，login:', newAccount.currentStepLogin)
      resetRecommendStore.fetchResetRecommendList(newAccount.currentStepLogin)
    }
  },
  { immediate: true }
)
</script>
