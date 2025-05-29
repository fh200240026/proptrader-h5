<template>
  <div class="about-team-pc">
    <div class="team-container">
      <div class="team-left">
        <div class="team-image">
          <img src="@/pc/assets/images/about-us/pc-about-us-image3.png" alt="Our Team" />
        </div>
      </div>
      <div class="team-right">
        <h2 class="team-title">Our Team</h2>
        <p class="team-description">
          V Prop Trader is a place where talent is cherished and cultivated. Our team is built by
          highly committed professionals, but what truly stands behind the success of V Prop Trader
          is tight cooperation between our agents and the overall friendly spirit that rules our
          company. Thanks to close coordination with our team members.
        </p>
        <p class="team-description">
          Every colleague is an expert in their field just as our V Prop Traders are experts in
          trading. With smart V Prop Trader Team leaders our associates are secondary to satisfy
          their trading needs. Providing with a 1v2.4 customer care, creating an analytic trading
          environment with the best possible conditions, or providing high-class education - all of
          that is a part of our goal. Trading is our passion.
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
.about-team-pc {
  padding: 80px 0 0;

  .team-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 auto;
    padding: 40px;
    max-width: 1460px;
    min-height: 480px;
    border-radius: 12px;
    background: rgb(255 255 255 / 10%);
    gap: 72px;
  }

  .team-left {
    flex: 0 0 522px;

    .team-image {
      width: 100%;
      height: 400px;
      overflow: hidden;
      box-shadow: 0 8px 24px rgb(0 0 0 / 30%);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }

  .team-right {
    flex: 1;
    color: #fff;

    .team-title {
      color: #fff;
      font-size: 40px;
      font-weight: 700;
      font-weight: bold;
      margin-bottom: 30px;
      line-height: 36px;
    }

    .team-description {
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
}
</style>
