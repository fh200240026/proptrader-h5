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
            <!-- <div class="trader-info">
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
            </div> -->
          </div>
        </div>
      </div>
    </div>
    <!-- <div class="button-container">
      <StartChallengeButton />
    </div> -->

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

const originalVideoData = computed(() => homeDataStore.homeData?.videoData || [])
const videoData = computed(() => {
  const original = originalVideoData.value

  if (original.length === 0) return []

  return [...original, ...original]
})

const videoPlayerVisible = ref(false)
const currentVideoUrl = ref('')

const playVideo = videoUrl => {
  if (!videoUrl) {
    // showToast('This trader has no video')
    return
  }
  currentVideoUrl.value = videoUrl
  videoPlayerVisible.value = true
}

const closeVideoPlayer = () => {
  videoPlayerVisible.value = false
  currentVideoUrl.value = ''
}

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
  if (isDragging.value) return
  playVideo(trader.videoUrl)
}
</script>

<style lang="scss" scoped>
.trader-testimonials {
  position: relative;
  margin: 80px auto 0;
  padding: 0 16px;
  overflow: hidden;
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

    // mask-image: linear-gradient(90deg, transparent, #000 50%, transparent);
    mask-image: linear-gradient(90deg, transparent, #000 2%, #000 98%, transparent);

    // &::before {
    //   position: absolute;
    //   top: 0;
    //   left: 0;
    //   z-index: 200;
    //   width: 80px;
    //   height: 400px;
    //   backdrop-filter: blur(8px);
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
    //   backdrop-filter: blur(8px);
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
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    height: 400px;
    margin: 0 auto;
    padding: 0 16px;
    max-width: 1460px;
  }

  .testimonials-slider-content {
    display: flex;
    flex-wrap: nowrap;
    gap: 12px;
  }

  .testimonial-card {
    position: relative;
    flex: 0 0 294px;
    width: 294px;
    height: 400px;
    border-radius: 0 0 8px 8px;
    overflow: hidden;
    transition: transform 0.3s ease;
    transform-origin: center;

    // background: linear-gradient(180deg, rgb(255 255 255 / 0%) 0%, #e25928 100%);
    cursor: pointer;

    .video-preview {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
      background-size: contain;
      background-position: center;
      transition: height 0.3s ease;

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
