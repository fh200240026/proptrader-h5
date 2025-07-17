<template>
  <!-- Achievements Section -->
  <div class="achievements-section">
    <div class="achievements-content">
      <motion.div
        class="left-side"
        :initial="{ opacity: 0, scale: 0.8 }"
        :in-view="{ opacity: 1, scale: 1, transition: { duration: 0.8, delay: 0.2 } }"
      >
        <motion.h2
          class="achievements-title"
          :initial="{ opacity: 0, y: 20 }"
          :in-view="{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.6 } }"
        >
          Our Achievements <br />
          In Numbers
        </motion.h2>
        <div class="logo-wrapper"></div>
      </motion.div>
      <motion.div
        class="divider"
        :initial="{ opacity: 0, scaleY: 0 }"
        :in-view="{ opacity: 1, scaleY: 1, transition: { duration: 0.8, delay: 0.4 } }"
      ></motion.div>
      <motion.div
        class="right-side"
        :initial="{ opacity: 0, x: 50 }"
        :in-view="{ opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } }"
      >
        <motion.div
          v-for="(stat, index) in stats"
          :key="index"
          class="stat-item"
          :initial="{ opacity: 0, x: 20 }"
          :in-view="{ opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.5 + index * 0.1 } }"
        >
          <p class="stat-main">{{ stat.main }}</p>
          <p class="stat-sub">{{ stat.sub }}</p>
        </motion.div>
      </motion.div>
    </div>
  </div>
</template>

<script setup>
import { motion } from 'motion-v'
import { ref } from 'vue'

defineOptions({
  name: 'AchievementsSection'
})

const stats = ref([
  { main: 'Instant', sub: 'Withdraw' },
  { main: '12K+', sub: 'Affiliate Partners' },
  { main: '20+', sub: 'Hosted Events' },
  { main: '1M+', sub: 'Rewarded!' }
])
</script>

<style lang="scss" scoped>
.achievements-section {
  overflow: hidden;
}

.achievements-content {
  display: flex;
  align-items: center;
  max-width: 11.6rem;
  margin: 0 auto;
}

.left-side {
  position: relative;
  flex-shrink: 0;
  width: 6.85rem;
  height: 8.64rem;
  background-image: url('@/assets/images/affiliate/affiliate-logo-background_tiny.png');
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  margin-left: -0.5rem;
  transform-origin: center;
}

.achievements-title {
  position: absolute;
  top: 1.6rem;
  left: 1.3rem;
  background: linear-gradient(243deg, #fff 29.65%, #a0bfff 47.99%, rgb(110 131 255 / 0%) 97.96%);
  color: #e0e6ff;
  font-size: 0.5rem;
  font-weight: 400;
  text-align: left;
  text-align: center;
  margin-bottom: 0.5rem;
  font-style: normal;
  line-height: 1.2;
  text-transform: capitalize;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.divider {
  width: 0.985rem;
  height: 5.35rem;
  background-image: url('@/assets/images/affiliate/affiliate-divider.png');
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  transform-origin: center;
}

.right-side {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 5.35rem;
  text-align: left;
  margin-left: 0.93rem;
}

.stat-item {
  display: flex;
  flex-direction: column;

  .stat-main {
    background: linear-gradient(274deg, rgb(226 236 255 / 75%) 31.94%, #97a2e1 96.49%);
    color: #e0e6ff;
    font-size: 0.7rem;
    font-weight: 700;
    font-style: normal;
    line-height: 1;
    text-transform: capitalize;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .stat-sub {
    color: #fff;
    font-size: 0.16rem;
    font-weight: 500;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }
}

@media (width <= 1024px) {
  .achievements-content {
    flex-direction: column;
    gap: 0.8rem;
    align-items: center;
  }

  .left-side {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-left: 0;
  }

  .achievements-title {
    text-align: center;
  }

  .divider {
    width: 80%;
    height: 2px;
    background-image: url('@/assets/images/affiliate/affiliate-divider.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    transform-origin: center;
  }

  .right-side {
    align-items: center;
    text-align: center;
    margin-left: 0;
  }
}
</style>
