<template>
  <div class="screenshots-section">
    <van-swipe
      ref="swipeRef"
      class="screenshot-carousel"
      :loop="false"
      :width="isMobile ? 130 : 155"
      :show-indicators="false"
      :stop-propagation="true"
      :touchable="true"
      :initial-swipe="0"
      :allow-touch-move="true"
      @change="onChange"
    >
      <van-swipe-item v-for="(screenshot, index) in screenshots" :key="index" class="swipe-item">
        <div class="screenshot-card">
          <img :src="screenshot.image" :alt="screenshot.title" />
        </div>
      </van-swipe-item>
    </van-swipe>
    <button v-if="!isMobile" class="scroll-button prev" @click="prevSlide" :disabled="isFirstSlide">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
      </svg>
    </button>
    <button v-if="!isMobile" class="scroll-button next" @click="nextSlide" :disabled="isLastSlide">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M9.59 7.41L11 6l6 6-6 6-1.41-1.41L13.17 12z" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import screenshot1 from '@/assets/images/ad/1@0.75x.jpg'
import screenshot2 from '@/assets/images/ad/2@0.75x.jpg'
import screenshot3 from '@/assets/images/ad/3@0.75x.jpg'
import screenshot4 from '@/assets/images/ad/4@0.75x.jpg'
import screenshot5 from '@/assets/images/ad/5@0.75x.jpg'
import screenshot6 from '@/assets/images/ad/6@0.75x.jpg'
import screenshot7 from '@/assets/images/ad/7@0.75x.jpg'
import screenshot8 from '@/assets/images/ad/8@0.75x.jpg'
import screenshot9 from '@/assets/images/ad/9@0.75x.jpg'

const screenshots = ref([
  {
    title: '',
    image: screenshot1
  },
  {
    title: '',
    image: screenshot2
  },
  {
    title: '',
    image: screenshot3
  },
  {
    title: '',
    image: screenshot4
  },
  {
    title: '',
    image: screenshot5
  },
  {
    title: '',
    image: screenshot6
  },
  {
    title: '',
    image: screenshot7
  },
  {
    title: '',
    image: screenshot8
  },
  {
    title: '',
    image: screenshot9
  }
])

const isFirstSlide = ref(true)
const isLastSlide = ref(false)

const swipeRef = ref(null)

const isMobile = ref(false)

const checkMobile = () => {
  // 检查是否存在触摸事件支持
  const hasTouchScreen = navigator.maxTouchPoints > 0 || 'ontouchstart' in window

  // 检查 userAgent 是否包含移动设备特征
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  )

  // 检查屏幕宽度
  const isNarrowScreen = window.innerWidth <= 600

  // 综合判断：满足触摸屏特征或移动设备特征，且屏幕宽度较窄
  isMobile.value = (hasTouchScreen || isMobileUA) && isNarrowScreen
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})

const prevSlide = () => {
  swipeRef.value?.prev()
}

const nextSlide = () => {
  swipeRef.value?.next()
}

const onChange = index => {
  isFirstSlide.value = index === 0
  isLastSlide.value = index === screenshots.value.length - 1
}
</script>

<style lang="scss" scoped>
.screenshots-section {
  position: relative;
  height: 300px;
  margin: 32px 0;
  border-radius: 8px;
  overflow: hidden;
  padding: 0;
  max-width: 860px;

  @media (width <= 600px) {
    height: 250px;
  }

  .scroll-button {
    position: absolute;
    top: 50%;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 48px;
    height: 48px;
    background: rgb(255 255 255 / 90%);
    transform: translateY(-50%);
    border: none;
    border-radius: 50%;
    cursor: pointer;
    box-shadow:
      0 1px 2px rgb(60 64 67 / 30%),
      0 2px 6px 2px rgb(60 64 67 / 15%);
    transition: background-color 0.2s;

    &:hover {
      background: rgb(255 255 255);
    }

    &.prev {
      left: 16px;
    }

    &.next {
      right: 16px;
    }

    svg {
      width: 24px;
      height: 24px;
      fill: rgb(95 99 104);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      background: rgb(255 255 255 / 70%);
    }
  }
}

.screenshot-carousel {
  width: 100%;
  height: 100%;

  :deep(.van-swipe__track) {
    display: flex;
    align-items: center;
    padding-right: 32px;
    width: 100%;
  }

  :deep(.van-swipe-item) {
    flex-shrink: 0;

    // &:not(:last-child) {
    //   .screenshot-card {
    //     margin-right: 15px;
    //   }
    // }
  }

  .screenshot-card {
    margin-right: 12px;
    position: relative;
    height: 100%;
    background: #f8f9fa;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 1px 2px rgb(0 0 0 / 10%);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
}
</style>
