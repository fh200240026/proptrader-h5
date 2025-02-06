<template>
  <div class="screenshots-section">
    <van-swipe
      class="screenshot-carousel"
      :loop="false"
      :width="130"
      :show-indicators="false"
      :stop-propagation="true"
      :touchable="true"
      :initial-swipe="0"
      :allow-touch-move="true"
    >
      <van-swipe-item v-for="(screenshot, index) in screenshots" :key="index" class="swipe-item">
        <div class="screenshot-card">
          <img :src="screenshot.image" :alt="screenshot.title" />
        </div>
      </van-swipe-item>
    </van-swipe>
  </div>
</template>

<script setup>
import { ref } from 'vue'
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
</script>

<style lang="scss" scoped>
.screenshots-section {
  height: 300px;
  margin: 32px 0;
  border-radius: 8px;
  overflow: hidden;
  padding: 0;

  @media (width <= 600px) {
    height: 250px;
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
    margin-right: 15px;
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
