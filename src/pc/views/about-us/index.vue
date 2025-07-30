<template>
  <TheHeader />
  <motion.div
    class="affiliate-page"
    :initial="{ opacity: 0 }"
    :animate="{ opacity: 1 }"
    :transition="{ duration: 0.8 }"
  >
    <BannerSection />
    <PropStore />
    <OurItem />
    <WhyItem />
  </motion.div>
  <TheFooter />
</template>

<script setup>
import { motion } from 'motion-v'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import BannerSection from './components/BannerSection.vue'
import PropStore from './components/PropStore.vue'
import OurItem from './components/Our.vue'
import WhyItem from './components/Why.vue'

defineOptions({
  name: 'AboutUs'
})
</script>

<style lang="scss" scoped>
.affiliate-page {
  width: 100%;
  background: $primary-color-background;
  color: #fff;
  font-family: Poppins;
  line-height: normal;

  * {
    font-family: Poppins;
  }
}
</style>
