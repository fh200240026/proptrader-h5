<template>
  <div class="banner-item">
    <van-swipe class="banner-swipe" :autoplay="3000" :show-indicators="false">
      <van-swipe-item
        v-for="banner in homeNewStore.homeData.banners"
        :key="banner.id"
        @click="handleBannerClick(banner)"
      >
        <img class="banner-img" :src="banner.picUrl" alt="" />
      </van-swipe-item>
    </van-swipe>

    <div class="banner-content">
      <!-- 信息卡片 -->
      <div class="info-card">
        <div class="card-header">
          <div class="company-info">
            <img class="logo" src="@/assets/images/home_logo.png" alt="" />
            <div class="rating">
              <div class="name">Vebson Prop Trade</div>
              <div class="stars">
                <div class="star"><van-icon name="star" /></div>
                <div class="star"><van-icon name="star" /></div>
                <div class="star"><van-icon name="star" /></div>
                <div class="star"><van-icon name="star" /></div>
                <div class="star text-white"><van-icon name="star" /></div>
                <span class="rate-value">4.7</span>
              </div>
              <div class="platform">Trustpilot</div>
            </div>
          </div>
          <div class="traders">
            <div class="avatar-group">
              <img class="avatar" src="@/assets/images/home_head1.png" alt="" />
              <img class="avatar" src="@/assets/images/home_head2.png" alt="" />
              <img class="avatar" src="@/assets/images/home_head3.png" alt="" />
            </div>
            <div class="traders-count">100000+ Traders</div>
          </div>
        </div>

        <div class="card-content">
          <div class="stat-item">
            <div class="value">5-10%</div>
            <div class="label">Profit Targets</div>
          </div>
          <div class="stat-item">
            <div class="value">80%</div>
            <div class="label">High success rate</div>
          </div>
          <div class="stat-item">
            <div class="value">
              <span class="prefix">up to</span>
              <span>$20,0000</span>
            </div>
            <div class="label">Simulated Funds</div>
          </div>
          <div class="stat-item">
            <div class="value">Easy Access</div>
            <div class="label">Start from only $19.8</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useHomeNewStore } from '@/stores/home-new'
import { useRouter } from 'vue-router'
import { TEXTS } from '@/constants/texts'

const router = useRouter()
const homeNewStore = useHomeNewStore()
const rating = ref(4.7)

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
  height: 488px;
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

    // .custom-indicators {
    //   display: flex;
    //   gap: 6px;
    //   margin-bottom: 20px;

    //   .indicator-dot {
    //     width: 6px;
    //     height: 6px;
    //     border-radius: 50%;
    //     background: rgb(255 255 255 / 40%);

    //     &.active {
    //       background: #fff;
    //     }
    //   }
    // }

    .info-card {
      width: 350px;
      height: 140px;
      padding: 16px 8px;
      background: #083b44;
      border: 1.5px solid #247989;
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
            right: -10px;
            width: 1px;
            height: 20px;
            background: #fff;
            opacity: 0.5;
          }

          .logo {
            width: 33.5px;
            height: 23px;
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

          .avatar-group {
            display: flex;
            justify-content: center;
            align-items: center;
            margin-bottom: 4px;

            .avatar {
              width: 24px;
              height: 24px;
              border-radius: 50%;
              border: 2px solid #002329;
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
        margin-top: -6px;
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

          &:nth-child(3) {
            .value {
              margin-top: -10px;
            }
          }

          .value {
            color: #fff;
            font-family: $font-family-sf-bold;
            font-size: 13px;
            font-weight: 800;
            line-height: 12px;
            margin-bottom: 6px;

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
