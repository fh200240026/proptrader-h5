<template>
  <div class="prop-trader-affiliate-unapplied">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">{{ t('AFFILIATE.UNAPPLIED.TITLE') }}</h1>
      <h2 class="page-subtitle">{{ t('AFFILIATE.UNAPPLIED.COMMISSION_STRUCTURE') }}</h2>
      <p class="page-description">
        {{ t('AFFILIATE.UNAPPLIED.EARN_UP_TO') }}
      </p>
    </div>

    <!-- 佣金结构表格 -->
    <commission-structure-table />

    <!-- 申请区域 -->
    <div class="apply-section">
      <button class="apply-btn" @click="handleApply" :disabled="applyLoading">
        <span v-if="applyLoading" class="loading-spinner"></span>
        <span v-else>{{ t('AFFILIATE.UNAPPLIED.BECOME_AFFILIATE') }}</span>
      </button>
    </div>

    <!-- KYC验证弹窗 -->
    <kyc-verification-dialog
      v-model:visible="showKycDialog"
      :kyc-status="kycStatus"
      @go-to-kyc="handleKycAction"
    />

    <!-- 申请成功弹窗 -->
    <common-dialog
      v-model="showApplySuccessDialog"
      type="type1"
      :title="t('AFFILIATE.PROMOT.TITLE')"
      :description="t('AFFILIATE.PROMOT.APPLY_SUCCESSFULLY')"
      :primary-button-text="t('AFFILIATE.PROMOT.OK')"
      @primary-action="showApplySuccessDialog = false"
      custom-class="apply-success-dialog"
    />

    <!-- 佣金等级说明弹窗 -->
    <affiliate-level-info-slide-dialog
      v-model="showLevelInfoDialog"
      @close="showLevelInfoDialog = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { QuestionFilled } from '@element-plus/icons-vue'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { upgradeIbApi } from '@/server/api/upgrade-ib'
import { INFO_COMPLETE_PROGRESS } from '@/constants/enums'
import CommonDialog from '@/components/common/CommonDialog.vue'
import KycVerificationDialog from '@/pc/components/common/KycVerificationDialog.vue'
import AffiliateLevelInfoSlideDialog from '@/views/affiliate/components/AffiliateLevelInfoSlideDialog.vue'
import CommissionStructureTable from './CommissionStructureTable.vue'
import { trackType6 } from '@/server/api/save-event-tracking-log'

const { t } = useI18n()
const router = useRouter()
const userStore = useCurrentUserInfoStore()

// 状态
const applyLoading = ref(false)
const showApplySuccessDialog = ref(false)

// 弹窗控制
const showKycDialog = ref(false)
const showLevelInfoDialog = ref(false)

// 计算属性：检查用户是否已验证
const isUserVerified = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === INFO_COMPLETE_PROGRESS.COMPLETED
})

// 计算用户KYC是否正在审核中
const isKycUnderReview = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === INFO_COMPLETE_PROGRESS.REVIEWING
})

const kycStatus = computed(() => (isKycUnderReview.value ? 1 : 0))

// 处理申请
const handleApply = async () => {
  // 添加成为affiliate埋点
  trackType6._trackBecomeAffiliate()

  // 先检查用户是否已获取用户信息，如果没有则先获取
  if (!userStore.userInfo) {
    await userStore.getUserInfo()
  }

  // 检查KYC状态
  if (!isUserVerified.value) {
    showKycDialog.value = true
    return
  }

  try {
    applyLoading.value = true

    // 调用升级IB接口
    await upgradeIbApi()

    // Facebook像素追踪
    window.fbq && window.fbq('track', 'CompleteRegistration')

    // 显示成功弹窗
    ElMessage.success(t('AFFILIATE.PROMOT.APPLY_SUCCESSFULLY'))

    // 重新获取用户信息
    await userStore.getUserInfo()
  } catch (error) {
    console.error('Error applying for IB:', error)
    ElMessage.error(error?.msg || t('MESSAGES.ERROR.OPERATION_FAILED'))
  } finally {
    applyLoading.value = false
  }
}

// 处理KYC弹窗事件
const handleKycAction = () => {
  showKycDialog.value = false
}

// 组件加载时获取用户信息
onMounted(async () => {
  try {
    if (!userStore.userInfo) {
      await userStore.getUserInfo()
    }
  } catch (error) {
    console.error('Error loading user info:', error)
  }
})

defineOptions({
  name: 'PropTraderAffiliateUnApplied'
})
</script>

<style lang="scss" scoped>
.prop-trader-affiliate-unapplied {
  padding: 20px;

  // background: #f8f9fa;
  background: #101116;

  .page-header {
    text-align: center;
    margin-bottom: 32px;

    .page-title {
      margin: 0 0 8px;

      // color: $primary-color-background;
      color: #fff;
      font-size: 32px;
      font-weight: 600;
    }

    .page-subtitle {
      margin: 0 0 8px;
      color: $primary-color;
      font-size: 24px;
      font-weight: 600;
    }

    .page-description {
      margin: 0;

      // color: #666;
      color: #fff;
      font-size: 16px;
    }
  }

  .apply-section {
    text-align: center;
    margin-top: 48px;

    .apply-btn {
      display: inline-flex;
      justify-content: center;
      align-items: center;
      padding: 16px 32px;
      background: linear-gradient(135deg, $primary-color 0%, #fcaf3a 100%);
      color: #fff;
      font-size: 16px;
      font-weight: 600;
      border: none;
      border-radius: 50px;
      cursor: pointer;
      transition: all 0.3s ease;
      min-width: 250px;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgb(226 87 40 / 40%);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }

      .loading-spinner {
        width: 20px;
        height: 20px;
        border: 2px solid transparent;
        border-top: 2px solid #fff;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }

      @keyframes spin {
        0% {
          transform: rotate(0deg);
        }

        100% {
          transform: rotate(360deg);
        }
      }
    }
  }
}

// 响应式调整
@media (width <= 1024px) {
  .prop-trader-affiliate-unapplied {
    .page-header .page-title {
      font-size: 36px;
    }
  }
}

@media (width <= 768px) {
  .prop-trader-affiliate-unapplied {
    .page-header .page-title {
      font-size: 28px;
    }
  }
}
</style>
