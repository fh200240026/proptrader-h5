<template>
  <div class="about-mission-pc">
    <div class="mission-container">
      <div class="mission-left">
        <h2 class="mission-title">Our Mission</h2>
        <p class="mission-description">
          We are continuously developing this project into an international investment company. This
          change will allow us to create a global platform where, at certain points, we will be able
          to offer a unique composition of retail traders trading for our company to investors with
          the possibility to invest in a portfolio of traders of their choice.
        </p>
        <p class="mission-description">
          Let's get together to create a global community of successful retail traders and build an
          investment portfolio that has no precedent in the world.
        </p>
      </div>
      <div class="mission-right">
        <div class="mission-image">
          <!-- 临时使用占位图片，后续替换 -->
          <img src="@/pc/assets/images/about-us/pc-about-us-image2.png" alt="Our Mission" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style lang="scss" scoped>
.about-mission-pc {
  padding: 40px 0;

  .mission-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 auto;
    padding: 40px;
    max-width: 1460px;
    min-height: 468px;
    border-radius: 12px;
    background: rgb(255 255 255 / 10%);
    gap: 80px;
  }

  .mission-left {
    flex: 1;
    color: #fff;
    margin-top: -40px;

    .mission-title {
      color: #fff;
      font-size: 40px;
      font-weight: 700;
      font-weight: bold;
      margin-bottom: 30px;
      line-height: 36px;
    }

    .mission-description {
      color: rgb(255 255 255 / 90%);
      font-size: 18px;
      font-weight: 400;
      font-weight: normal;
      line-height: 24px;
      margin-bottom: 24px;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }

  .mission-right {
    flex: 0 0 522px;

    .mission-image {
      width: 522px;
      height: 388px;
      overflow: hidden;
      box-shadow: 0 8px 24px rgb(0 0 0 / 30%);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }
}
</style>
