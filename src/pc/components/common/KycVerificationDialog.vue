<template>
  <div class="ignore-pc-kyc-verification-dialog">
    <!-- KYC验证弹窗 - 未完成KYC -->
    <common-dialog
      v-model="isShowNotComplete"
      type="type1"
      :title="t('AFFILIATE.PROMOT.TITLE')"
      :description="t('AFFILIATE.PROMOT.FINISH_KYC_FIRST')"
      :primary-button-text="t('AFFILIATE.PROMOT.GO_TO_KYC')"
      @primary-action="handleGoToKyc"
      custom-class="ignore-pc-kyc-dialog"
    />

    <!-- KYC验证弹窗 - KYC审核中 -->
    <common-dialog
      v-model="isShowUnderReview"
      type="type1"
      :title="t('AFFILIATE.PROMOT.TITLE')"
      :description="t('AFFILIATE.PROMOT.KYC_UNDER_REVIEW')"
      :primary-button-text="t('AFFILIATE.PROMOT.OK')"
      custom-class="ignore-pc-kyc-dialog"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import CommonDialog from '@/pc/components/common/CommonDialog.vue'
import { useUserVerifyStore } from '@/stores/user-verify'

const { t } = useI18n()
const router = useRouter()

// Props
const props = defineProps({
  // KYC完成状态：0-未完成，1-审核中，2-已完成
  kycStatus: {
    type: Number,
    default: 0
  },
  // 控制弹窗是否显示
  visible: {
    type: Boolean,
    default: false
  }
})

// Emits
const emit = defineEmits(['update:visible', 'go-to-kyc'])

// 计算属性：是否显示未完成KYC弹窗
const isShowNotComplete = computed({
  get: () => props.visible && props.kycStatus === 0,
  set: val => {
    if (!val) emit('update:visible', false)
  }
})

// 计算属性：是否显示KYC审核中弹窗
const isShowUnderReview = computed({
  get: () => props.visible && props.kycStatus === 1,
  set: val => {
    if (!val) emit('update:visible', false)
  }
})

// 跳转到KYC页面
const userVerifyStore = useUserVerifyStore()
const handleGoToKyc = () => {
  emit('update:visible', false)
  emit('go-to-kyc')
  // router.push({ name: ROUTES.PC.PROP_TRADER_INFO_PC })
  userVerifyStore.openVerify = true
}

defineOptions({
  name: 'PCKycVerificationDialog'
})
</script>

<style lang="scss">
/* PC端KYC弹窗自定义样式 */
.ignore-pc-kyc-dialog {
  width: 280px !important;
  min-height: 200px !important;
  border-radius: 12px !important;

  &::before {
    border-radius: 12px !important;
  }

  &::after {
    border-radius: 12px !important;

    // background:
    //   linear-gradient(138deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 41%),
    //   linear-gradient(
    //     205deg,
    //     rgb(255 243 23 / 23.5%) -2%,
    //     rgb(255 255 255 / 0%) 48%,
    //     rgb(255 255 255 / 0%) 48%
    //   ),
    //   linear-gradient(179deg, #ffd19f -17%, #fff 45%) !important;
  }

  /* 自定义dialog内容容器 */
  .pc-common-dialog-content {
    display: flex !important;
    flex-direction: column !important;
    padding: 24px 18px 16px !important;
    min-height: 200px !important;
  }

  /* 调整弹窗内容样式 */
  .title {
    flex: 0 0 auto !important;
    color: $primary-color-pc !important;
    font-size: 18px !important;
    font-weight: 700 !important;
    line-height: 22px !important;
    margin-bottom: 16px !important;
  }

  .description {
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    flex: 1 !important;
    padding: 10px 0 !important;
    font-size: 14px !important;
    font-weight: normal !important;
    text-align: center !important;
    line-height: 18px !important;
    white-space: pre-line !important;
    margin-bottom: 20px !important;
    min-height: 60px !important;
  }

  .buttons {
    flex: 0 0 auto !important;
    margin-top: 0 !important;
  }

  .primary-button {
    width: 200px !important;
    height: 36px !important;
    background: linear-gradient(135deg, $primary-color-pc 0%, #d73527 100%) !important;
    font-size: 14px !important;
    border-radius: 18px !important;
    box-shadow: 0 2px 8px rgb(227 87 40 / 25%) !important;

    &:hover {
      background: linear-gradient(135deg, #d73527 0%, #c42f21 100%) !important;
      box-shadow: 0 4px 12px rgb(227 87 40 / 35%) !important;
    }
  }
}
</style>
