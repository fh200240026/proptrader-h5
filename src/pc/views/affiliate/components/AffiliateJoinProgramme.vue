<template>
  <div class="affiliate-join-programme-pc">
    <div class="content-wrapper">
      <div class="programme-card">
        <div class="image-container">
          <img
            src="@/pc/assets/images/affiliate/pc-affiliate-image1_compress.png"
            alt="Join Programme"
          />
        </div>
        <div class="text-container">
          <h2>{{ t('AFFILIATE.JOIN_PROGRAMME.TITLE', 'Join our Affiliate Programme') }}</h2>
          <p class="subtitle">
            {{ t('AFFILIATE.JOIN_PROGRAMME.SUBTITLE', 'Fulfil your potential to the maximum') }}
          </p>
          <p class="description">
            {{
              t(
                'AFFILIATE.JOIN_PROGRAMME.DESCRIPTION',
                'Assists traders lacking capital or facing psychological barriers to unleash their trading potential through our Affiliate Programme. Spread the word about our project to help them grow, and be rightfully rewarded for it. Our Affiliate programme contains different levels and benefits that you can gradually reach. Simply fill out the registration form to get started, and we will reach out to discuss the next steps.'
              )
            }}
          </p>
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
.affiliate-join-programme-pc {
  position: relative;
  z-index: 3; // 确保在banner的遮罩层之上
  display: flex;
  justify-content: center;
  padding: 0 40px;
  margin-top: 135px; // 将卡片上移，与banner重叠

  .content-wrapper {
    width: 100%;
    max-width: 1460px;
  }

  .programme-card {
    position: relative;
    display: flex;
    gap: 40px;
    padding: 40px;
    background: rgb(255 255 255 / 10%);
    border-radius: 12px;
  }

  .image-container {
    flex-shrink: 0;
    width: 522px;
    height: 288px;
    overflow: hidden;
    border-radius: 4px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .text-container {
    flex: 1;
    padding: 20px 0;

    h2 {
      color: #fff;
      font-size: 40px;
      font-weight: bold;
      line-height: 36px;
      margin-bottom: 32px;
    }

    .subtitle {
      color: $primary-color;
      font-size: 22px;
      font-weight: 500;
      line-height: 36px;
      margin-bottom: 6px;
    }

    .description {
      color: rgb(255 255 255 / 80%);
      font-size: 18px;
      font-weight: normal;
      line-height: 24px;
      max-width: 772px;
    }
  }
}
</style>
