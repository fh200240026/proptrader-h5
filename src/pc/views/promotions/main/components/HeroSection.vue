<template>
  <section class="hero-section">
    <div class="content-wrapper">
      <motion.div
        class="text-content"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } }"
      >
        <p class="title">Power Up Your Next Challenge</p>
        <p class="subtitle">Limited-time benefits are waiting for you</p>
        <ActionButton
          text="Learn More"
          class="learn-more-button"
          min-width="1.4rem"
          min-height="0.48rem"
          wrapper-color="#5062ca"
        />
      </motion.div>
    </div>
  </section>
</template>

<script setup>
import { motion } from 'motion-v'
import ActionButton from '@/pc/components/common/ActionButton.vue'

defineOptions({
  name: 'HeroSection'
})
</script>

<style lang="scss" scoped>
.hero-section {
  position: relative;
  z-index: 15;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 7rem;
  margin: 0.88rem auto 0;
  padding: 0 0.24rem;
  overflow: hidden;
  background-image: url('@/assets/images/promotion/banner-background.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.content-wrapper {
  max-width: 11.6rem;
  width: 100%;
  text-align: left;
}

.text-content {
  max-width: 7.7rem;

  .title {
    background: linear-gradient(91deg, #fff 34.23%, #93b7ff 51.88%, #fff 66.89%);
    color: #fff;
    font-size: 0.6rem;
    font-weight: 600;
    text-align: left;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
    margin-bottom: 0.24rem;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .subtitle {
    color: #8297c0;
    font-size: 0.32rem;
    font-weight: 400;
    margin-bottom: 0.4rem;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
    text-align: left;
  }

  .learn-more-button {
    margin: 0;
  }
}
</style>
