<template>
  <div class="combination-coupons-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/popup-combination_coupons@2x.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />
      <teleport to=".van-overlay">
        <img
          class="popup-combination-coupons-header-img"
          src="@/assets/images/ad-dialog/popup-combination_coupons_header@2x.png"
        />
      </teleport>
      <div class="dialog-content">
        <div class="title">Up To 50% Off</div>
        <!-- <div class="tag">New User Only</div> -->
        <div class="coupon-list">
          <div class="coupon-item" v-for="(item, index) in couponList" :key="index">
            <img
              class="item-bg"
              src="@/assets/images/ad-dialog/popup-combination_coupons_item@2x.png"
            />
            <div class="item-tag-wrapper">
              <img
                class="item-tag"
                src="@/assets/images/ad-dialog/popup-combination_coupons_item_tag@2x.png"
              />
              <span class="item-tag-text">New User Only</span>
            </div>
            <div class="item-content">
              <div class="discount">
                <span class="percent">{{ item.percent }}</span>
                <span class="off">OFF</span>
              </div>
              <div class="account-size">Account Size: {{ item.accountSize }}</div>
            </div>
            <div class="use-btn" @click="handleUse(item)">Use</div>
          </div>
        </div>
        <div class="receive-btn" @click="handleReceive">Receive Coupon</div>
      </div>
    </div>
    <div class="close-btn" v-show="imageLoaded" @click.stop="handleClose">
      <van-icon name="cross" size="14" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'
import { POPUP_CODE } from '@/constants/enums'

const emit = defineEmits(['close', 'update:canClose'])
const router = useRouter()
const imageLoaded = ref(false)
const { t } = useI18n()

const couponList = [
  {
    percent: '50%',
    accountSize: '$100,000 & $500,000'
  },
  {
    percent: '40%',
    accountSize: '$10,000 & $50,000'
  },
  {
    percent: '30%',
    accountSize: '$2,000 & $5,000'
  }
]

const handleImageLoad = () => {
  imageLoaded.value = true
  emit('update:canClose', true)
}

const handleUse = item => {
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      popupCode: POPUP_CODE.COMBINATION_COUPONS
    }
  })
  emit('close')
}

const handleReceive = () => {
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      popupCode: POPUP_CODE.COMBINATION_COUPONS
    }
  })
  emit('close')
}

const handleClose = () => {
  emit('close')
}
</script>

<style lang="scss">
.popup-combination-coupons-header-img {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 100;
  width: 300px;
  height: 80px;
  margin-top: -228px;
  transform: translate(-50%, -50%);
}
</style>

<style lang="scss" scoped>
.combination-coupons-dialog {
  position: relative;
  width: 300px;
  height: 396px;
  margin: 0 auto;
  overflow: visible;

  .bg-wrapper {
    position: relative;
    width: 100%;
    overflow: hidden;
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
          width: 78px;
          height: 20px;

          .item-tag {
            width: 100%;
            height: 100%;
          }

          .item-tag-text {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            color: #fff;
            font-size: 10px;
            font-weight: 400;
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

          //   transform: translateY(-50%);

          .discount {
            display: flex;
            align-items: baseline;
            line-height: 1;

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
          transform: translateY(-50%);
          display: flex;
          justify-content: center;
          align-items: center;
          width: 43px;
          height: 23px;
          color: #692700;
          font-family: $font-family-sf;
          font-size: 12px;
          font-weight: 400;
          border-radius: 14px;
          cursor: pointer;
          box-sizing: border-box;
          border: 0.5px solid #692700;

          &:active {
            opacity: 0.8;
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
      margin-top: -5px;
      box-sizing: border-box;
      box-shadow: 0 8px 22px 0 rgb(241 91 68 / 30%);

      &:active {
        opacity: 0.9;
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
