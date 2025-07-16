<template>
  <section class="rewarding-traders-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      Rewarding V Prop Traders
    </motion.h2>

    <motion.div
      class="content-wrapper"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }"
    >
      <!-- Left side: Video -->
      <div class="video-section">
        <motion.img
          :src="playButton"
          alt="Play Video"
          class="play-button"
          :initial="{ scale: 1 }"
          :while-hover="{ scale: 1.1 }"
          :transition="{ type: 'spring', stiffness: 300 }"
        />
      </div>
      <!-- Right side: Traders list -->
      <div class="traders-list" v-loading="loading">
        <div v-for="trader in tradersDataList" :key="trader.name" class="trader-card">
          <img :src="trader.picUrl || trader.avatar" :alt="trader.name" class="trader-avatar" />
          <div class="trader-info">
            <p class="trader-name">{{ trader.name }}</p>
            <p class="trader-time">{{ trader.payoutTime }}</p>
          </div>
          <p class="trader-reward">${{ formatNumber(trader.payout) }}</p>
        </div>
      </div>
    </motion.div>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue'
import { motion } from 'motion-v'
import { useHomeDataStore } from '@/stores/home-data'
import { storeToRefs } from 'pinia'

import playButton from '@/assets/images/home/btn-video-play.png'
import avatar1 from '@/assets/images/home/avatar_1.png'
import videoThumbnail from '@/assets/images/home/video_1.png'

defineOptions({
  name: 'RewardingTradersSection'
})

const homeDataStore = useHomeDataStore()
const { loading } = storeToRefs(homeDataStore)

// 定义默认数据
const tradersDataList = ref([
  { id: 1, name: 'Folasade Daini', payoutTime: '3 hour', payout: 22118.95, picUrl: avatar1 },
  { id: 2, name: 'Folasade Daini', payoutTime: '3 hour', payout: 22118.95, picUrl: avatar1 },
  { id: 3, name: 'Folasade Daini', payoutTime: '3 hour', payout: 22118.95, picUrl: avatar1 },
  { id: 4, name: 'Folasade Daini', payoutTime: '3 hour', payout: 22118.95, picUrl: avatar1 },
  { id: 5, name: 'Folasade Daini', payoutTime: '3 hour', payout: 22118.95, picUrl: avatar1 }
])

// 格式化数字为千分位
const formatNumber = num => {
  if (!num) return '0'
  return num.toLocaleString()
}

// 监听payoutData数据变化
watch(
  () => homeDataStore.homeData?.payoutData,
  newPayoutData => {
    if (newPayoutData && newPayoutData.length > 0) {
      tradersDataList.value = newPayoutData.slice(0, 5) // 只取前5个
    }
  },
  { immediate: true, deep: true }
)
</script>

<style lang="scss" scoped>
.rewarding-traders-section {
  max-width: 11.6rem;
  margin: 1rem auto;
}

.section-title {
  margin-bottom: 0.6rem;
  text-align: center;
}

.content-wrapper {
  display: flex;
  gap: 0.24rem;
  color: #fff;
}

.video-section {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 7.84rem;
  height: 4.62rem;
  padding: 0.4rem;
  background: url('@/assets/images/home/video_1.png') center/contain no-repeat;
  overflow: hidden;
}

.play-button {
  cursor: pointer;
  width: 0.8rem;
  height: 0.8rem;
}

.traders-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
  flex: 1;

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 0.1rem;
    width: 3.39rem;
    height: 0.7rem;
    background: linear-gradient(270deg, rgb(3 8 18 / 0%) 0%, #030812 125%);
    content: '';
  }
}

.trader-card {
  position: relative;
  display: flex;
  gap: 0.12rem;
  padding: 0.16rem;
  border-radius: 0.1rem;
  border: 1px solid rgb(255 255 255 / 16%);
  background: linear-gradient(90deg, #000816 0%, #04122e 100%);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 1.42rem;
    height: 0.01rem;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
    box-shadow: 0 0 12.8px 0 rgb(115 99 255 / 50%);
  }
}

.trader-avatar {
  width: 0.48rem;
  height: 0.48rem;
  border-radius: 50%;
}

.trader-info {
  flex-grow: 1;

  .trader-name {
    font-size: 0.16rem;
    font-weight: 500;
  }

  .trader-time {
    color: #8297c0;
    font-size: 0.14rem;
    font-size: 14px;
    font-weight: 400;
    font-style: normal;
    line-height: 20px;
  }
}

.trader-reward {
  color: #3b76ec;
  font-size: 0.16rem;
  font-weight: 800;
  text-align: right;
  font-style: normal;
  line-height: 24px;
}

@media (width <= 1024px) {
  .content-wrapper {
    flex-direction: column;
  }

  .video-section {
    width: 100%;
  }

  .traders-list {
    flex-direction: row;
    overflow-x: auto;
    padding-bottom: 0.2rem;
  }

  .trader-card {
    width: 3.2rem;
    flex-shrink: 0;
  }
}
</style>
