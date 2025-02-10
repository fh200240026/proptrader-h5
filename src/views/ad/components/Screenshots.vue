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
        <div class="screenshot-card" @click="isMobile && handlePreview(index)">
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

    <Teleport to="body">
      <van-image-preview
        v-model:show="showPreview"
        :images="previewImages"
        :start-position="currentIndex"
        :show-index="false"
        :max-zoom="3"
        :min-zoom="1"
        :closeable="true"
        :close-icon-position="'top-left'"
        :swipe-duration="0"
        :immediate="true"
        :close-on-popstate="true"
        :close-on-click-overlay="true"
        :close-on-click-image="false"
        :loop="true"
        @change="handlePreviewChange"
        @close="handlePreviewClose"
      >
        <template #image="{ src, style, onLoad }">
          <img :src="src" :style="style" @load="onLoad" />
        </template>
        <template #cover>
          <div class="custom-cover">
            <button
              class="van-image-preview__swipe-button van-image-preview__swipe-button--prev"
              @click="handlePrevImage"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>
            <button
              class="van-image-preview__swipe-button van-image-preview__swipe-button--next"
              @click="handleNextImage"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M9.59 7.41L11 6l6 6-6 6-1.41-1.41L13.17 12z" />
              </svg>
            </button>
          </div>
        </template>
      </van-image-preview>
    </Teleport>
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
  { title: '', image: screenshot1 },
  { title: '', image: screenshot2 },
  { title: '', image: screenshot3 },
  { title: '', image: screenshot4 },
  { title: '', image: screenshot5 },
  { title: '', image: screenshot6 },
  { title: '', image: screenshot7 },
  { title: '', image: screenshot8 },
  { title: '', image: screenshot9 }
])

const previewImages = ref(screenshots.value.map(item => item.image))
const showPreview = ref(false)
const currentIndex = ref(0)
const isFirstSlide = ref(true)
const isLastSlide = ref(false)
const swipeRef = ref(null)
const isMobile = ref(false)

const checkMobile = () => {
  const hasTouchScreen = navigator.maxTouchPoints > 0 || 'ontouchstart' in window
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  )
  const isNarrowScreen = window.innerWidth <= 600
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

const handlePreview = index => {
  currentIndex.value = index
  showPreview.value = true
}

const handlePreviewChange = index => {
  currentIndex.value = index
  onChange(index)
  swipeRef.value?.swipeTo(index)
}

const handlePreviewClose = () => {
  showPreview.value = false
}

const handlePrevImage = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  } else {
    currentIndex.value = screenshots.value.length - 1
  }
  currentIndex.value = currentIndex.value
  swipeRef.value?.swipeTo(currentIndex.value)
}

const handleNextImage = () => {
  if (currentIndex.value < screenshots.value.length - 1) {
    currentIndex.value++
  } else {
    currentIndex.value = 0
  }
  currentIndex.value = currentIndex.value
  swipeRef.value?.swipeTo(currentIndex.value)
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
  }

  .screenshot-card {
    margin-right: 12px;
    position: relative;
    height: 100%;
    background: #f8f9fa;
    overflow: hidden;
    border-width: 0;
    box-shadow:
      0 1px 2px 0 rgb(60 64 67 / 30%),
      0 1px 3px 1px rgb(60 64 67 / 15%);
    border-radius: 8px;
    cursor: pointer;
    transition: transform 0.2s ease-in-out;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
}

.custom-cover {
  position: fixed;
  inset: 0;
  z-index: 100;
  pointer-events: none;

  .van-image-preview__swipe-button {
    position: fixed;
    top: 50%;
    z-index: 2002;
    width: 48px;
    height: 48px;
    min-width: 40px;
    min-height: 40px;
    padding: 12px;
    transform: translateY(-50%);
    background-color: #fff;
    border-radius: 50%;
    cursor: pointer;
    background-position: center;
    background-repeat: no-repeat;
    box-shadow:
      0 1px 2px rgb(60 64 67 / 30%),
      0 2px 6px 2px rgb(60 64 67 / 15%);
    box-sizing: border-box;
    color: rgb(32 33 36);
    fill: rgb(32 33 36);
    stop-color: rgb(32 33 36);
    -webkit-tap-highlight-color: rgb(0 0 0 / 0%);
    will-change: transform, opacity;
    transition: all 0.2s ease;
    pointer-events: auto;
    border: none;
    outline: none;

    &:hover {
      background-color: rgb(248 249 250);
      transform: translateY(-50%) scale(1.05);
      box-shadow:
        0 1px 3px rgb(60 64 67 / 40%),
        0 4px 8px rgb(60 64 67 / 20%);
    }

    &:active {
      background-color: rgb(232 234 237);
      transform: translateY(-50%) scale(0.95);
    }

    &--prev {
      left: 16px;
    }

    &--next {
      right: 16px;
    }

    svg {
      width: 24px;
      height: 24px;
      fill: rgb(95 99 104);
    }
  }
}
</style>
