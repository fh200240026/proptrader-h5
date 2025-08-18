<template>
  <section class="steps-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      Join Now and Experience the Ultimate Trading Journey.<br />
      Get Started in Just 4 Simple Steps:
    </motion.h2>

    <motion.div
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.6 } }"
    >
      <ActionButton class="btn-start-trading" text="Start Trading" @click="handleStartTrading" />
    </motion.div>
    <div class="steps-container">
      <motion.div
        v-for="(step, index) in steps"
        :key="index"
        class="step-card"
        :style="{ backgroundImage: `url(${step.backgroundImage})` }"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 + index * 0.1 } }"
      >
        <div class="step-icon">
          <!-- <img :src="step.icon" :alt="step.title" /> -->
        </div>
        <div class="text-content">
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-description">{{ step.description }}</p>
        </div>
      </motion.div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { motion } from 'motion-v'
import ActionButton from '@/pc/components/common/ActionButton.vue'
import { trackType4 } from '@/server/api/save-event-tracking-log'
import step1Bg from '@/assets/images/promotion/step-1.png'
import step2Bg from '@/assets/images/promotion/step-2.png'
import step3Bg from '@/assets/images/promotion/step-3.png'
import step4Bg from '@/assets/images/promotion/step-4.png'

defineOptions({
  name: 'StepsSection'
})

// 处理Start Trading按钮点击
const handleStartTrading = () => {
  // 添加活动页start trading埋点
  trackType4._trackStartTrading()
}

const steps = ref([
  {
    backgroundImage: step1Bg,
    title: 'Open',
    description: 'Sign Up and Verify Your Live Trading Account'
  },
  {
    backgroundImage: step2Bg,
    title: 'Deposit',
    description: 'Top Up Your Wallet Through Trusted Payment Methods'
  },
  {
    backgroundImage: step3Bg,
    title: 'Get Access',
    description: 'Unlock Hundreds of Products and Begin Trading'
  },
  {
    backgroundImage: step4Bg,
    title: 'Withdraw',
    description: 'Withdraw Your Profits Smoothly and Securely'
  }
])
</script>

<style lang="scss" scoped>
.steps-section {
  position: relative;
  z-index: 15;
  margin: 1rem auto;
  padding: 0 0.24rem;
  text-align: center;
  max-width: 12rem;
}

.section-title {
  color: #fff;
  font-size: 0.4rem;
  font-weight: 600;
  margin-bottom: 0.6rem;
  line-height: 1.4;

  @media (width < 11.48rem) {
    font-size: 0.32rem;
    margin-bottom: 0.5rem;
  }

  @media (width < 6rem) {
    font-size: 0.28rem;
    margin-bottom: 0.4rem;
  }

  @media (width < 5rem) {
    font-size: 0.24rem;
    margin-bottom: 0.35rem;
  }
}

.steps-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.2rem;
}

.step-card {
  position: relative;
  flex: 0 0 auto;
  width: 2.6rem;
  aspect-ratio: 2.75 / 3.1;
  padding: 0.4rem 0.2rem;
  background: #0a0d14;
  text-align: center;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  backdrop-filter: blur(10px);
  border-radius: 0.2rem;
  border: 1px solid rgb(81 109 167 / 50%);

  // 4个一排的最小宽度：4 * 2.6 + 3 * 0.2 + 0.48 = 11.48rem
  // 2个一排的最小宽度：2 * 2.2 + 1 * 0.2 + 0.48 = 5.08rem

  // 当宽度不够4个卡片时，切换到2个一排
  @media (width < 11.48rem) {
    width: 2.2rem;
    padding: 0.34rem 0.17rem;
  }

  // 当宽度不够2个较大卡片时，进一步缩小
  @media (width < 6rem) {
    width: 1.9rem;
    padding: 0.29rem 0.15rem;
  }

  // 小屏幕进一步缩小
  @media (width < 5rem) {
    width: 1.7rem;
    padding: 0.26rem 0.13rem;
  }

  // 超小屏幕
  @media (width < 4.2rem) {
    width: 1.5rem;
    padding: 0.23rem 0.12rem;
  }
}

.step-icon {
  margin-bottom: 0.2rem;

  img {
    height: 0.8rem;
  }
}

.text-content {
  position: absolute;
  top: 56.45%;
  left: 50%;
  width: 80%;
  text-align: center;
  transform: translateX(-50%);
}

.step-title {
  color: #fff;
  font-size: 0.24rem;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;

  @media (width < 11.48rem) {
    font-size: 0.2rem;
  }

  @media (width < 6rem) {
    font-size: 0.18rem;
  }

  @media (width < 5rem) {
    font-size: 0.16rem;
  }

  @media (width < 4.2rem) {
    font-size: 0.14rem;
  }
}

.step-description {
  margin: 0 auto;
  color: $primary-light-blue;
  font-size: 0.14rem;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: 0.157rem;

  @media (width < 11.48rem) {
    font-size: 0.12rem;
    line-height: 0.135rem;
  }

  @media (width < 6rem) {
    font-size: 0.11rem;
    line-height: 0.124rem;
  }

  @media (width < 5rem) {
    font-size: 0.1rem;
    line-height: 0.113rem;
  }

  @media (width < 4.2rem) {
    font-size: 0.09rem;
    line-height: 0.102rem;
  }
}

.btn-start-trading {
  margin-bottom: 0.6rem;

  @media (width < 11.48rem) {
    margin-bottom: 0.5rem;
  }

  @media (width < 6rem) {
    margin-bottom: 0.4rem;
  }

  @media (width < 5rem) {
    margin-bottom: 0.35rem;
  }
}
</style>
