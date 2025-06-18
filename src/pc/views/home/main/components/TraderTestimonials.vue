<template>
  <div class="trader-testimonials">
    <h2 class="section-title" v-html="t('HOME.TRADER_TESTIMONIALS.TITLE')"></h2>
    <div class="testimonials-slider-container">
      <div
        class="testimonials-slider"
        v-optional-scroll="{
          enabled: true,
          speed: 30,
          direction: 'left',
          hover: true,
          manualScroll: true,
          infinite: true,
          inertia: { enabled: true, force: 0.1, threshold: 0.5 },
          reset: {
            enabled: false,
            resetStartPauseTime: 1000,
            resetEndPauseTime: 1000
          }
        }"
      >
        <!-- <div class="slider-blur slider-blur-left"></div>
      <div class="slider-blur slider-blur-right"></div> -->
        <div class="testimonials-slider-content">
          <div
            v-for="(trader, index) in videoData"
            :key="trader.name + index"
            class="testimonial-card"
            @mousedown="onCardMouseDown"
            @click="onCardClick(trader)"
          >
            <div class="video-preview">
              <img :src="trader.picUrl" class="trader-image" alt="trader" />
            </div>
            <div class="trader-info">
              <div class="name-country">
                <span
                  v-if="trader.countryCode"
                  :class="['flag-icon', `flag-icon-${trader.countryCode.toLowerCase()}`]"
                ></span>
                <span class="name">{{ trader.name }}</span>
              </div>
              <span class="payout">{{
                t('HOME.TRADER_TESTIMONIALS.PAYOUT', {
                  amount: trader.payout?.toLocaleString() || '0'
                })
              }}</span>
              <!-- <div class="play-button" @click.stop="playVideo(trader.videoUrl)">
                <img src="@/assets/images/home/home-video-start@2x.png" class="play-icon" />
              </div> -->
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="button-container">
      <StartChallengeButton />
    </div>

    <!-- 视频播放器组件 -->
    <VideoPlayer
      v-model:visible="videoPlayerVisible"
      :video-url="currentVideoUrl"
      @close="closeVideoPlayer"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useHomeDataStore } from '@/stores/home-data'
import { useI18n } from 'vue-i18n'
import StartChallengeButton from './StartChallengeButton.vue'
import VideoPlayer from '@/components/common/VideoPlayer.vue'
import { showToast } from 'vant'

defineOptions({
  name: 'TraderTestimonials'
})

const homeDataStore = useHomeDataStore()
const { t } = useI18n()

// 将原始videoData数据拼接多次以实现更平滑的无限滚动
const originalVideoData = computed(() => homeDataStore.homeData?.videoData || [])
const videoData = computed(() => {
  // 原始数据
  const original = originalVideoData.value

  // 如果数据为空，直接返回
  if (original.length === 0) return []

  // 拼接原始数据2次，确保足够长的内容
  return [...original, ...original]
})

// 视频播放相关状态
const videoPlayerVisible = ref(false)
const currentVideoUrl = ref('')

// 播放视频
const playVideo = videoUrl => {
  if (!videoUrl) {
    showToast('This trader has no video')
    return
  }
  currentVideoUrl.value = videoUrl
  videoPlayerVisible.value = true
}

// 关闭视频播放器
const closeVideoPlayer = () => {
  videoPlayerVisible.value = false
  currentVideoUrl.value = ''
}

// Note: All previous custom scrolling logic (refs, state, functions, watchers, lifecycle hooks for scroll)
// has been removed as v-optional-scroll will handle it.

const isDragging = ref(false)
let dragStartX = 0
let dragStartY = 0

function onCardMouseDown(e) {
  isDragging.value = false
  dragStartX = e.clientX
  dragStartY = e.clientY
  window.addEventListener('mousemove', onCardMouseMove)
  window.addEventListener('mouseup', onCardMouseUp)
}

function onCardMouseMove(e) {
  if (Math.abs(e.clientX - dragStartX) > 5 || Math.abs(e.clientY - dragStartY) > 5) {
    isDragging.value = true
  }
}

function onCardMouseUp() {
  window.removeEventListener('mousemove', onCardMouseMove)
  window.removeEventListener('mouseup', onCardMouseUp)
}

function onCardClick(trader) {
  if (isDragging.value) return // 拖动时不触发
  playVideo(trader.videoUrl)
}
</script>

