<template>
  <div class="promotion-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/ad-dialog_3-outline_text@2x.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />
      <div class="dialog-content">
        <div class="title">{{ t('AD_DIALOG.FREE_CHALLENGE.TITLE') }}</div>
        <div class="subtitle">
          {{ t('AD_DIALOG.BUY_ONE_GET_ONE.SUBTITLE_1') }}
          <span class="highlight">{{ t('AD_DIALOG.BUY_ONE_GET_ONE.SUBTITLE_UP_TO') }}</span
          ><br />
          <span class="amount">{{ t('AD_DIALOG.BUY_ONE_GET_ONE.AMOUNT') }}</span>
          {{ t('AD_DIALOG.BUY_ONE_GET_ONE.SUBTITLE_2') }}
        </div>
        <!-- <div class="amount-box">
          <div class="amount-value">$10,000</div>
          <div class="up-to">UP TO</div>
        </div> -->
        <div class="start-btn" @click="handleStart">{{ t('AD_DIALOG.FREE_CHALLENGE.BUTTON') }}</div>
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
import { asyncWindowOpen } from '@/utils/window-utils'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const emit = defineEmits(['close', 'update:canClose'])
const imageLoaded = ref(false)
const { t } = useI18n()

const props = defineProps({
  popupData: {
    type: Object,
    required: true
  }
})

const handleImageLoad = () => {
  imageLoaded.value = true
  emit('update:canClose', true)
}

const handleStart = () => {
  console.log('props.popupData: ', props.popupData)
  const { linkType, link, query } = props.popupData
  if (linkType === 0) {
    // 内部链接跳转
    router.push({ name: link, query })
  } else if (linkType === 1) {
    // 外部链接跳转
    asyncWindowOpen(link)
  }
  handleClose()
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
  height: 320px;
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

  // .subtitle {
  //   position: absolute;
  //   top: 60px;
  //   padding: 0 20px;
  //   color: #333;
  //   font-family: $font-family-sf;
  //   font-size: 16px;
  //   font-weight: 500;
  //   text-align: center;
  //   line-height: 18px;
  //   letter-spacing: 0;

  //   .highlight {
  //     color: #007c8c;
  //     font-family: $font-family-sf-bold;
  //     font-weight: 700;
  //   }

  //   .amount {
  //     color: #007c8c;
  //     font-family: $font-family-sf-bold;
  //     font-weight: 700;
  //   }
  // }

  .amount-box {
    position: absolute;
    top: 135px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 250px;
    height: 80px;
    font-family: $font-family-sf-bold;
    font-weight: 900;
    text-align: center;
    margin-bottom: 24px;
    letter-spacing: 0;
  }

  .amount-value {
    background: linear-gradient(180deg, #fef959 0%, #fff 98%);
    background-clip: text;
    color: transparent;
    font-family: $font-family-sf-black;
    font-size: 44px;
    line-height: 38px;
    font-weight: 900;
    letter-spacing: -4px;
    -webkit-text-stroke: 2.5px #168722;
  }

  .up-to {
    color: #168722;
    font-family: $font-family-sf;
    font-size: 15px;
    line-height: 16px;
    font-weight: 700;
    margin-top: 8px;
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
