<template>
  <div class="promotion-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/ad-dialog_2.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />
      <div class="dialog-content">
        <div class="title">Congratulations!</div>
        <div class="subtitle">Get a free chance to take part<br />in a $1,000 challenge</div>
        <div class="amount-wrapper">
          <div class="amount">$10000</div>
          <div class="up-to">UP TO</div>
          <div class="free-tag">FREE</div>
        </div>
        <div class="start-btn" @click="handleStart">Use Now</div>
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

const router = useRouter()
const emit = defineEmits(['close', 'update:canClose'])
const imageLoaded = ref(false)

const handleImageLoad = () => {
  imageLoaded.value = true
  emit('update:canClose', true)
}

const handleStart = () => {
  router.push({ name: ROUTES.FREE_TRIAL })
  emit('close')
}

const handleClose = () => {
  emit('close')
}
</script>

<style lang="scss" scoped>
.promotion-dialog {
  position: relative;
  width: 280px;
  height: 280px;
  margin: 0 auto;
  border-radius: 12px;
  overflow: visible;

  .bg-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 12px;
    overflow: hidden;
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
    color: #f15b44;
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 12px;
  }

  .subtitle {
    color: #333;
    font-size: 16px;
    margin-bottom: 20px;
    line-height: 1.4;
  }

  .amount-wrapper {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 200px;
    height: 60px;
    padding: 4px;
    background: #e8fff4;
    border: 2px solid #00c087;
    border-radius: 8px;
    margin-bottom: 24px;
  }

  .amount {
    color: #00c087;
    font-size: 32px;
    font-weight: bold;
    line-height: 1;
  }

  .up-to {
    color: #00c087;
    font-size: 12px;
    font-weight: 500;
    margin-top: 2px;
  }

  .free-tag {
    position: absolute;
    top: -10px;
    right: -10px;
    padding: 2px 8px;
    background: #f15b44;
    color: #fff;
    font-size: 12px;
    font-weight: 500;
    border-radius: 10px;
  }

  .start-btn {
    width: 200px;
    height: 44px;
    line-height: 44px;
    background: #f15b44;
    color: #fff;
    font-size: 16px;
    font-weight: 500;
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
