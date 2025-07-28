<template>
  <div class="leaderboard-banner-pc">
    <div class="banner-container">
      <div class="banner-left">
        <h1 class="banner-title">Leaderboard</h1>
        <p class="banner-subtitle">
          Overview of currently most profitable active V Prop Trader Accounts.
        </p>
      </div>
      <!-- <div class="banner-right">
        <img :src="bannerImage2" alt="Leaderboard Ranking" class="ranking-image" />
      </div> -->
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// const bannerImage2 = new URL(
//   '@/pc/assets/images/leaderboard/pc-leaderboard-banner-image2.png',
//   import.meta.url
// ).href
</script>

<style lang="scss" scoped>
.leaderboard-banner-pc {
  position: relative;
  display: flex;
  width: 100%;
  height: 550px;
  color: #fff;

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    content: '';
    background-image: url('@/pc/assets/images/leaderboard/pc-leaderboard-banner.png');
    background-size: cover;
    background-position: 100% 100%;
  }

  .banner-container {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 1460px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .banner-left {
    flex: 1;

    .banner-title {
      color: #fff;
      font-size: 80px;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 20px;
    }

    .banner-subtitle {
      color: rgb(255 255 255 / 90%);
      font-size: 24px;
      font-weight: 400;
      line-height: 1.5;
      max-width: 730px;
    }
  }

  .banner-right {
    flex: 0 0 auto;
    margin: 50px -30px 0 0;

    .ranking-image {
      width: 696px;
      height: 317px;
    }
  }
}
</style>
