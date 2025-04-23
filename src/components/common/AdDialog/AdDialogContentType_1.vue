<template>
  <div class="promotion-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/ad-dialog_1-outline_text@2x.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />
      <div class="dialog-content">
        <!-- <div class="price">$19.8</div>
        <div class="equal-amount-wrapper">
          <div class="equal">=</div>
          <div class="amount">$2,000</div>
        </div> -->
        <div class="desc">{{ t('AD_DIALOG.FIRST2000.DESC') }}</div>
        <div class="note">{{ t('AD_DIALOG.FIRST2000.NOTE') }}</div>
        <div class="start-btn" @click="handleStart">{{ t('AD_DIALOG.FIRST2000.BUTTON') }}</div>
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
      pointType: POPUP_BURIAL_POINT_TYPE.FIRST2000_SHOW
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
      pointType: POPUP_BURIAL_POINT_TYPE.FIRST2000_CLICK
    })
  )

  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      popupCode: POPUP_CODE.FIRST2000,
      balance: 2000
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
  width: 290.5px;
  height: 327px;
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
    color: #03242a;
    text-align: center;
  }

  .price {
    position: absolute;
    top: 35px;
    left: 50%;
    width: 197px;
    height: 48px;
    background: #03242a;
    color: transparent;
    font-family: $font-family-sf-black;
    font-size: 48px;
    font-weight: 900;
    text-align: center;
    transform: translateX(-50%);
    border-radius: 4px;
    opacity: 1;
    line-height: 38px;
    letter-spacing: -3px;
    background-image: linear-gradient(180deg, #fef959 0%, #fff 98%);
    background-clip: text;
    -webkit-text-stroke: 2.5px #168722;

    // &::after {
    //   content: '$19.8';
    //   position: absolute;
    //   top: 0;
    //   left: 50%;
    //   transform: translateX(-50%);
    //   z-index: 1;
    //   color: transparent;
    //   -webkit-text-stroke: 2px #168722; /* 描边颜色 */
    //   text-stroke: 2px #168722; /* 描边颜色 */
    // }
  }

  .equal-amount-wrapper {
    position: absolute;
    top: 80px;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 28px;
    background: linear-gradient(180deg, #fef959 0%, #fff 98%);
    font-size: 28px;
    text-align: center;
    gap: 0;
    letter-spacing: -2px;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    -webkit-text-stroke: 2.5px #168722;
  }

  .equal {
    font-family: $font-family-sf-black;
    font-weight: 800;
  }

  .amount {
    font-family: $font-family-sf-black;
    font-weight: 800;
  }

  .desc {
    position: absolute;
    top: 155px;
    padding: 0 20px;
    color: #333;
    font-family: $font-family-sf-bold;
    font-size: 17px;
    font-weight: 700;
    text-align: left;
    margin-bottom: 8px;
    line-height: 22px;
    letter-spacing: 0;
  }

  .note {
    position: absolute;
    top: 205px;
    padding: 0 20px;
    color: rgb(3 36 42 / 60%);
    font-size: 12px;
    line-height: 16px;
    margin-bottom: 20px;
    text-align: left;
  }

  .start-btn {
    position: absolute;
    top: 260px;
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
