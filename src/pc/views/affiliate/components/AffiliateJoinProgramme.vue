<template>
  <div class="affiliate-join-programme-pc">
    <div class="content-wrapper">
      <div class="image-container">
        <!-- <img src="@/assets/images/pc/affiliate/handshake.png" alt="Join Programme" /> -->
      </div>
      <div class="text-container">
        <h2>{{ t('AFFILIATE.JOIN_PROGRAMME.TITLE', 'Join our Affiliate Programme') }}</h2>
        <p>{{ t('AFFILIATE.JOIN_PROGRAMME.SUBTITLE', 'Fulfil your potential to the maximum') }}</p>
        <p>
          {{
            t(
              'AFFILIATE.JOIN_PROGRAMME.DESCRIPTION_LINE1',
              'Assists traders lacking capital or facing psychological barriers to unleash their trading potential through our Affiliate Programme.'
            )
          }}
        </p>
        <p>
          {{
            t(
              'AFFILIATE.JOIN_PROGRAMME.DESCRIPTION_LINE2',
              "Spread the word about our project to help them grow, and be rightfully rewarded for it. Our Affiliate programme contains different levels and benefits that you can gradually reach. Simply fill out the registration form to get started, and we'll reach out to discuss the next steps."
            )
          }}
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
.affiliate-join-programme-pc {
  display: flex;
  justify-content: center;
  padding: 80px 0;
  color: #fff;

  .content-wrapper {
    display: flex;
    align-items: center;
    max-width: 1200px;
    width: 90%;
    gap: 60px;
  }

  .image-container {
    flex-shrink: 0;

    img {
      width: 450px;
      height: auto;
      border-radius: 8px;
    }
  }

  .text-container {
    flex-grow: 1;

    h2 {
      font-size: 36px;
      font-weight: bold;
      margin-bottom: 15px;
    }

    p {
      color: #b0c8d0;
      font-size: 16px;
      line-height: 1.7;
      margin-bottom: 15px;

      &:first-of-type {
        color: #fff;
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 20px;
      }
    }
  }
}
</style>
