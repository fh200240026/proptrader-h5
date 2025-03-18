<template>
  <div class="combined-coupon-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/popup-combination_coupons@2x.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />
      <!-- <teleport to=".van-overlay"> -->
      <img
        class="popup-combined-coupon-header-img"
        src="@/assets/images/ad-dialog/popup-combination_coupons_header@2x.png"
      />
      <!-- </teleport> -->
      <div class="dialog-content">
        <div class="title">{{ t('AD_DIALOG.COMBINED_COUPON.TITLE') }}</div>
        <div class="coupon-list">
          <div class="coupon-item" v-for="(item, index) in couponList" :key="index">
            <img
              class="item-bg"
              src="@/assets/images/ad-dialog/popup-combination_coupons_item@2x.png"
            />
            <div class="item-tag-wrapper">
              <div class="tag-bg">
                <img
                  class="item-tag"
                  src="@/assets/images/ad-dialog/popup-combination_coupons_item_tag@2x.png"
                />
              </div>
              <span class="item-tag-text">{{ t('AD_DIALOG.COMBINED_COUPON.NEW_USER_TAG') }}</span>
            </div>
            <div class="item-content">
              <div class="discount">
                <span class="percent">{{ item.percent }}</span>
                <span class="off">{{ t('AD_DIALOG.COMBINED_COUPON.OFF') }}</span>
              </div>
              <div class="account-size">
                {{ t('AD_DIALOG.COMBINED_COUPON.ACCOUNT_SIZE') }}: {{ item.accountSize }}
              </div>
            </div>
            <div class="use-btn" @click="handleUse(item)">
              {{ t('AD_DIALOG.COMBINED_COUPON.USE_BTN') }}
            </div>
          </div>
        </div>
        <div class="receive-btn" @click="handleReceive">
          {{ t('AD_DIALOG.COMBINED_COUPON.RECEIVE_BTN') }}
        </div>
      </div>
    </div>
    <div class="close-btn" v-show="imageLoaded" @click.stop="handleClose">
      <van-icon name="cross" size="14" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHomeNewStore } from '@/stores/home-new'
import { ROUTES } from '@/constants/routes'
import { POPUP_BURIAL_POINT_TYPE, POPUP_CODE } from '@/constants/enums'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'

const emit = defineEmits(['close', 'update:canClose'])
const router = useRouter()
const imageLoaded = ref(false)
const { t } = useI18n()
const homeStore = useHomeNewStore()

// 从 store 获取优惠券列表并格式化
const couponList = computed(() => {
  return homeStore.homeData.combineCoupons.map(coupon => ({
    id: coupon.id,
    percent: `${Math.round((1 - coupon.discountRate) * 100)}%`,
    accountSize:
      coupon.applicableProduct
        ?.split(',')
        .map(size => `$${parseInt(size).toLocaleString()}`)
        .join(' & ') || `$${coupon.accountSize?.toLocaleString()}`,
    rawApplicableProduct: coupon.applicableProduct // 保存原始的 applicableProduct
  }))
})

onMounted(() => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.COMBINED_COUPON_SHOW
    })
  )
})

const handleImageLoad = () => {
  imageLoaded.value = true
  emit('update:canClose', true)
}

const handleUse = item => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.COMBINED_COUPON_CLICK
    })
  )

  // 从原始的 applicableProduct 中提取第一个数字作为默认 balance
  const defaultBalance = item.rawApplicableProduct?.split(',')[0] || null

  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      popupCode: POPUP_CODE.COMBINED_COUPON,
      couponId: item.id
      // 改为跳转后从可用优惠券接口里获取匹配优惠券的applicableProduct字段的第一个默认档位就可以了，无需路由传默认档位了
      // balance: defaultBalance
    }
  })
  emit('close')
}

const handleReceive = () => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.COMBINED_COUPON_CLICK
    })
  )

  router.push({
    name: ROUTES.PROMOTIONS,
    query: {
      popupCode: POPUP_CODE.COMBINED_COUPON
    }
  })
  emit('close')
}

