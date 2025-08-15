<template>
  <div class="platforms-container">
    <div class="content">
      <h2 class="title">Trade in Hand</h2>
      <p class="subtitle">Run More Stably</p>
      <div class="buttons-section">
        <a
          v-for="app in appButtons"
          :key="app.id"
          :href="app.url"
          target="_blank"
          rel="noopener noreferrer"
          class="download-button"
        >
          <img :src="app.icon" :alt="app.alt" />
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import iconIos from '@/assets/images/home/download/home-download-ios.png'
import iconAndroid from '@/assets/images/home/download/home-download-android.png'

defineOptions({
  name: 'DownloadPlatforms'
})

const appButtons = ref([
  {
    id: 'app-store',
    icon: iconIos,
    alt: 'Download on the App Store',
    url: 'https://apps.apple.com/us/app/vproptrader/id6749660179'
  },
  {
    id: 'google-play',
    icon: iconAndroid,
    alt: 'Get it on Google Play',
    url: 'https://play.google.com/store/apps/details?id=com.proptr.proptrader.android'
  }
])
</script>

<style lang="scss" scoped>
.platforms-container {
  position: relative;
  width: 347px;
  height: 274px;
  margin: 20px 14px 30px;
  padding: 24px;
  overflow: hidden;
  background-color: #0b152b;
  border-radius: 12px;
  background-image: url('@/assets/images/home/download/home-download-background.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.content {
  position: relative;
  z-index: 2;

  .title {
    margin: 0 0 4px;
    color: #f4f4f4;
    font-size: 16px;
    font-weight: 700;
    font-style: normal;
    line-height: normal;
  }

  .subtitle {
    color: rgb(255 255 255 / 70%);
    color: #999;
    font-size: 12px;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }
}

.buttons-section {
  display: flex;
  gap: 12px;
  margin: 17px 0 0;

  .download-button {
    flex-shrink: 1;
    width: 150px;
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 0.9;
      transform: scale(0.95);
    }

    img {
      width: 100%;
      height: auto;
    }
  }
}
</style>
