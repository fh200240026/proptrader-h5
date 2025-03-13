<template>
  <div class="promotions-off-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/popup-promotions_off@2x.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />
      <div class="dialog-content">
        <div class="sale-title" :data-text="t('AD_DIALOG.PROMOTIONS_OFF.TITLE')">
          {{ t('AD_DIALOG.PROMOTIONS_OFF.TITLE') }}
        </div>
        <div class="discount">
          <span class="percent">{{ t('AD_DIALOG.PROMOTIONS_OFF.PERCENT') }}</span>
          <span class="off">{{ t('AD_DIALOG.PROMOTIONS_OFF.OFF') }}</span>
          <span class="up-to">{{ t('AD_DIALOG.PROMOTIONS_OFF.UP_TO') }}</span>
        </div>
        <div class="desc">{{ t('AD_DIALOG.PROMOTIONS_OFF.DESC') }}</div>
        <div class="grab-btn" @click="handleStart">{{ t('AD_DIALOG.PROMOTIONS_OFF.BUTTON') }}</div>
        <div class="note">{{ t('AD_DIALOG.PROMOTIONS_OFF.NOTE') }}</div>
      </div>
    </div>
    <div class="close-btn" v-show="imageLoaded && !isMinimized" @click.stop="handleClose">
      <van-icon name="cross" size="14" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'
import { POPUP_BURIAL_POINT_TYPE, POPUP_CODE } from '@/constants/enums'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { useHomeNewStore } from '@/stores/home-new'

const props = defineProps({
  isMinimized: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'update:canClose'])
const router = useRouter()
const imageLoaded = ref(false)
const { t } = useI18n()
const homeStore = useHomeNewStore()

onMounted(() => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.PROMOTIONS_OFF_SHOW
    })
  )
})

const handleImageLoad = () => {
  imageLoaded.value = true
  emit('update:canClose', true)
}

const handleStart = event => {
  // 如果是最小化状态，不执行任何操作
  if (props.isMinimized) {
    return
  }

  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.PROMOTIONS_OFF_CLICK
    })
  )

  // 如果有活动ID，跳转到活动详情页
  if (homeStore.homeData.promotionsLogId) {
    router.push({
      name: ROUTES.PROMOTION_DETAIL,
      params: { id: String(homeStore.homeData.promotionsLogId) }
    })
  } else {
    // 如果没有活动ID，跳转到活动页面
    router.push({
      name: ROUTES.PROMOTIONS,
      query: {
        popupCode: POPUP_CODE.PROMOTIONS_OFF
      }
    })
  }
  emit('close')
}

const handleClose = () => {
  // 如果是最小化状态，不执行关闭操作
  if (props.isMinimized) {
    return
  }

  emit('close')
}
</script>

<style lang="scss" scoped>
.promotions-off-dialog {
  position: relative;
  width: 300px;
  height: 300px;
  margin: 0 auto;
  overflow: visible;

  .bg-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: 12px;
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
    text-align: center;

    .sale-title {
      position: relative;
      color: #fff;
      font-family: $font-family-sf-black;
      font-size: 24px;
      font-weight: 900;
      margin-top: 10px;
      line-height: 30px;

      //   text-shadow:
      //     2.5px 2.5px 0 #f37d00,
      //     -2.5px 2.5px 0 #f37d00,
      //     2.5px -2.5px 0 #f37d00,
      //     -2.5px -2.5px 0 #f37d00,
      //     0 2.5px 0 #f37d00,
      //     0 -2.5px 0 #f37d00,
      //     -2.5px 0 0 #f37d00,
      //     2.5px 0 0 #f37d00,
      //     1.8px 1.8px 0 #f37d00,
      //     -1.8px 1.8px 0 #f37d00,
      //     1.8px -1.8px 0 #f37d00,
      //     -1.8px -1.8px 0 #f37d00,
      //     1.8px 0 0 #f37d00,
      //     -1.8px 0 0 #f37d00,
      //     0 1.8px 0 #f37d00,
      //     0 -1.8px 0 #f37d00;
      &::before {
        content: attr(data-text);
        position: absolute;
        -webkit-text-stroke: 6px #f37d00;
        z-index: -1;
      }
    }

    .discount {
      position: relative;
      margin-top: 40px;

      .percent {
        color: #157b2f;
        font-family: $font-family-sf-black;
        font-size: 56px;
        line-height: 1;
      }

      .off {
        color: #157b2f;
        font-family: $font-family-sf-black;
        font-size: 34px;
        margin-left: 5px;
      }

      .up-to {
        position: absolute;
        top: 0;
        right: 0;
        color: #157b2f;
        font-family: $font-family-sf;
        font-size: 16px;
        font-weight: 600;
        text-align: left;
      }
    }

    .desc {
      color: #157b2f;
      font-family: $font-family-sf;
      font-size: 12px;
      margin-top: 0;
    }

    .grab-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      min-width: 157px;
      height: 38px;
      background: linear-gradient(174deg, #ffba2f 25%, #f15b44 85%);
      color: #fff;
      font-family: $font-family-sf-bold;
      font-size: 18px;
      font-weight: 800;
      margin-top: 20px;
      line-height: 48px;
      border-radius: 24px;
      cursor: pointer;
      box-sizing: border-box;
      border: 1px solid #fff;
      box-shadow: 0 8px 22px 0 #1a8b3c;

      &:active {
        opacity: 0.9;
      }
    }

    .note {
      color: #fff;
      font-family: $font-family-sf;
      font-size: 12px;
      margin-top: 15px;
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
