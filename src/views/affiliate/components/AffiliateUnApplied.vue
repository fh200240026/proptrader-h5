<template>
  <div class="affiliate-un-applied">
    <!-- <div class="header" :style="{ backgroundImage: `url(${headerBackground})` }"> -->
    <div class="header">
      <h1 class="title">Vebson Prop Trader Affiliate</h1>
      <h2 class="subtitle">{{ t('AFFILIATE.UNVERIFIED.COMMISSION_STRUCTURE') }}</h2>
      <div class="divider"></div>
      <p class="description">
        {{ t('AFFILIATE.UNVERIFIED.EARN_UP_TO') }}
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
          <!-- Platinum 级别 -->
          <van-swipe-item key="platinum">
            <div class="commission-card platinum">
              <div class="card-header">
                <div class="level-icon platinum"></div>
                <span class="level-name">Platinum</span>
              </div>
              <div class="commission-details">
                <div class="commission-row">
                  <span class="label"
                    >{{ t('AFFILIATE.UNVERIFIED.COMMISSION') }} ({{
                      t('AFFILIATE.UNVERIFIED.FIRST_PURCHASE')
                    }})</span
                  >
                  <span class="value">20%</span>
                </div>
                <div class="commission-row">
                  <span class="label"
                    >{{ t('AFFILIATE.UNVERIFIED.COMMISSION') }} ({{
                      t('AFFILIATE.UNVERIFIED.FIRST_PURCHASE')
                    }})</span
                  >
                  <span class="value">10%</span>
                </div>
                <div class="commission-row">
                  <span class="label">{{ t('AFFILIATE.UNVERIFIED.REQUIRED_REVENUE') }}</span>
                  <span class="value">$20,000+</span>
                </div>
              </div>
            </div>
          </van-swipe-item>

          <!-- Gold 级别 -->
          <van-swipe-item key="gold">
            <div class="commission-card gold">
              <div class="card-header">
                <div class="level-icon gold"></div>
                <span class="level-name">Gold</span>
              </div>
              <div class="commission-details">
                <div class="commission-row">
                  <span class="label"
                    >{{ t('AFFILIATE.UNVERIFIED.COMMISSION') }} ({{
                      t('AFFILIATE.UNVERIFIED.FIRST_PURCHASE')
                    }})</span
                  >
                  <span class="value">15%</span>
                </div>
                <div class="commission-row">
                  <span class="label"
                    >{{ t('AFFILIATE.UNVERIFIED.COMMISSION') }} ({{
                      t('AFFILIATE.UNVERIFIED.FIRST_PURCHASE')
                    }})</span
                  >
                  <span class="value">7.5%</span>
                </div>
                <div class="commission-row">
                  <span class="label">{{ t('AFFILIATE.UNVERIFIED.REQUIRED_REVENUE') }}</span>
                  <span class="value">$10,000 - $19,999</span>
                </div>
              </div>
            </div>
          </van-swipe-item>

          <!-- Silver 级别 -->
          <van-swipe-item key="silver">
            <div class="commission-card silver">
              <div class="card-header">
                <div class="level-icon silver"></div>
                <span class="level-name">Silver</span>
              </div>
              <div class="commission-details">
                <div class="commission-row">
                  <span class="label"
                    >{{ t('AFFILIATE.UNVERIFIED.COMMISSION') }} ({{
                      t('AFFILIATE.UNVERIFIED.FIRST_PURCHASE')
                    }})</span
                  >
                  <span class="value">10%</span>
                </div>
                <div class="commission-row">
                  <span class="label"
                    >{{ t('AFFILIATE.UNVERIFIED.COMMISSION') }} ({{
                      t('AFFILIATE.UNVERIFIED.FIRST_PURCHASE')
                    }})</span
                  >
                  <span class="value">5%</span>
                </div>
                <div class="commission-row">
                  <span class="label">{{ t('AFFILIATE.UNVERIFIED.REQUIRED_REVENUE') }}</span>
                  <span class="value">$5,000 - $9,999</span>
                </div>
              </div>
            </div>
          </van-swipe-item>

          <!-- Bronze 级别 -->
          <van-swipe-item key="bronze">
            <div class="commission-card bronze">
              <div class="card-header">
                <div class="level-icon bronze"></div>
                <span class="level-name">Bronze</span>
              </div>
              <div class="commission-details">
                <div class="commission-row">
                  <span class="label"
                    >{{ t('AFFILIATE.UNVERIFIED.COMMISSION') }} ({{
                      t('AFFILIATE.UNVERIFIED.FIRST_PURCHASE')
                    }})</span
                  >
                  <span class="value">8%</span>
                </div>
                <div class="commission-row">
                  <span class="label"
                    >{{ t('AFFILIATE.UNVERIFIED.COMMISSION') }} ({{
                      t('AFFILIATE.UNVERIFIED.FIRST_PURCHASE')
                    }})</span
                  >
                  <span class="value">4%</span>
                </div>
                <div class="commission-row">
                  <span class="label">{{ t('AFFILIATE.UNVERIFIED.REQUIRED_REVENUE') }}</span>
                  <span class="value">$0 - $4,999</span>
                </div>
              </div>
            </div>
          </van-swipe-item>
        </van-swipe>
      </div>
    </div>

    <!-- 申请成为推广员按钮 -->
    <div class="action-buttons">
      <van-button type="primary" block class="become-affiliate-btn" @click="handleBecomeAffiliate">
        <span class="btn-text">{{ t('AFFILIATE.UNVERIFIED.BECOME_AFFILIATE') }}</span>
        <van-icon name="arrow" />
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { ROUTES } from '@/constants/routes'

const { t } = useI18n()
const router = useRouter()
const swiper = ref(null)

// 佣金级别
const commissionLevels = [
  { key: 'platinum', name: 'Platinum' },
  { key: 'gold', name: 'Gold' },
  { key: 'silver', name: 'Silver' },
  { key: 'bronze', name: 'Bronze' }
]

// 当前选中的级别索引
const activeIndex = ref(0)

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

// 处理申请成为推广员
const handleBecomeAffiliate = () => {
  // 如果用户未验证，引导他们去完成验证
  showToast({
    message: t('AFFILIATE.UNVERIFIED.VERIFY_FIRST'),
    position: 'middle'
  })

  // 跳转到个人信息页面
  router.push({ name: ROUTES.INFORMATION })
}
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
    background-repeat: no-repeat;
    border-radius: 0 0 20px 20px;
    overflow: hidden;
    background-image: url('@/assets/images/affiliate/affiliate-un-applied-header-background@2x.png');
    background-size: contain;
    background-position: center;

    &::after {
      position: absolute;
      inset: 0;
      z-index: 1;
      background: linear-gradient(180deg, rgb(11 30 58 / 0%) 0%, rgb(11 30 58 / 50%) 100%);
      content: '';
    }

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
    margin-bottom: 20px;

    .level-tab {
      position: relative;
      flex: 1;
      padding: 12px 0;
      color: #fff;
      font-size: 15px;
      text-align: center;
      cursor: pointer;

      &.active {
        color: #e25728;
        font-size: 16px;
        font-weight: 500;

        &::after {
          content: '';
          position: absolute;
          bottom: 0;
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
        width: 24px;
        height: 24px;
        border-radius: 50%;
        margin-right: 12px;

        &.platinum {
          background: #e5e4e2;
        }

        &.gold {
          background: #ffd700;
        }

        &.silver {
          background: #c0c0c0;
        }

        &.bronze {
          background: #cd7f32;
        }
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
