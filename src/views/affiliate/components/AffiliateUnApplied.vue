<template>
  <div class="affiliate-unapplied">
    <!-- <div class="header" :style="{ backgroundImage: `url(${headerBackground})` }"> -->
    <div class="affiliate-unapplied-content">
      <div class="header">
        <h1 class="title">{{ t('AFFILIATE.UNAPPLIED.TITLE') }}</h1>
        <h2 class="subtitle">{{ t('AFFILIATE.UNAPPLIED.COMMISSION_STRUCTURE') }}</h2>
        <div class="divider"></div>
        <p class="description">
          {{ t('AFFILIATE.UNAPPLIED.EARN_UP_TO') }}
        </p>
      </div>

      <div class="commission-structure">
        <!-- 垂直排列的佣金卡片 -->
        <div class="commission-levels">
          <div
            v-for="level in getCommissionLevels()"
            :key="level.key"
            class="commission-card"
            :class="level.key"
          >
            <div class="card-header">
              <img :src="level.icon" class="level-icon" :alt="level.name" />
              <span class="level-name">{{ level.name }}</span>
            </div>
            <div class="commission-details">
              <div class="commission-row">
                <span class="label"
                  >{{ t('AFFILIATE.UNAPPLIED.COMMISSION') }} ({{
                    t('AFFILIATE.UNAPPLIED.FIRST_PURCHASE')
                  }})</span
                >
                <span class="value">{{ level.firstPurchaseRate }}</span>
              </div>
              <div class="commission-row">
                <span class="label"
                  >{{ t('AFFILIATE.UNAPPLIED.COMMISSION') }} ({{
                    t('AFFILIATE.UNAPPLIED.SECOND_PURCHASE')
                  }})</span
                >
                <span class="value">{{ level.secondPurchaseRate }}</span>
              </div>
              <div class="commission-row">
                <span class="label"
                  >{{ t('AFFILIATE.UNAPPLIED.TEAM_BONUS') }}
                  <van-icon
                    name="question-o"
                    class="help-icon"
                    @click.stop="showTeamBonusInfo = true"
                  />
                </span>
                <span class="value">{{ level.teamBonusRate }}</span>
              </div>
              <div class="commission-row">
                <span class="label">{{ t('AFFILIATE.UNAPPLIED.REQUIRED_REVENUE') }}</span>
                <span class="value">{{ level.requiredRevenue }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 申请成为推广员按钮 -->
    <div class="action-buttons">
      <van-button
        type="primary"
        class="become-affiliate-btn"
        @click="handleBecomeAffiliate"
        :loading="loading"
      >
        <span class="btn-text">{{ t('AFFILIATE.UNAPPLIED.BECOME_AFFILIATE') }}</span>
        <van-icon name="arrow" />
      </van-button>
    </div>

    <!-- KYC验证弹窗 -->
    <kyc-verification-dialog
      :visible="showKycDialog || showKycReviewDialog"
      :kyc-status="isKycUnderReview ? 1 : 0"
      @update:visible="
        val => {
          if (!val) {
            showKycDialog = false
            showKycReviewDialog = false
          }
        }
      "
      @go-to-kyc="goToKyc"
    />

    <!-- 团队奖金说明弹窗 -->
    <info-dialog-type2 v-model="showTeamBonusInfo" :title="t('AFFILIATE.TEAM_BONUS_INFO.TITLE')">
      <div v-html="t('AFFILIATE.TEAM_BONUS_INFO.DESCRIPTION')"></div>
    </info-dialog-type2>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { ROUTES } from '@/constants/routes'
import { getCommissionLevels } from '@/constants/affiliate'
import { upgradeIbApi } from '@/server/api/upgrade-ib'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { INFO_COMPLETE_PROGRESS } from '@/constants/enums'
import KycVerificationDialog from '@/components/common/KycVerificationDialog.vue'
import InfoDialogType2 from '@/components/common/InfoDialogType2.vue'
import { trackType6 } from '@/server/api/save-event-tracking-log'

const { t } = useI18n()
const router = useRouter()
const userStore = useCurrentUserInfoStore()
const loading = ref(false)

// 弹窗控制
const showKycDialog = ref(false)
const showKycReviewDialog = ref(false)
const showTeamBonusInfo = ref(false)

// 检查用户是否已验证
const isUserVerified = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === INFO_COMPLETE_PROGRESS.COMPLETED
})

// 计算用户KYC是否正在审核中
const isKycUnderReview = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === INFO_COMPLETE_PROGRESS.REVIEWING
})

// 跳转到KYC页面
const goToKyc = () => {
  router.push({ name: ROUTES.INFORMATION })
}

// 处理申请成为推广员
const handleBecomeAffiliate = async () => {
  // 添加成为affiliate埋点
  trackType6._trackBecomeAffiliate()

  if (!isUserVerified.value) {
    // 如果KYC正在审核中，显示审核中弹窗
    if (isKycUnderReview.value) {
      showKycReviewDialog.value = true
    } else {
      // 如果未完成KYC，显示验证弹窗
      showKycDialog.value = true
    }
    return
  }

  try {
    // 显示按钮加载状态
    loading.value = true

    // 调用升级IB接口
    await upgradeIbApi()
    window.fbq && window.fbq('track', 'CompleteRegistration')

    // 检查响应状态
    showToast({
      message: t('AFFILIATE.UNAPPLIED.APPLY_SUCCESS'),
      position: 'middle'
    })

    // 成功后刷新用户数据
    await userStore.getUserInfo()
  } catch (error) {
    showToast({
      message: error.msg,
      position: 'middle'
    })
  } finally {
    // 无论成功或失败，都需要关闭按钮加载状态
    loading.value = false
  }
}

