<template>
  <!-- Banner Section -->
  <div class="banner-section">
    <motion.div
      class="banner-content"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } }"
    >
      <p class="banner-title">
        <span class="banner-title-part-1">Help global traders achieve</span>
        <br />
        <span class="banner-title-part-2">innovation and success</span>
      </p>
    </motion.div>
  </div>
</template>

<script setup>
import { motion } from 'motion-v'

defineOptions({
  name: 'BannerSection'
})
</script>

<style lang="scss" scoped>
.banner-section {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 7rem;
  padding: 0 0.2rem;
  text-align: left;
  background-image: url('@/assets/images/aboutus/banner-background.png');
  background-size: cover;
  background-position: center;
}

.banner-content {
  max-width: 11.6rem;
  width: 100%;
  margin: 0 auto;
}

.banner-title {
  background: #fff;
  font-size: 0.6rem;
  font-weight: 600;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
  background-clip: text;
  -webkit-text-fill-color: transparent;

  .banner-title-part-1 {
    background: linear-gradient(90deg, #fff 0%, #c1d5ff 40.4%, #fff 74.77%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.banner-subtitle {
  color: #3b76ec;
  font-size: 0.32rem;
  font-weight: 600;
  text-align: left;
  margin-top: 0.2rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.description {
  max-width: 5.62rem;
  color: $primary-light-blue;
  font-size: 0.2rem;
  font-weight: 400;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.learn-more-btn {
  margin: 0.4rem 0 0 !important;
}
</style>
