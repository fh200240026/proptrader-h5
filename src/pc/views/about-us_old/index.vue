<template>
  <div class="pc-about-us-page">
    <Header />
    <div class="scroll-wrapper">
      <div class="scroll-content">
        <AboutBanner />
        <AboutStory />
        <AboutMission />
        <AboutTeam />
        <!-- <AboutFooterInfo /> -->
        <Footer />
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from '@/pc/components/common/Header.vue'
import Footer from '@/pc/components/common/Footer.vue'
import AboutBanner from './components/AboutBanner.vue'
import AboutStory from './components/AboutStory.vue'
import AboutMission from './components/AboutMission.vue'
import AboutTeam from './components/AboutTeam.vue'
import AboutFooterInfo from './components/AboutFooterInfo.vue'

import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineOptions({
  name: 'AboutUsPC'
})
</script>

<style lang="scss" scoped>
.pc-about-us-page {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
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
