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
        <div class="screenshot-card" @click="isMobile && previewImage(index)">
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
import { showImagePreview } from 'vant'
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

// 预览图片
const previewImage = index => {
  console.log('打开预览，index:', index)
  let currentIndex = index
  const instance = showImagePreview({
    images: screenshots.value.map(item => item.image),
    startPosition: index,
    closeable: true,
    closeIconPosition: 'top-left',
    className: 'screenshot-preview',
    showIndex: false,
    maxZoom: 3,
    minZoom: 1,
    swipeDuration: 300,
    closeOnPopstate: true,
    closeOnClickOverlay: true,
    closeOnClickImage: false,
    loop: true,
    onChange: idx => {
      console.log('idx: ', idx)
      currentIndex = idx
      // 同步外部轮播图状态
      onChange(idx)
      swipeRef.value?.swipeTo(idx)
    },
    onScale: params => {
      console.log('缩放:', params)
    },
    onClose: () => {
      console.log('触发关闭回调')
      // 移除导航按钮
      const prevButton = document.querySelector('.van-image-preview__swipe-button--prev')
      const nextButton = document.querySelector('.van-image-preview__swipe-button--next')
      prevButton?.remove()
      nextButton?.remove()
    },
    onOpen: () => {
      console.log('触发打开回调')
      console.log('预览实例方法:', instance)
      // 添加导航按钮
      setTimeout(() => {
        const swipe = document.querySelector('.van-image-preview .van-swipe')
        if (swipe) {
          const prevButton = document.createElement('button')
          const nextButton = document.createElement('button')

          prevButton.className =
            'van-image-preview__swipe-button van-image-preview__swipe-button--prev'
          nextButton.className =
            'van-image-preview__swipe-button van-image-preview__swipe-button--next'

          // 添加全局点击事件监听
          const handleClick = e => {
            // 检查点击的元素是否是图片或按钮
            const isImage = e.target.classList.contains('van-image-preview__image')
            const isButton =
              e.target.classList.contains('van-image-preview__swipe-button--prev') ||
              e.target.classList.contains('van-image-preview__swipe-button--next') ||
              e.target.closest('.van-image-preview__swipe-button--prev') ||
              e.target.closest('.van-image-preview__swipe-button--next')

            // 如果点击的不是图片也不是按钮，则关闭预览
            if (!isImage && !isButton) {
              instance.close()
            }
          }

          // 添加点击事件监听
          document.querySelector('.van-image-preview').addEventListener('click', handleClick)

          // 在关闭时移除事件监听
          const originalClose = instance.close
          instance.close = () => {
            document.querySelector('.van-image-preview')?.removeEventListener('click', handleClick)
            originalClose()
          }

          prevButton.addEventListener('click', () => {
            console.log('点击上一张')
            // 使用实例方法切换到上一张
            if (currentIndex > 0) {
              currentIndex--
            } else {
              currentIndex = screenshots.value.length - 1
            }
            instance.toggle(true)
            instance.open({
              images: screenshots.value.map(item => item.image),
              startPosition: currentIndex,
              closeable: true,
              closeIconPosition: 'top-left',
              className: 'screenshot-preview',
              showIndex: false,
              maxZoom: 3,
              minZoom: 1,
              swipeDuration: 300,
              closeOnPopstate: true,
              closeOnClickOverlay: true,
              closeOnClickImage: false,
              loop: true
            })
          })

          nextButton.addEventListener('click', () => {
            console.log('点击下一张')
            // 使用实例方法切换到下一张
            if (currentIndex < screenshots.value.length - 1) {
              currentIndex++
            } else {
              currentIndex = 0
            }
            instance.toggle(true)
            instance.open({
              images: screenshots.value.map(item => item.image),
              startPosition: currentIndex,
              closeable: true,
              closeIconPosition: 'top-left',
              className: 'screenshot-preview',
              showIndex: false,
              maxZoom: 3,
              minZoom: 1,
              swipeDuration: 300,
              closeOnPopstate: true,
              closeOnClickOverlay: true,
              closeOnClickImage: false,
              loop: true
            })
          })

          swipe.appendChild(prevButton)
          swipe.appendChild(nextButton)
        }
      }, 0)
    }
  })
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

.van-image-preview__overlay {
  background-color: rgb(0 0 0 / 70%);
}

:deep(.van-image-preview) {
  .van-image-preview__index {
    display: none;
  }

  .van-image-preview__image {
    width: 100vw;
    height: 100vh;
  }

  .van-image-preview__overlay {
    background-color: #000;
  }

  // 顶部返回按钮
  .van-image-preview__close-icon {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    width: 100%;
    height: 56px;
    padding: 0 16px;
    background: linear-gradient(to bottom, rgb(0 0 0 / 50%), transparent);
    color: #fff;
    font-size: 24px;

    &::before {
      content: '';
      position: absolute;
      left: 16px;
      width: 24px;
      height: 24px;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23FFFFFF"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>');
      background-size: contain;
    }
  }

  // 左右切换按钮
  .van-swipe__track {
    &::before,
    &::after {
      position: fixed;
      top: 50%;
      z-index: 10;
      width: 48px;
      height: 48px;
      content: '';
      transform: translateY(-50%);
      background-color: rgb(255 255 255 / 90%);
      border-radius: 50%;
      cursor: pointer;
      background-position: center;
      background-repeat: no-repeat;
      box-shadow:
        0 1px 2px rgb(60 64 67 / 30%),
        0 2px 6px 2px rgb(60 64 67 / 15%);
    }

    &::before {
      left: 16px;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%235F6368"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>');
    }

    &::after {
      right: 16px;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%235F6368"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>');
    }
  }

  .van-image-preview__cover {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
  }

  .van-swipe {
    height: 100%;
  }

  .van-swipe-item {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
}
</style>
