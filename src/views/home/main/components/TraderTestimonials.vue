<template>
  <div class="trader-testimonials">
    <h2 class="section-title" v-html="t('HOME.TRADER_TESTIMONIALS.TITLE')"></h2>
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
          @click="playVideo(trader.videoUrl)"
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
    <div class="button-container">
      <StartChallengeButton />
    </div>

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
import StartChallengeButton from '@/views/home/main/components/StartChallengeButton.vue'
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
</script>

<style lang="scss" scoped>
.trader-testimonials {
  position: relative;
  margin-top: 80px;
  padding: 0 16px;
  overflow: hidden;
  margin-left: auto;
  margin-right: auto;

  .section-title {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10px 0;
    background: linear-gradient(91deg, #fff 0%, #93b7ff 51.88%, #fff 80.47%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-family: $font-family-sf-ui-display;
    font-size: 30px;
    font-weight: bold;
    text-align: center;
    line-height: 32px;
    margin-bottom: 35px;
  }

  .testimonials-slider {
    position: relative;
    display: flex;
    align-items: center;
    height: 190px;
    margin: 0 -16px;
    padding: 0 16px;
  }

  .testimonials-slider-content {
    display: flex;
    flex-wrap: nowrap;
    gap: 12px;
  }

  .testimonial-card {
    position: relative;
    flex: 0 0 140px;
    width: 140px;
    height: 190px;
    border-radius: 12px;
    overflow: hidden;
    transition: transform 0.3s ease;
    transform-origin: center;
    border: 1px solid rgb(255 255 255 / 10%);
    background: $bg-dark-4;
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
        height: 100%;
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
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          overflow: hidden;
          background-origin: content-box;
          padding: 1px;
          background-color: #fff;
          box-sizing: border-box;
          border: 1px solid rgb(255 255 255 / 10%);
        }
      }

      .name {
        font-family: $font-family-sf-ui-display;
        font-size: 13px;
        font-weight: 500;
      }

      .payout {
        color: #fff;
        font-family: $font-family-sf-ui-display;
        font-size: 10px;
        font-weight: normal;
      }

      .play-button {
        position: absolute;
        right: 10px;
        bottom: 15px;
        z-index: 2;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background-color: rgb(0 0 0 / 40%);
        transition: transform 0.2s;

        &:active {
          transform: scale(0.95);
        }

        .play-icon {
          width: 28px;
          height: 28px;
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
</style>
