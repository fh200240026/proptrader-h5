<template>
  <div class="image-dialog">
    <!-- <img
      class="ad-img"
      :src="popupData.picUrl"
      @load="handleImageLoad"
      v-loading="!imageLoaded"
      @click="handleGo"
    /> -->
    <img
      class="bg-img"
      src="@/assets/images/ad-dialog/ad-dialog_0.jpg"
      @load="handleImageLoad"
      v-loading="!imageLoaded"
    />
    <div class="dialog-content">
      <div class="start-btn" @click="handleStart">{{ t('AD_DIALOG.FREE_1000.BUTTON') }}</div>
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

const props = defineProps({
  popupData: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close', 'update:canClose'])
const router = useRouter()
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
.image-dialog {
  position: relative;
  width: 320px;
  height: 320px;
  margin: 0 auto;
  overflow: visible;
}

.bg-img {
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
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

  .start-btn {
    position: absolute;
    top: 200px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 157px;
    height: 42px;
    background: linear-gradient(180deg, #e2fad9 0%, #46c4ff 100%);
    color: #106375;
    font-family: $font-family-sf-heavy;
    font-size: 15px;
    font-weight: 800;
    text-align: center;
    border-radius: 250px;
    border-image: linear-gradient(180deg, #fff4d2 0%, #dcf4ff 100%) 2;
    letter-spacing: 0;
    padding-right: 12px;

    &::after {
      position: absolute;
      top: 52%;
      right: 20px;
      width: 6px;
      height: 6px;
      content: '';
      border-top: 2px solid #106375;
      border-right: 2px solid #106375;
      transform: translateY(-50%) rotate(45deg);
    }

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
</style>
