<template>
  <section class="stats-section">
    <motion.div
      class="stats-container"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } }"
    >
      <motion.div
        v-for="(stat, index) in stats"
        :key="index"
        class="stat-item"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, delay: 0.2 }
        }"
      >
        <div class="stat-icon">
          <img :src="stat.icon" :alt="stat.description" />
        </div>
        <div class="stat-text">
          <p class="stat-title">{{ stat.title }}</p>
          <p class="stat-description">{{ stat.description }}</p>
        </div>
      </motion.div>
    </motion.div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { motion } from 'motion-v'
import stats1 from '@/assets/images/home/stats-1.png'
import stats2 from '@/assets/images/home/stats-2.png'
import stats3 from '@/assets/images/home/stats-3.png'
import stats4 from '@/assets/images/home/stats-4.png'

defineOptions({
  name: 'StatsSection'
})

const stats = ref([
  { icon: stats1, title: '100K+', description: 'Prop Traders' },
  { icon: stats2, title: '95%', description: 'Max Profit Split' },
  { icon: stats3, title: '$48M+', description: 'Total Payouts' },
  { icon: stats4, title: '12.1H', description: 'Average Payout Time' }
])
</script>

<style lang="scss" scoped>
.stats-section {
  position: absolute;

  // Position it relative to the banner's bottom. Banner height is 10.8rem.
  top: 8.8rem;
  left: 0;
  z-index: 10;
  width: 100%;
  padding: 0 0.24rem;
}

.stats-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.2rem;
  width: 100%;
  flex-wrap: nowrap;
  overflow-x: auto;

  // padding: 0.2rem 0;

  // Hide scrollbar for a cleaner look
  &::-webkit-scrollbar {
    display: none;
  }

  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}

.stat-item {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 0 0 auto; // Prevent items from shrinking
  padding: 0.3rem 0.4rem;
  background: rgb(255 255 255 / 5%);
  background: linear-gradient(90deg, rgb(255 255 255 / 3%) 0%, rgb(255 255 255 / 2%) 100%);
  color: #fff;
  gap: 0.1rem;
  min-width: 2.75rem;
  min-height: 1.55rem;
  backdrop-filter: blur(10px);
  border-radius: 0.2rem;
  border: 0.01rem solid rgb(255 255 255 / 16%);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 0.02rem;
    background-image: url('@/assets/images/home/card-border-shine-line.png');
    background-size: cover;
    background-repeat: no-repeat;
  }

  &::after {
    position: absolute;
    bottom: -0.93rem;
    left: 0.725rem;
    z-index: 10;
    width: 1.3rem;
    height: 1.3rem;
    background: #05f;
    content: '';
    border-radius: 50%;
    opacity: 0.5;
    filter: blur(40px);
  }
}

.stat-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 0.64rem;
  height: 0.64rem;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.stat-text {
  text-align: left;
}

.stat-title {
  margin: 0;
  color: #fff;
  font-size: 0.28rem;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: normal;
}

.stat-description {
  margin: -0.08rem 0 0;
  color: $primary-light-blue;
  font-size: 0.14rem;
  font-weight: 400;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

// Responsive styles are removed to allow horizontal scrolling
</style>
