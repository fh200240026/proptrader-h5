<template>
  <div class="kyc-verification-dialog">
    <!-- KYC验证弹窗 - 未完成KYC -->
    <common-dialog
      v-model="isShowNotComplete"
      type="type1"
      :title="t('AFFILIATE.PROMOT.TITLE')"
      :description="t('AFFILIATE.PROMOT.FINISH_KYC_FIRST')"
      :primary-button-text="t('AFFILIATE.PROMOT.GO_TO_KYC')"
      @primary-action="handleGoToKyc"
      custom-class="kyc-dialog"
    />

    <!-- KYC验证弹窗 - KYC审核中 -->
    <common-dialog
      v-model="isShowUnderReview"
      type="type1"
      :title="t('AFFILIATE.PROMOT.TITLE')"
      :description="t('AFFILIATE.PROMOT.KYC_UNDER_REVIEW')"
      :primary-button-text="t('AFFILIATE.PROMOT.OK')"
      custom-class="kyc-dialog"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import CommonDialog from '@/components/common/CommonDialog.vue'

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
const handleGoToKyc = () => {
  emit('update:visible', false)
  emit('go-to-kyc')
  router.push({ name: ROUTES.INFORMATION })
}
</script>

<style lang="scss">
/* 弹窗自定义样式 */
.kyc-dialog {
  width: 300px !important;
  min-height: 210px !important;
  border-radius: 16px !important;

  &::before {
    border-radius: 16px !important;
  }

  &::after {
    border-radius: 16px !important;

    // background: linear-gradient(138deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 41%),
    //   linear-gradient(
    //     205deg,
    //     rgb(255 243 23 / 23.5%) -2%,
    //     rgb(255 255 255 / 0%) 48%,
    //     rgb(255 255 255 / 0%) 48%
    //   ),
    //   linear-gradient(179deg, #ffd19f -17%, #fff 45%) !important;
  }

  /* 自定义dialog内容容器 */
  .common-dialog-content {
    display: flex !important;
    flex-direction: column !important;
    padding-top: 30px !important;
    padding-bottom: 20px !important;
    min-height: 220px !important;
  }

  /* 调整弹窗内容样式 */
  .title {
    flex: 0 0 auto !important;
    font-size: 22px !important;
    font-weight: 800 !important;
    line-height: 24px !important;
    margin-bottom: 20px !important;
  }

  .description {
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    flex: 1 !important;
    padding: 10px 0 !important;
    font-size: 15px !important;
    font-weight: normal !important;
    text-align: center !important;
    line-height: 20px !important;
    white-space: pre-line !important;

    // min-height: 80px !important;
    margin-bottom: 20px !important;
  }

  .buttons {
    flex: 0 0 auto !important;
    margin-top: 20px !important;
  }

  .primary-button {
    // background: #f15c43 !important;
    background: $primary-color !important;
    font-size: 16px !important;
  }
}
</style>
