<template>
  <div class="banner-item">
    <van-swipe class="banner-swipe" :autoplay="3000" :show-indicators="true" indicator-color="#fff">
      <van-swipe-item
        v-for="banner in homeData.banners"
        :key="banner.id"
        @click="handleBannerClick(banner)"
        v-loading="{
          show: homeDataLoading || imageLoadingMap[banner.id],
          height: '333px'
        }"
      >
        <img class="banner-img" :src="banner.picUrl" alt="" @load="handleImageLoad(banner.id)" />
      </van-swipe-item>
    </van-swipe>

    <div class="banner-content">
      <!-- 信息卡片 -->
      <div class="info-card">
        <div class="card-header">
          <div class="company-info">
            <img class="logo" src="@/assets/images/logo/logo_white_new.png" alt="" />
            <div class="rating">
              <div class="name">{{ t('HOME_BANNER.COMPANY_NAME') }}</div>
              <div class="stars">
                <div class="star"><van-icon name="star" /></div>
                <div class="star"><van-icon name="star" /></div>
                <div class="star"><van-icon name="star" /></div>
                <div class="star"><van-icon name="star" /></div>
                <div class="star text-white"><van-icon name="star" /></div>
                <span class="rate-value">{{ t('HOME_BANNER.RATING') }}</span>
              </div>
              <div class="platform">{{ t('HOME_BANNER.PLATFORM') }}</div>
            </div>
          </div>
          <div class="traders">
            <div class="avatar-group">
              <img class="avatar" src="@/assets/images/home_head1.png" alt="" />
              <img class="avatar" src="@/assets/images/home_head2.png" alt="" />
              <img class="avatar" src="@/assets/images/home_head3.png" alt="" />
            </div>
            <div class="traders-count">{{ t('HOME_BANNER.TRADERS_COUNT') }}</div>
          </div>
        </div>

        <div class="card-content">
          <div class="stat-item">
            <div class="value">{{ t('HOME_BANNER.PROFIT_TARGETS.VALUE') }}</div>
            <div class="label">{{ t('HOME_BANNER.PROFIT_TARGETS.LABEL') }}</div>
          </div>
          <div class="stat-item">
            <div class="value">{{ t('HOME_BANNER.SUCCESS_RATE.VALUE') }}</div>
            <div class="label">{{ t('HOME_BANNER.SUCCESS_RATE.LABEL') }}</div>
          </div>
          <div class="stat-item">
            <div class="value">
              <span class="prefix">{{ t('HOME_BANNER.SIMULATED_FUNDS.PREFIX') }}</span>
              <span>{{ t('HOME_BANNER.SIMULATED_FUNDS.VALUE') }}</span>
            </div>
            <div class="label">{{ t('HOME_BANNER.SIMULATED_FUNDS.LABEL') }}</div>
          </div>
          <div class="stat-item">
            <div class="value">
              <p>{{ t('HOME_BANNER.EASY_ACCESS.VALUE_LINE1') }}</p>
              <p>{{ t('HOME_BANNER.EASY_ACCESS.VALUE_LINE2') }}</p>
            </div>
            <div class="label">
              <p>{{ t('HOME_BANNER.EASY_ACCESS.LABEL_LINE1') }}</p>
              <p>{{ t('HOME_BANNER.EASY_ACCESS.LABEL_LINE2') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useHomeNewStore } from '@/stores/home-new'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const homeNewStore = useHomeNewStore()
const { homeData, loading: homeDataLoading } = storeToRefs(homeNewStore)
const { t } = useI18n()

const imageLoadingMap = ref({})
const isFirstLoad = ref(true)

// 初始化所有banner的loading状态，只在第一次加载时设置
watch(
  () => homeData.value.banners,
  newBanners => {
    if (newBanners && isFirstLoad.value) {
      newBanners.forEach(banner => {
        imageLoadingMap.value[banner.id] = true
      })
    }
  },
  { immediate: true }
)

// 处理图片加载完成
const handleImageLoad = bannerId => {
  if (isFirstLoad.value) {
    imageLoadingMap.value[bannerId] = false
    // 检查是否所有图片都加载完成
    const allLoaded = Object.values(imageLoadingMap.value).every(loading => !loading)
    if (allLoaded) {
      isFirstLoad.value = false
    }
  }
}

const handleBannerClick = banner => {
  if (banner.jumpType === 0) {
    // 内部跳转
    router.push({
      path: banner.url,
      query: { bannerId: banner.id }
    })
  } else if (banner.jumpType === 1) {
    // 外部跳转
    window.open(banner.url, '_blank')
  }
}
</script>

<style lang="scss" scoped>
.banner-item {
  position: relative;

  // height: 488px;
  margin-top: -55px;

  // padding-top: calc(env(safe-area-inset-top) + 69px);

  .banner-swipe {
    position: relative;
    z-index: 1;
    height: 333px;

    .banner-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    :deep(.van-swipe__indicators) {
      bottom: 68px;

      .van-swipe__indicator {
        width: 7px;
        height: 7px;
        margin: 0 2px;
        background: rgb(255 255 255 / 40%);
        opacity: 1;

        &--active {
          background: #fff;
        }
      }
    }
  }

  .banner-content {
    position: relative;
    z-index: 2;
    padding: 0 13px;
    margin-top: 20px;

    .title {
      color: #f15b44;
      font-size: 30px;
      font-weight: 900;
      line-height: 38px;
      margin-bottom: 8px;
    }

    .desc {
      font-size: 14px;
      line-height: 20px;
      opacity: 0.9;
      margin-bottom: 16px;
    }

    .info-card {
      width: 350px;
      min-height: 140px;
      padding: 16px 8px;
      background: #083b44;
      border: 1px solid #247989;
      border-radius: 12px;
      margin-top: -75px;

      // border-image: linear-gradient(180deg, #2a8595 1%, #247989 94%) 1;

      .card-header {
        display: flex;
        justify-content: center;
        align-items: center;
        padding-bottom: 16px;
        gap: 30px;

        .company-info {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          margin-left: -8px;

          &::after {
            content: '';
            position: absolute;
            top: 15px;
            right: -25px;
            width: 1px;
            height: 20px;
            background: #fff;
            opacity: 0.5;
          }

          .logo {
            // width: 33.5px;
            // height: 23px;
            width: 45px;
            height: 45px;
          }

          .rating {
            .name {
              color: #fff;
              font-family: $font-family-sf-medium;
              font-size: 12px;
              font-weight: 600;
              line-height: 1.2;
              margin-bottom: 2px;
            }

            .stars {
              display: flex;
              align-items: center;
              margin-bottom: 2px;

              .star {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 12px;
                height: 12px;
                background: $bg-green-0;
                font-size: 10px;
                margin-right: 2px;
                border-radius: 2px;

                &.text-white {
                  background: rgb(255 255 255 / 20%);
                }

                :deep(.van-icon) {
                  color: #fff;
                }
              }

              .rate-value {
                color: #fff;
                font-size: 10px;
                font-weight: 600;
                line-height: 14px;
                margin-left: 4px;
              }
            }

            .platform {
              position: relative;
              color: #fff;
              font-family: $font-family-sf-medium;
              font-size: 10px;
              font-weight: 600;
              padding-left: 14px;

              &::before {
                content: '';
                position: absolute;
                top: 2px;
                left: 0;
                width: 10px;
                height: 10px;
                background: url('@/assets/images/trustpilot-star@2x.png') center/contain no-repeat;
              }
            }
          }
        }

        .traders {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-left: 22px;

          .avatar-group {
            display: flex;
            justify-content: center;
            align-items: center;
            margin-bottom: 4px;

            .avatar {
              width: 24px;
              height: 24px;
              border-radius: 50%;
              border: 0.5px solid #fff;
              margin-left: -8px;

              &:first-child {
                margin-left: 0;
              }
            }
          }

          .traders-count {
            width: 60px;
            color: #fff;
            font-family: $font-family-sf-medium;
            font-size: 12px;
            font-weight: 600;
          }
        }
      }

      .card-content {
        display: flex;
        margin-top: -8px;
        gap: 3.5px;

        .stat-item {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 81px;
          height: 56px;
          padding: 4px 0;
          background: #00262c;
          font-family: $font-family-sf;
          text-align: center;

          &:nth-child(1) {
            border-radius: 4px 0 0 4px;
          }

          &:nth-child(4) {
            border-radius: 0 4px 4px 0;
          }

          &:nth-child(3) {
            .value {
              margin-top: -8px;
            }
          }

          .value {
            color: #fff;
            font-family: $font-family-sf-bold;
            font-size: 13px;
            font-weight: 800;
            line-height: 12px;
            margin-top: 4px;
            margin-bottom: 4px;

            .prefix {
              display: block;
              font-size: 10px;
              font-weight: normal;
              opacity: 0.8;
            }
          }

          .label {
            color: rgb(255 255 255 / 60%);
            font-family: $font-family-sf;
            font-size: 10px;
            line-height: 12px;
            letter-spacing: -0.5px;
          }
        }
      }
    }
  }
}
</style>