// 组件挂载时获取用户信息
onMounted(async () => {
  try {
    await userStore.getUserInfo()
  } catch (error) {
    console.error('Failed to get user info:', error)
  }
})
</script>

<style lang="scss" scoped>
.affiliate-unapplied {
  position: relative;
  width: 100%;
  height: 100%;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display;
  }

  .affiliate-unapplied-content {
    position: absolute;
    z-index: 10;
    width: 100%;
    height: 100%;
    height: calc(100% - 120px);

    // background: linear-gradient(91deg, #0b2334 0%, #242893 97%);
    background: $bg-dark-1;
    font-family: $font-family-sf-pro-display;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
  }

  .header {
    position: relative;
    width: 100%;
    height: 192px;
    padding: 26px 24px;
    border-radius: 0 0 20px 20px;
    overflow: hidden;
    background-image: url('@/assets/images/affiliate/affiliate-un-applied-header-background.png');
    background-repeat: no-repeat;
    background-size: contain;
    background-position: center;

    .title,
    .subtitle,
    .description {
      position: relative;
      z-index: 2;
    }

    .title {
      background: linear-gradient(180deg, #fffaf0 24%, #f3b706 100%);
      font-size: 23px;
      font-weight: bold;
      font-weight: 800;
      line-height: 18px;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-variation-settings: 'opsz' auto;
    }

    .subtitle {
      color: #fef0ce;
      font-size: 16px;
      font-weight: bold;
      font-weight: 500;
      line-height: 18px;
      letter-spacing: 0;
      font-variation-settings: 'opsz' auto;
    }

    .divider {
      width: 305px;
      border-bottom: 1px dashed rgb(255 248 214 / 40%);
      margin: 16px 0 12px;
    }

    .description {
      color: rgb(255 255 255 / 80%);
      font-size: 14px;
      font-weight: 400;
      line-height: 1.5;
    }
  }

  .commission-structure {
    padding: 24px 16px 0;
    background: transparent;
    border-radius: 0;
  }

  .commission-levels {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .commission-card {
    position: relative;
    width: 100%;
    min-height: 166px;
    margin: 0 auto;
    border-radius: 8px;
    overflow: hidden;
    border: 0.5px solid #435976;

    &::before {
      position: absolute;
      top: -60px;
      left: -30px;
      z-index: -1;
      width: 130px;
      height: 130px;
      content: '';
    }

    &.platinum {
      // background: linear-gradient(140deg, #6d7087 20%, #0b2237 88%);
      &::before {
        background: #3b76ec;
        opacity: 0.5;
        filter: blur(74px);
      }
    }

    &.gold {
      // background: linear-gradient(140deg, #55531d 20%, #0b2237 88%);
      &::before {
        background: #ecb13b;
        opacity: 0.5;
        filter: blur(74px);
      }
    }

    &.silver {
      // background: linear-gradient(140deg, #40466c 20%, #0b2237 88%);
      &::before {
        background: #6f87b8;
        opacity: 0.5;
        filter: blur(74px);
      }
    }

    &.bronze {
      // background: linear-gradient(140deg, #924116 20%, #0b2237 88%);
      &::before {
        background: #3bd7ec;
        opacity: 0.5;
        filter: blur(74px);
      }
    }

    .card-header {
      display: flex;
      align-items: center;
      margin: 0 12px 12px;
      padding: 12px 0;
      border-bottom: 1px solid rgb(255 255 255 / 15%);

      .level-icon {
        width: 22px;
        height: 22px;
        margin-right: 8px;
        object-fit: contain;
      }

      .level-name {
        color: #fff;
        font-size: 16px;
        font-weight: bold;
        line-height: 11px;
      }
    }

    .commission-details {
      padding: 0 12px 24px;

      .commission-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 16px;

        &:last-child {
          margin-bottom: 0;
        }

        .label {
          color: rgb(255 255 255 / 80%);
          font-size: 14px;

          .help-icon {
            margin-left: 4px;
            color: rgb(255 255 255 / 60%);
            font-size: 14px;
            cursor: pointer;
            vertical-align: middle;

            &:active {
              opacity: 0.7;
            }
          }
        }

        .value {
          color: $primary-color;
          font-size: 15px;
          font-weight: bold;
        }
      }
    }
  }

  .action-buttons {
    position: absolute;
    right: 0;
    bottom: 40px;
    left: 0;
    z-index: 100;

    .become-affiliate-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 343px;
      height: 48px;
      margin: 0 auto;

      // background: linear-gradient(180deg, #fcb439 0%, #f26643 100%);
      background: $primary-color;
      font-size: 20px;
      font-weight: bold;
      border-radius: 25px;
      border: none;

      :deep(.van-button__content) {
        display: flex;
        justify-content: center;
        align-items: center;
      }

      :deep(.van-button__text) {
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .btn-text {
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .van-icon {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 15px;
        height: 15px;
        padding-left: 1px;
        background: #fff;

        // color: #f6893e;
        color: $primary-color;
        font-size: 10px;
        margin-left: 8px;
        border-radius: 50%;
      }
    }
  }

  .team-bonus-info {
    white-space: pre-line;
    line-height: 1.5;
  }
}
</style>
