<template>
  <div class="affiliate-un-applied">
    <!-- <div class="header" :style="{ backgroundImage: `url(${headerBackground})` }"> -->
    <div class="header">
      <h1 class="title">{{ t('AFFILIATE.UNAPPLIED.TITLE') }}</h1>
      <h2 class="subtitle">{{ t('AFFILIATE.UNAPPLIED.COMMISSION_STRUCTURE') }}</h2>
      <div class="divider"></div>
      <p class="description">
        {{ t('AFFILIATE.UNAPPLIED.EARN_UP_TO') }}
      </p>
    </div>

    <div class="commission-structure">
      <!-- 佣金级别标签 -->
      <div class="level-tabs">
        <div
          v-for="(level, index) in commissionLevels"
          :key="level.key"
          class="level-tab"
          :class="{ active: activeIndex === index }"
          @click="setActiveLevel(index)"
        >
          {{ level.name }}
        </div>
      </div>

      <!-- 佣金级别详情 - 添加滑动功能 -->
      <div class="commission-levels">
        <van-swipe
          class="level-swipe"
          :loop="false"
          :show-indicators="false"
          @change="onSwipeChange"
          :initial-swipe="activeIndex"
          ref="swiper"
        >
          <!-- 使用对象配置方式渲染佣金卡片 -->
          <van-swipe-item v-for="level in commissionLevels" :key="level.key">
            <div class="commission-card" :class="level.key">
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
                  <span class="label">{{ t('AFFILIATE.UNAPPLIED.REQUIRED_REVENUE') }}</span>
                  <span class="value">{{ level.requiredRevenue }}</span>
                </div>
              </div>
            </div>
          </van-swipe-item>
        </van-swipe>
      </div>
    </div>

    <!-- 申请成为推广员按钮 -->
    <div class="action-buttons">
      <van-button
        type="primary"
        block
        class="become-affiliate-btn"
        @click="handleBecomeAffiliate"
        :loading="loading"
      >
        <span class="btn-text">{{ t('AFFILIATE.UNAPPLIED.BECOME_AFFILIATE') }}</span>
        <van-icon name="arrow" />
      </van-button>
    </div>

    <!-- KYC验证弹窗 - 未完成KYC -->
    <common-dialog
      v-model="showKycDialog"
      type="type1"
      :title="t('AFFILIATE.PROMOT.TITLE')"
      :description="t('AFFILIATE.PROMOT.FINISH_KYC_FIRST')"
      :primary-button-text="t('AFFILIATE.PROMOT.GO_TO_KYC')"
      @primary-action="goToKyc"
      custom-class="kyc-dialog"
    />

    <!-- KYC验证弹窗 - KYC审核中 -->
    <common-dialog
      v-model="showKycReviewDialog"
      type="type1"
      :title="t('AFFILIATE.PROMOT.TITLE')"
      :description="t('AFFILIATE.PROMOT.KYC_UNDER_REVIEW')"
      :primary-button-text="t('AFFILIATE.PROMOT.OK')"
      custom-class="kyc-dialog"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { showToast, showLoadingToast } from 'vant'
import { ROUTES } from '@/constants/routes'
import { commissionLevels } from '@/constants/affiliate'
import { upgradeIbApi } from '@/server/api/upgrade-ib'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { INFO_COMPLETE_PROGRESS } from '@/constants/enums'
import CommonDialog from '@/components/common/CommonDialog.vue'

const { t } = useI18n()
const router = useRouter()
const swiper = ref(null)
const userStore = useCurrentUserInfoStore()
const loading = ref(false)

// 弹窗控制
const showKycDialog = ref(false)
const showKycReviewDialog = ref(false)

// 当前选中的级别索引
const activeIndex = ref(0)

// 检查用户是否已验证
const isUserVerified = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === INFO_COMPLETE_PROGRESS.COMPLETED
})

// 计算用户KYC是否正在审核中
const isKycUnderReview = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === INFO_COMPLETE_PROGRESS.REVIEWING
})

// 设置当前选中的级别
const setActiveLevel = index => {
  activeIndex.value = index

  // 使用swipeTo方法，确保使用正确的参数
  if (swiper.value) {
    swiper.value.swipeTo(index)
  }
}

// 处理滑动变化
const onSwipeChange = index => {
  activeIndex.value = index
}

// 跳转到KYC页面
const goToKyc = () => {
  router.push({ name: ROUTES.INFORMATION })
}