const handleClose = () => {
  emit('close')
}

// 缩小状态下的点击处理方法
const handleMinimizedClick = () => {
  // 复用原有的点击处理逻辑
  handleReceive()
}

// 暴露方法给父组件
defineExpose({
  handleMinimizedClick
})
</script>

<style lang="scss">
.popup-combined-coupon-header-img {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 10;
  width: 300px;
  height: 80px;
  margin-top: -228px;
  transform: translate(-50%, -50%);
}
</style>

<style lang="scss" scoped>
.combined-coupon-dialog {
  position: relative;
  width: 300px;
  height: 396px;
  overflow: visible;

  .bg-wrapper {
    position: relative;
    width: 100%;
    overflow: visible;
    border-radius: 12px;
  }

  .bg-img {
    width: 100%;
    object-fit: cover;
  }

  .dialog-content {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding: 20px;
    text-align: center;

    .title {
      color: #692700;
      font-family: $font-family-sf-black;
      font-size: 22px;
      font-weight: 900;
      line-height: 20px;
    }

    .coupon-list {
      margin-top: 20px;
      min-height: 260px;

      .coupon-item {
        position: relative;
        width: 266px;
        height: 76px;
        margin-bottom: 18px;

        .item-bg {
          position: relative;
          z-index: -1;
          width: 100%;
        }

        .item-tag-wrapper {
          position: absolute;
          top: -8px;
          left: -4px;
          display: flex;
          align-items: center;
          height: 20px;

          .tag-bg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;

            .item-tag {
              width: 100%;
              height: 100%;
              object-fit: fill;
            }
          }

          .item-tag-text {
            position: relative;
            z-index: 1;
            height: 20px;
            padding: 0 5px;
            color: #fff;
            font-size: 10px;
            font-weight: 400;
            white-space: nowrap;
          }
        }

        .item-content {
          position: absolute;
          top: 0;
          left: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          height: 100%;
          padding: 0 15px;
          text-align: left;

          //   transform: translateY(-50%);

          .discount {
            display: flex;
            align-items: baseline;
            line-height: 1;
            margin-top: 10px;

            .percent {
              color: #692700;
              font-family: $font-family-sf-bold;
              font-size: 28px;
              font-weight: 700;
            }

            .off {
              color: #692700;
              font-family: $font-family-sf-bold;
              font-size: 18px;
              font-weight: 700;
              margin-left: 4px;
            }
          }

          .account-size {
            color: #692700;
            font-family: $font-family-sf;
            font-size: 11px;
            margin-top: 4px;
            line-height: 1;
          }
        }

        .use-btn {
          position: absolute;
          top: 50%;
          right: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 23px;
          padding: 0 4px;
          color: #692700;
          font-family: $font-family-sf;
          font-size: 12px;
          font-weight: 400;
          transform: translateY(-50%);
          min-width: 43px;
          border-radius: 14px;
          cursor: pointer;
          box-sizing: border-box;
          border: 0.5px solid #692700;

          &:active {
            opacity: 0.5;
          }
        }
      }
    }

    .receive-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 238px;
      height: 42px;
      background: $primary-color;
      color: #fff;
      font-family: $font-family-sf-bold;
      font-size: 18px;
      font-weight: 700;
      border-radius: 22px;
      cursor: pointer;
      margin-top: -2px;
      box-sizing: border-box;

      // box-shadow: 0 8px 22px 0 rgb(241 91 68 / 30%);

      &:active {
        opacity: 0.8;
      }
    }
  }

  .close-btn {
    position: absolute;
    top: -50px;
    right: 0;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 24px;
    height: 24px;
    background: transparent;
    border-radius: 50%;
    border: 1px solid #fff;
    cursor: pointer;

    :deep(.van-icon) {
      color: #fff;
      padding-left: 1px;
    }

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
