<template>
  <div class="promotion-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/ad-dialog_2@2x.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />
      <div class="dialog-content">
        <div class="title">{{ t('AD_DIALOG.FREE_TRIAL.TITLE') }}</div>
        <div class="subtitle">
          {{ t('AD_DIALOG.FREE_TRIAL.SUBTITLE') }}
          <span class="highlight">{{ t('AD_DIALOG.FREE_TRIAL.DISCOUNT') }}</span>
        </div>
        <div class="coupon">
          <div class="coupon-value">
            <span class="coupon-value-number">20 </span>
            <span class="coupon-value-percent">%</span>
            <span class="coupon-value-off">{{ t('AD_DIALOG.FREE_TRIAL.COUPON_OFF') }}</span>
          </div>
        </div>
        <div class="start-btn" @click="handleStart">{{ t('AD_DIALOG.FREE_TRIAL.BUTTON') }}</div>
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
import { ROUTES } from '@/constants/routes'
import { POPUP_BURIAL_POINT_TYPE, POPUP_CODE } from '@/constants/enums'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const emit = defineEmits(['close', 'update:canClose'])
const imageLoaded = ref(false)
const { t } = useI18n()

onMounted(() => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.FREE_TRAIL_SHOW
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
      pointType: POPUP_BURIAL_POINT_TYPE.FREE_TRAIL_CLICK
    })
  )

  router.push({
    name: ROUTES.FREE_TRIAL,
    query: {
      popupCode: POPUP_CODE.FREE_TRAIL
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

<style lang="scss" scoped>
.promotion-dialog {
  position: relative;
  width: 290px;
  height: 326px;
  margin: 0 auto;
  overflow: visible;

  .bg-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .bg-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .dialog-content {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    padding: 10px;
    text-align: center;
  }

  .title {
    position: absolute;
    top: 30px;
    padding: 0 20px;
    color: #333;
    font-family: $font-family-sf-bold;
    font-size: 20px;
    font-weight: 700;
    text-align: center;
    line-height: 18px;
    letter-spacing: 0;
  }

  .subtitle {
    position: absolute;
    top: 80px;
    padding: 0 10px;
    color: #333;
    font-family: $font-family-sf;
    font-size: 16px;
    font-weight: 600;
    text-align: center;
    line-height: 18px;
    letter-spacing: -0.5px;

    .highlight {
      color: #007c8c;
      font-family: $font-family-sf-bold;
      font-weight: 700;
    }
  }

  .coupon {
    position: absolute;
    top: 130px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 250px;
  }

  .coupon-value {
    color: #006b78;
    font-family: $font-family-sf-black;
    letter-spacing: -1.5px;

    .coupon-value-number {
      font-family: $font-family-sf-black;
      font-size: 50px;
      font-weight: 900;
    }

    .coupon-value-percent {
      font-family: $font-family-sf-heavy;
      font-size: 32px;
      font-weight: 800;
      margin-left: -8px;
    }

    .coupon-value-off {
      font-family: $font-family-sf-heavy;
      font-size: 32px;
      font-weight: 800;
      margin-left: 10px;
    }
  }

  .start-btn {
    position: absolute;
    top: 255px;
    width: 250px;
    height: 44px;
    background: #f15b44;
    color: #fff;
    font-family: $font-family-sf-bold;
    font-size: 18px;
    font-weight: 500;
    text-align: center;
    border-radius: 22px;
    cursor: pointer;
    line-height: 44px;
    letter-spacing: 0;

    &:active {
      opacity: 0.9;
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
