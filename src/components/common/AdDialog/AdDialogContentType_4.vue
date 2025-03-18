<template>
  <div class="promotion-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/ad-dialog_4@2x.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />
      <div class="dialog-content">
        <div class="title">{{ t('AD_DIALOG.RETRY_20_OFF.TITLE') }}</div>
        <div class="subtitle">
          {{ t('AD_DIALOG.RETRY_20_OFF.SUBTITLE_1') }}<br />
          {{ t('AD_DIALOG.RETRY_20_OFF.SUBTITLE_2') }}
          <span class="highlight">{{ t('AD_DIALOG.RETRY_20_OFF.DISCOUNT') }}</span
          ><br />
          <span class="highlight">{{ t('AD_DIALOG.RETRY_20_OFF.SUBTITLE_3') }}</span>
          {{ t('AD_DIALOG.RETRY_20_OFF.SUBTITLE_4') }}
        </div>

        <div class="coupon">
          <div class="coupon-value">
            <span class="coupon-value-number"
              >{{ t('AD_DIALOG.RETRY_20_OFF.COUPON_NUMBER') }}
            </span>
            <span class="coupon-value-percent">{{
              t('AD_DIALOG.RETRY_20_OFF.COUPON_PERCENT')
            }}</span>
            <span class="coupon-value-off">{{ t('AD_DIALOG.RETRY_20_OFF.COUPON_OFF') }}</span>
          </div>
          <div class="coupon-tip">
            {{ t('AD_DIALOG.RETRY_20_OFF.COUPON_TIP') }}
          </div>
        </div>
        <div class="start-btn" @click="handleStart">{{ t('AD_DIALOG.RETRY_20_OFF.BUTTON') }}</div>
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
  router.push({ name: ROUTES.ADD_CHALLENGE })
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
  width: 296px;
  height: 336px;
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
    padding: 20px;
    text-align: center;
  }

  .title {
    position: absolute;
    top: 25px;
    left: 30px;
    color: #333;
    font-family: $font-family-sf-medium;
    font-size: 16px;
    font-weight: 500;
    text-align: left;
    line-height: 20px;
    letter-spacing: 0;
  }

  .subtitle {
    position: absolute;
    top: 55px;
    left: 30px;
    color: #333;
    font-family: $font-family-sf-medium;
    font-size: 14px;
    font-weight: 500;
    text-align: left;
    line-height: 18px;
    letter-spacing: -0.5px;

    .highlight {
      color: #007c8c;
      font-family: $font-family-sf-bold;
      font-weight: 700;
    }

    .amount {
      color: #007c8c;
      font-family: $font-family-sf-bold;
      font-weight: 700;
    }
  }

  .coupon {
    position: absolute;
    top: 125px;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 94px;
    margin: 0 50px;
    padding: 10px 30px;
    background: #eefdff;
    border: 1px solid #cadedb;
    border-radius: 8px;
    margin-bottom: 24px;
  }

  .coupon-value {
    display: flex;
    justify-content: center;

    // align-items: flex-end;
    color: #006b78;
    text-align: center;
    letter-spacing: 0;
    padding-bottom: 15px;
    margin-top: -10px;
    border-bottom: 1px dashed rgba(#007a4a, 0.2);

    .coupon-value-number {
      margin: -5px 10px 0;
      font-family: $font-family-sf-black;
      font-size: 46px;
      font-weight: 900;
      line-height: 16px;
    }

    .coupon-value-percent {
      font-family: $font-family-sf-heavy;
      font-size: 26px;
      font-weight: 800;
      line-height: 16px;
      margin-left: -8px;
    }

    .coupon-value-off {
      font-family: $font-family-sf-heavy;
      font-size: 26px;
      font-weight: 800;
      line-height: 16px;
      margin-left: 10px;
    }
  }

  .coupon-tip {
    position: absolute;
    top: 65px;
    width: 100%;
    color: #006b78;
    font-family: $font-family-sf;
    font-size: 10px;
    font-weight: normal;
    text-align: center;
    opacity: 0.7;
    line-height: 11px;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
  }

  .discount {
    color: #00c087;
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 8px;
  }

  .validity {
    color: #999;
    font-size: 11px;
    line-height: 1.4;
  }

  .start-btn {
    position: absolute;
    top: 270px;
    width: 180px;
    height: 44px;
    background: #f15b44;
    color: #fff;
    font-family: $font-family-sf-bold;
    font-size: 18px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
    border-radius: 22px;
    cursor: pointer;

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
