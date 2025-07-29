<template>
  <section class="trading-banner">
    <div class="banner-container">
      <div class="banner-content">
        <motion.div
          class="text-content"
          :initial="{ x: -50, opacity: 0 }"
          :in-view="{ x: 0, opacity: 1 }"
          :transition="{ duration: 0.8, delay: 0.2 }"
        >
          <motion.p
            class="banner-title"
            :initial="{ y: 20, opacity: 0 }"
            :in-view="{ y: 0, opacity: 1 }"
            :transition="{ duration: 0.8, delay: 0.4 }"
          >
            {{ title }}
          </motion.p>
          <motion.div
            class="commission-section"
            :initial="{ y: 20, opacity: 0 }"
            :in-view="{ y: 0, opacity: 1 }"
            :transition="{ duration: 0.8, delay: 0.6 }"
          >
            <p class="commission-title">Commission Structure</p>
            <p class="commission-description">
              V Prop Trader Partner <br />
              Earn Up To 20% In Commission Paid Out For <br />
              Each Of Your Referral Efforts!
            </p>
          </motion.div>
          <motion.div
            :initial="{ y: 20, opacity: 0 }"
            :in-view="{ y: 0, opacity: 1 }"
            :transition="{ duration: 0.8, delay: 0.8 }"
          >
            <ActionButton
              text="Learn More"
              class="learn-more-button"
              minWidth="1.6rem"
              minHeight="0.48rem"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { motion } from 'motion-v'
import ActionButton from '@/pc/components/common/ActionButton.vue'

defineOptions({
  name: 'TradingBanner'
})

defineProps({
  title: {
    type: String,
    required: true
  }
})
</script>

<style lang="scss" scoped>
.trading-banner {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 7rem;
  background: url('@/assets/images/trading/banner-background.webp') center/cover no-repeat;
  overflow: hidden;

  .banner-container {
    width: 100%;
    max-width: 11.6rem;
    margin: 1rem auto;
  }

  .banner-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.4rem;
  }

  .text-content {
    color: #fff;
    max-width: 7.7rem;
    text-align: left;

    .banner-title {
      background: linear-gradient(91deg, #fff -0.2%, #93b7ff 16.96%, #fff 31.56%);
      font-family: Poppins;
      font-size: 0.6rem;
      font-weight: 600;
      margin-bottom: 0.2rem;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
      text-align: left;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .commission-section {
      margin-bottom: 0.32rem;

      .commission-title {
        color: #3b82f6;
        font-size: 0.32rem;
        font-weight: 600;
        margin-bottom: 0.12rem;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;
        text-align: left;
      }

      .commission-description {
        color: $primary-light-blue;
        font-size: 0.2rem;
        font-weight: 400;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;
        text-align: left;
      }
    }
  }

  .learn-more-button {
    margin: 0;
  }
}

// 移动端适配
@media (width <= 768px) {
  .trading-banner {
    height: auto;
    padding: 0.8rem 0;

    .banner-container {
      padding: 0 0.24rem;
    }

    .banner-content {
      flex-direction: column;
      text-align: left;
      gap: 0.3rem;
    }

    .text-content {
      order: 1;
      max-width: 100%;
      width: 100%;

      .banner-title {
        font-size: 0.32rem;
        margin-bottom: 0.16rem;
        text-align: left;
        line-height: 1.2;
      }

      .commission-section {
        margin-bottom: 0.24rem;

        .commission-title {
          font-size: 0.2rem;
          text-align: left;
          margin-bottom: 0.08rem;
        }

        .commission-description {
          font-size: 0.14rem;
          text-align: left;
          line-height: 1.4;
        }
      }
    }

    .learn-more-button {
      width: fit-content;
    }
  }
}
</style>
