<template>
  <div class="pc-affiliate-page">
    <Header />
    <div class="scroll-wrapper">
      <div class="scroll-content">
        <AffiliateBanner />
        <AffiliateJoinProgramme />
        <AffiliateCommissionTiers />
        <AffiliateGetStarted />
        <Footer />
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from '@/pc/components/common/Header.vue'
import Footer from '@/pc/components/common/Footer.vue'
import AffiliateBanner from './components/AffiliateBanner.vue'
import AffiliateJoinProgramme from './components/AffiliateJoinProgramme.vue'
import AffiliateCommissionTiers from './components/AffiliateCommissionTiers.vue'
import AffiliateGetStarted from './components/AffiliateGetStarted.vue'

import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineOptions({
  name: 'AffiliatePC'
})

// TODO: Add logic if needed, e.g., data fetching
</script>

<style lang="scss" scoped>
.pc-affiliate-page {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  background: linear-gradient(180deg, #003640 0%, #05414c 100%);
  overflow: hidden;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .scroll-wrapper {
    flex-grow: 1;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-y: contain;
    scrollbar-width: none; /* Firefox */
    &::-webkit-scrollbar {
      display: none; /* Safari and Chrome */
    }
  }

  .scroll-content {
    display: flex;
    flex-direction: column;
    min-height: 100%;
  }
}
</style>
