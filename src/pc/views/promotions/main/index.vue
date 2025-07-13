<template>
  <motion.div
    class="promotions-page"
    :initial="{ opacity: 0 }"
    :animate="{ opacity: 1 }"
    :transition="{ duration: 0.8 }"
  >
    <!-- <motion.div
      class="background-gradient"
      :initial="{ opacity: 0, scale: 1.1 }"
      :animate="{ opacity: 1, scale: 1 }"
      :transition="{ duration: 1.2, ease: 'easeOut' }"
    /> -->
    <TheHeader />

    <HeroSection />
    <ActivitiesSection />
    <StepsSection />

    <TheFooter />
  </motion.div>
</template>

<script setup>
import { motion } from 'motion-v'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import HeroSection from './components/HeroSection.vue'
import ActivitiesSection from './components/ActivitiesSection.vue'
import StepsSection from './components/StepsSection.vue'

defineOptions({
  name: 'PromotionsMain'
})
</script>

<style lang="scss" scoped>
.promotions-page {
  position: relative;
  min-height: 100dvh;
  overflow: auto;
  font-family: Poppins;
  line-height: normal;
  background-color: #000;

  * {
    font-family: Poppins;
    line-height: normal;
  }
}

.background-gradient {
  position: absolute;
  z-index: 10;
  height: 7rem;
  margin: 0 auto;
  inset: 0;
  max-width: 19.2rem;
  background-image: url('@/assets/images/home/banner-background.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0.5;
}

:deep(.section-title) {
  // background: linear-gradient(91deg, #fff 34.23%, #93b7ff 51.88%, #fff 66.89%);
  // font-size: 0.6rem;
  // font-weight: 600;
  // text-align: center;
  // font-style: normal;
  // line-height: normal;
  // text-transform: capitalize;
  // background-clip: text;
  // -webkit-text-fill-color: transparent;

  color: #fff;
  font-size: 0.4rem;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  text-transform: capitalize;
  text-align: center;
}

:deep(.section-subtitle) {
  color: #8297c0;
  font-size: 0.2rem;
  font-weight: 400;
  text-align: center;
  opacity: 0.8;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}
</style>
