<template>
  <div class="first-1000-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/popup-new_users_only-outline_text@2x.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />
      <!-- <teleport to=".van-overlay"> -->
      <img class="light-img bg-element" src="@/assets/images/ad-dialog/popup-light@2x.png" />
      <img class="lihua-img bg-element" src="@/assets/images/ad-dialog/popup-lihua@2x.png" />
      <!-- </teleport> -->
      <!-- <teleport to=".van-overlay"> -->
      <div class="popup-title bg-element">{{ titleDisplay }}</div>
      <!-- </teleport> -->
      <div class="dialog-content">
        <!-- <div class="income-box">
          <div class="label">Average Payout</div>
          <div class="amount">$1,357</div>
        </div> -->
        <div class="desc">{{ t('AD_DIALOG.FIRST1000.DESC') }}</div>
        <div class="price-box">
          <span class="current-price">{{ priceDisplay }}</span>
          <span class="original-price">{{ t('AD_DIALOG.FIRST1000.ORIGINAL_PRICE') }}</span>
        </div>
        <div class="start-btn" @click="handleStart">{{ t('AD_DIALOG.FIRST1000.BUTTON') }}</div>
        <div class="note">{{ t('AD_DIALOG.FIRST1000.NOTE') }}</div>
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
import { ROUTES } from '@/constants/routes'
import { POPUP_BURIAL_POINT_TYPE, POPUP_CODE } from '@/constants/enums'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { useI18n } from 'vue-i18n'
import { useHomeNewStore } from '@/stores/home-new'

const emit = defineEmits(['close', 'update:canClose'])
const router = useRouter()
const imageLoaded = ref(false)
const { t } = useI18n()
const homeStore = useHomeNewStore()

const currentPrice = computed(() => homeStore?.homeData?.firstPrice || 0)

const priceDisplay = computed(() => {
  return currentPrice.value <= 0 ? t('AD_DIALOG.FIRST1000.FREE') : `$ ${currentPrice.value}`
})

const titleDisplay = computed(() => {
  return currentPrice.value <= 0
    ? t('AD_DIALOG.FIRST1000.LUCKY_TITLE')
    : t('AD_DIALOG.FIRST1000.TITLE')
})

onMounted(() => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.FIRST1000_SHOW
    })
  )
})

const handleImageLoad = () => {
  imageLoaded.value = true
  emit('update:canClose', true)
}

const handleStart = () => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.FIRST1000_CLICK
    })
  )

  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      balance: 1000,
      popupCode: POPUP_CODE.FIRST1000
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
  handleStart()
}

// 暴露方法给父组件
defineExpose({
  handleMinimizedClick
})
</script>

<!-- <style lang="scss">
.lihua-img {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 100;
  width: 352px;
  height: 225px;
  margin-top: -135px;
  transform: translate(-50%, -50%);
  object-fit: contain;
}

.light-img {
  position: absolute;
  top: 70%;
  left: 50%;
  z-index: 100;
  width: 100%;
  height: 718px;
  margin-top: -135px;
  transform: translate(-50%, -50%);
  object-fit: contain;
}

.popup-title {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  width: 272px;
  height: 330px;
  margin-top: -55px;
  color: #fff;
  font-family: $font-family-sf;
  font-size: 24px;
  font-weight: bold;
  transform: translate(-50%, -50%);
  text-align: center;
}
</style> -->

<style lang="scss" scoped>
.first-1000-dialog {
  position: relative;
  width: 272px;
  height: 330px;

  // margin: 0 auto;
  overflow: visible;

  .bg-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: visible;

    .lihua-img {
      position: absolute;
      top: 50%;
      left: 50%;
      z-index: -1;
      width: 352px;
      height: 225px;
      margin-top: -135px;
      transform: translate(-50%, -50%);
      object-fit: contain;
    }

    .light-img {
      position: absolute;
      top: 100%;
      left: 50%;
      z-index: -1;
      width: 100vw;
      height: 718px;
      margin-top: -135px;
      transform: translate(-50%, -50%);
      object-fit: contain;
    }

    .popup-title {
      position: absolute;
      top: 50%;
      left: 50%;
      z-index: 1;
      width: 272px;
      height: 330px;
      margin-top: -55px;
      color: #fff;
      font-family: $font-family-sf;
      font-size: 24px;
      font-weight: bold;
      transform: translate(-50%, -50%);
      text-align: center;
    }
  }

  .bg-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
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
    height: 100%;
    padding: 20px;
    color: #03242a;
    text-align: center;

    .income-box {
      margin-top: 25px;
      transform: rotate(-4deg);

      .label {
        color: transparent;
        font-family: $font-family-sf-black;
        font-size: 16px;
        font-weight: 900;
        line-height: 20px;
        margin-bottom: 5px;
        letter-spacing: -0.5px;
        background-image: linear-gradient(180deg, #fef959 0%, #fff 98%);
        background-clip: text;
        -webkit-text-stroke: 1.5px #168722;
      }

      .amount {
        padding: 0 0 10px;
        color: transparent;
        font-family: $font-family-sf-black;
        font-size: 48px;
        font-weight: 900;
        line-height: 38px;
        letter-spacing: -3px;
        background-image: linear-gradient(180deg, #fef959 0%, #fff 98%);
        background-clip: text;
        -webkit-text-stroke: 3px #168722;
      }
    }

    .desc {
      color: #2b1f00;
      font-family: $font-family-sf-medium;
      font-size: 15px;
      font-weight: 500;
      margin-top: 135px;
      line-height: 16px;
      letter-spacing: 0;
      text-align: left;
    }

    .price-box {
      margin-top: 15px;
      display: flex;
      align-items: flex-end;
      gap: 10px;

      .current-price {
        color: #ec421d;
        font-family: $font-family-sf-black;
        font-size: 32px;
        line-height: 32px;
        font-weight: 800;
      }

      .original-price {
        color: #666;
        font-family: $font-family-sf-medium;
        font-size: 16px;
        font-weight: 500;
        text-decoration: line-through;
      }
    }

    .start-btn {
      width: 212px;
      height: 48px;
      background: url('@/assets/images/ad-dialog/popup-btn@2x.png') center/cover no-repeat;
      color: #fff;
      font-family: $font-family-sf-medium;
      font-size: 18px;
      font-weight: 500;
      margin-top: 10px;
      line-height: 48px;
      border-radius: 22px;
      cursor: pointer;
      text-shadow: 0 2px 4px rgb(0 0 0 / 20%);

      &:active {
        opacity: 0.9;
      }
    }

    .note {
      color: #666;
      font-family: $font-family-sf;
      font-size: 12px;
      margin-top: 5px;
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
