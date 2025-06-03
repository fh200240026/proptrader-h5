<template>
  <div class="pc-leaderboard-page">
    <Header />
    <div class="scroll-wrapper">
      <div class="scroll-content">
        <CalendarBanner />
        <CalendarTable />
        <Footer />
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from '@/pc/components/common/Header.vue'
import Footer from '@/pc/components/common/Footer.vue'
import CalendarBanner from './components/CalendarBanner.vue'
import CalendarTable from './components/CalendarTable.vue'

defineOptions({
  name: 'LeaderboardPC'
})
</script>

<style lang="scss" scoped>
.pc-leaderboard-page {
  display: flex;
  flex-direction: column;
  width: 100%;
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
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .scroll-content {
    display: flex;
    flex-direction: column;
    min-height: 100%;
  }
}
</style>