// 处理申请成为推广员
const handleBecomeAffiliate = async () => {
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
.affiliate-un-applied {
  width: 100%;
  font-family: $font-family-sf-pro-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display;
  }

  .header {
    position: relative;
    width: 100%;
    height: 192px;
    padding: 26px 24px;
    border-radius: 0 0 20px 20px;
    overflow: hidden;
    background-image: url('@/assets/images/affiliate/affiliate-un-applied-header-background@2x.png');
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
    padding: 0;
    background: transparent;
    border-radius: 0;
    margin-bottom: 24px;
  }

  .commission-levels {
    position: relative;

    .level-swipe {
      position: relative;
      width: 100%;
      height: auto;
      min-height: 200px;

      :deep(.van-swipe__track) {
        will-change: transform;
        height: auto !important;
        transition-duration: 500ms !important;
      }
    }

    :deep(.van-swipe) {
      overflow: hidden;
      touch-action: pan-y;
    }

    :deep(.van-swipe-item) {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
      overflow: visible;
      transition: transform 0.3s ease;
    }
  }

  .level-tabs {
    display: flex;
    justify-content: space-between;
    margin: 30px 0 20px;
    padding: 0 10px;
    border-bottom: 0.5px solid rgba(#fff, 20%);

    .level-tab {
      position: relative;
      flex: 1;
      padding: 12px 0;
      color: #fff;
      font-family: $font-family-sf-ui-display;
      font-size: 15px;
      font-weight: normal;
      line-height: normal;
      text-align: center;
      cursor: pointer;

      &.active {
        color: #e25728;
        font-size: 16px;
        font-weight: 500;
        line-height: normal;

        &::after {
          content: '';
          position: absolute;
          bottom: -1.5px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #e25728;
        }
      }
    }
  }

  .commission-card {
    width: 343px;
    min-height: 166px;
    margin: 0 auto;
    border-radius: 8px;
    overflow: hidden;
    border: 0.5px solid #435976;
    transition: all 0.3s cubic-bezier(0.33, 0.66, 0.66, 1);
    will-change: transform, opacity;

    .van-swipe-item--active & {
      transform: scale(1);
      opacity: 1;
    }

    .van-swipe-item:not(.van-swipe-item--active) & {
      transform: scale(0.95);
      opacity: 0.8;
    }

    &.platinum {
      background: linear-gradient(140deg, #6d7087 20%, #0b2237 88%);
    }

    &.gold {
      background: linear-gradient(140deg, #55531d 20%, #0b2237 88%);
    }

    &.silver {
      background: linear-gradient(140deg, #40466c 20%, #0b2237 88%);
    }

    &.bronze {
      background: linear-gradient(140deg, #924116 20%, #0b2237 88%);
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
        }

        .value {
          color: #e25728;
          font-size: 15px;
          font-weight: bold;
        }
      }
    }
  }

  .action-buttons {
    position: absolute;
    right: 0;
    bottom: 48px;
    left: 0;

    .become-affiliate-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 343px;
      height: 48px;
      margin: 0 auto;
      background: linear-gradient(180deg, #fcb439 0%, #f26643 100%);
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
        color: #f6893e;
        font-size: 10px;
        margin-left: 8px;
        border-radius: 50%;
      }
    }
  }
}
</style>

<style lang="scss">
/* 弹窗自定义样式 */
.kyc-dialog {
  width: 300px !important;
  border-radius: 16px !important;

  &::before {
    border-radius: 16px !important;
  }

  &::after {
    border-radius: 16px !important;
    background: linear-gradient(138deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 41%),
      linear-gradient(
        205deg,
        rgb(255 243 23 / 23.5%) -2%,
        rgb(255 255 255 / 0%) 48%,
        rgb(255 255 255 / 0%) 48%
      ),
      linear-gradient(179deg, #ffd19f -17%, #fff 45%) !important;
  }

  /* 调整弹窗内容样式 */
  .title {
    font-size: 22px !important;
    font-weight: 800 !important;
    line-height: 24px !important;
    margin-bottom: 20px !important;
  }

  .description {
    font-size: 15px;
    font-weight: normal;
    line-height: 20px;
    text-align: center !important;
    margin-bottom: 60px !important;
    white-space: pre-line;
  }

  .primary-button {
    background: #f15c43 !important;
    font-size: 16px !important;
  }
}
</style>
