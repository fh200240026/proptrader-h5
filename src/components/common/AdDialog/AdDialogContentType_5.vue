<template>
  <div class="promotion-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/ad-dialog_5@2x.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />
      <div class="dialog-content">
        <div class="title">{{ t('AD_DIALOG.WIN_20_OFF.TITLE') }}</div>
        <div class="subtitle">{{ t('AD_DIALOG.WIN_20_OFF.SUBTITLE') }}</div>
        <div class="coupon">
          <div class="coupon-value">
            <span class="coupon-value-number">{{ t('AD_DIALOG.WIN_20_OFF.COUPON_NUMBER') }}</span>
            <span class="coupon-value-off">{{ t('AD_DIALOG.WIN_20_OFF.COUPON_OFF') }}</span>
          </div>
        </div>
        <div class="start-btn" @click="handleStart">{{ t('AD_DIALOG.WIN_20_OFF.BUTTON') }}</div>
      </div>
    </div>
    <div class="close-btn" v-show="imageLoaded" @click.stop="handleClose">
      <van-icon name="cross" size="14" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const emit = defineEmits(['close', 'update:canClose'])
const imageLoaded = ref(false)
const { t } = useI18n()

const handleImageLoad = () => {
  imageLoaded.value = true
  emit('update:canClose', true)
}

const handleStart = () => {
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: { balance: 5000 }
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
  height: 300px;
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
    top: 25px;
    color: #f15c43;
    font-family: $font-family-sf-bold;
    font-size: 24px;
    font-weight: 900;
    text-align: center;
    line-height: 20px;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
    text-shadow:
      -2px -2px 0 #fff,
      2px -2px 0 #fff,
      -2px 2px 0 #fff,
      2px 2px 0 #fff;
  }

  .subtitle {
    position: absolute;
    top: 60px;
    padding: 0 20px;
    color: #333;
    font-family: $font-family-sf-bold;
    font-size: 17px;
    font-weight: 700;
    font-weight: bold;
    text-align: left;
    font-variation-settings: 'opsz' auto;
    margin-bottom: 8px;
    line-height: 22px;
    letter-spacing: 0;
  }

  .coupon {
    position: absolute;
    top: 120px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 200px;
    margin: 0 50px;
    padding: 10px 30px;
    background: #eefdff;
    border: 1px solid #cadedb;
    border-radius: 8px;
    margin-bottom: 24px;
  }

  .coupon-value {
    color: #006b78;
    text-align: center;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;

    .coupon-value-number {
      margin: 0 10px;
      font-family: $font-family-sf-black;
      font-size: 50px;
    }

    .coupon-value-off {
      font-family: $font-family-sf-black;
      font-size: 28px;
    }
  }

  .start-btn {
    position: absolute;
    top: 235px;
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
    font-variation-settings: 'opsz' auto;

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