<style lang="scss" scoped>
.trader-testimonials {
  position: relative;
  margin: 80px auto 0;
  padding: 0 16px;
  overflow: hidden; // Keep this on the main container if it helps layout, or remove if not needed
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .section-title {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10px 0;
    color: #fff;
    font-size: 64px;
    font-weight: 800;
    font-weight: bold;
    text-align: center;
    line-height: 72px;
    margin-bottom: 35px;
  }

  .testimonials-slider-container {
    position: relative;
    z-index: 10;
    max-width: 1460px;
    margin: 0 auto;

    // &::before {
    //   position: absolute;
    //   top: 0;
    //   left: 0;
    //   z-index: 200;
    //   width: 80px;
    //   height: 400px;

    //   // background: linear-gradient(90deg, #064551 0%, rgb(6 69 81 / 80%) 0%, rgb(6 69 81 / 0%) 100%);
    //   // backdrop-filter: blur(8px);
    //   opacity: 1;
    //   background: linear-gradient(
    //     90deg,
    //     #064551 0%,
    //     rgb(6 69 81 / 80%) 50%,
    //     rgb(6 69 81 / 0%) 100%
    //   );
    //   content: '';
    //   pointer-events: none;
    // }

    // &::after {
    //   position: absolute;
    //   top: 0;
    //   right: 0;
    //   z-index: 200;
    //   width: 80px;
    //   height: 400px;

    //   // background: linear-gradient(270deg, #064551 0%, rgb(6 69 81 / 80%) 0%, rgb(6 69 81 / 0%) 100%);
    //   // backdrop-filter: blur(8px);
    //   transform: rotate(180deg);
    //   opacity: 1;
    //   background: linear-gradient(
    //     90deg,
    //     #064551 0%,
    //     rgb(6 69 81 / 80%) 50%,
    //     rgb(6 69 81 / 0%) 100%
    //   );
    //   content: '';
    //   pointer-events: none;
    // }
  }

  .testimonials-slider {
    // Element v-optional-scroll is attached to
    position: relative;
    z-index: 10;
    display: flex; // The directive might override this, ensure compatibility
    align-items: center;
    height: 400px; // Or original height: 190px;
    margin: 0 auto;
    padding: 0 16px; // Keep if this is for edge bleed layout
    max-width: 1460px;
  }

  .testimonials-slider-content {
    // New wrapper, el.children[0] for the directive
    display: flex; // Directive will also set this
    flex-wrap: nowrap; // Directive will also set this
    gap: 12px; // Moved from .testimonials-slider for spacing between cards
  }

  .testimonial-card {
    position: relative;
    flex: 0 0 342px; // Maintain fixed width for cards
    width: 342px;
    height: 400px; // Or original height: 170px / 190px
    border-radius: 0 0 8px 8px;
    overflow: hidden;

    // scroll-snap-align: center; // No longer needed with directive scroll
    transition: transform 0.3s ease; // Keep if there are other transforms (e.g., hover effects not related to 'active')
    transform-origin: center;

    // background: linear-gradient(0deg, #000 0%, rgb(0 0 0 / 0%) 88%, rgb(216 216 216 / 0%) 88%);
    background: linear-gradient(180deg, rgb(255 255 255 / 0%) 0%, #e25928 100%);
    cursor: pointer; // Indicate clickable for video play

    // Remove .active state styling as currentIndex is gone
    // &.active {
    //   height: 190px;
    // }

    .video-preview {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
      background-size: contain;
      background-position: center;
      transition: height 0.3s ease; // Keep if relevant for other interactions

      .trader-image {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        object-fit: contain;
      }
    }

    .trader-info {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      display: flex;
      flex-direction: column;
      justify-content: end;
      align-items: start;
      height: 100%;
      padding: 10px;
      background: linear-gradient(0deg, #000 0%, rgb(0 0 0 / 0%) 88%, rgb(216 216 216 / 0%) 88%);

      .name-country {
        display: flex;
        align-items: center;
        gap: 4px;
        color: #fff;

        .flag-icon {
          display: inline-block;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          overflow: hidden;
          background-origin: content-box;
          padding: 1px;
          background-color: #fff;
          box-sizing: border-box;
        }
      }

      .name {
        margin-left: 8px;
        font-size: 24px;
        font-weight: 500;
        line-height: 24px;
      }

      .payout {
        margin-top: 8px;
        color: #fff;
        font-size: 16px;
        font-weight: normal;
        line-height: 24px;
      }

      .play-button {
        position: absolute;
        right: 24px;
        bottom: 24px;
        z-index: 2;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 42px;
        height: 42px;
        border-radius: 50%;
        background-color: rgb(0 0 0 / 40%);
        transition: transform 0.2s;

        &:active {
          transform: scale(0.95);
        }

        .play-icon {
          width: 42px;
          height: 42px;
        }
      }
    }
  }

  .button-container {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    margin-top: 30px;
    padding: 0 16px;
  }
}

.slider-blur {
  position: absolute;
  top: 0;
  z-index: 2;
  width: 56px;
  height: 100%;
  pointer-events: none;
}

.slider-blur-left {
  left: 0;
  background: linear-gradient(90deg, #064551 0%, rgb(6 69 81 / 80%) 50%, rgb(6 69 81 / 0%) 100%);
  backdrop-filter: blur(12px);
}

.slider-blur-right {
  right: 0;
  background: linear-gradient(90deg, #064551 0%, rgb(6 69 81 / 80%) 50%, rgb(6 69 81 / 0%) 100%);
  backdrop-filter: blur(12px);
}
</style>
