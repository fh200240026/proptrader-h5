<template>
  <div class="about-story-pc">
    <div class="story-container">
      <div class="story-left">
        <div class="logo-section">
          <!-- 使用 V Prop Trader logo -->
          <div class="brand-logo">
            <img src="@/pc/assets/images/about-us/pc-about-us-image1.png" alt="V Prop Trader" />
          </div>
        </div>
      </div>
      <div class="story-right">
        <h2 class="story-title">V Prop Trader Story</h2>
        <p class="story-description">
          We were contributing to each other's trading system as well as bringing up different ideas
          about money and risk management.
        </p>
        <p class="story-description">
          Despite our different approaches to trading, we mutually agree that professionalism can
          only be achieved through rigorous discipline and conservative risk. During the ups and
          downs, there was always a time when risk reaches a point where team spirit and unwavering
          cooperation from the backbone of concentrated and successful trading.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style lang="scss" scoped>
.about-story-pc {
  padding: 120px 0 40px;

  .story-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 auto;
    padding: 56px;
    max-width: 1460px;
    min-height: 368px;
    border-radius: 12px;
    background: rgb(255 255 255 / 10%);
    gap: 113px;
  }

  .story-left {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 0 0 auto;
  }

  .brand-logo {
    display: flex;
    align-items: center;
    width: 385px;
    height: 150px;

    img {
      height: 100%;
      object-fit: cover;
    }
  }

  .story-right {
    flex: 1;
    color: #fff;

    .story-title {
      color: #fff;
      font-size: 40px;
      font-weight: 700;
      font-weight: bold;
      margin-bottom: 30px;
    }

    .story-description {
      color: rgb(255 255 255 / 90%);
      font-size: 18px;
      font-weight: 400;
      font-weight: normal;
      line-height: 24px;
      margin-bottom: 20px;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}
</style>
