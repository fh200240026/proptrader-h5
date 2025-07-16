<template>
  <TheHeader />
  <motion.div
    class="affiliate-page"
    :initial="{ opacity: 0 }"
    :animate="{ opacity: 1 }"
    :transition="{ duration: 0.8 }"
  >
    <BannerSection />
    <AchievementsSection />
    <WhyChooseUsSection />
    <CommissionTiersSection />
    <FaqSection />
  </motion.div>
  <TheFooter />
</template>

<script setup>
import { motion } from 'motion-v'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import BannerSection from './components/BannerSection.vue'
import AchievementsSection from './components/AchievementsSection.vue'
import WhyChooseUsSection from './components/WhyChooseUsSection.vue'
import CommissionTiersSection from './components/CommissionTiersSection.vue'
import FaqSection from './components/FaqSection.vue'

defineOptions({
  name: 'AffiliateMain'
})
</script>

<style lang="scss" scoped>
.affiliate-page {
  width: 100%;
  color: #fff;
  background-color: #030912;
  font-family: Poppins, sans-serif;
  line-height: normal;

  * {
    font-family: Poppins;
  }
}
</style>
