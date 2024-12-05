<template>
  <div class="home">
    <div class="banner-bg">
      <challenge-header />
      <challenge-stats />
      <quick-actions />
    </div>

    <notice-bar text="XXXX successfully Withdraw $65.21" />
    <coupon-list />
    <vebson-prop-challenge />

    <tab-bar />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ChallengeHeader from './components/ChallengeHeader.vue'
import ChallengeStats from './components/ChallengeStats.vue'
import QuickActions from './components/QuickActions.vue'
import CouponList from './components/CouponList.vue'
import VebsonPropChallenge from './components/vebson-prop-challenge/index.vue'
import TabBar from '@/components/common/TabBar.vue'
import NoticeBar from '@/components/common/NoticeBar.vue'
</script>

<style lang="scss" scoped>
.home {
  min-height: 100vh;
  background: linear-gradient(180deg, #000 0%, #03242a 100%);
  padding-bottom: 50px;

  .banner-bg {
    width: 100%;

    // background: url('@/assets/images/pic_banner_bg@2x.png') no-repeat center top;
    background-size: 100% auto;
  }
}
</style>
