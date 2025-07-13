<template>
  <section class="steps-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      Join Now To Get A Taste Of The Ultimateexperience.Take<br />
      Off With 4 Simple Steps:
    </motion.h2>

    <motion.div
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.6 } }"
    >
      <ActionButton
        class="btn-start-trading"
        text="Start Trading"
        button-type="white"
        min-width="1.8rem"
        min-height="0.48rem"
      />
    </motion.div>
    <div class="steps-container">
      <motion.div
        v-for="(step, index) in steps"
        :key="index"
        class="step-card"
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
// import iconOpen from '@/assets/images/home/icon-open-account.png'
// import iconDeposit from '@/assets/images/home/icon-deposit.png'
// import iconAccess from '@/assets/images/home/icon-get-access.png'
// import iconWithdraw from '@/assets/images/home/icon-withdraw.png'

defineOptions({
  name: 'StepsSection'
})

const steps = ref([
  {
    // icon: iconOpen,
    title: 'Open',
    description: 'A Live Account And Getverified'
  },
  {
    // icon: iconDeposit,
    title: 'Deposit',
    description: 'To Your Account Thoroughany Of Our Supporteddeposit Methods'
  },
  {
    // icon: iconAccess,
    title: 'Get Access',
    description: 'To Hundreds Of Productsand Start Trading'
  },
  {
    // icon: iconWithdraw,
    title: 'Withdraw',
    description: 'Your Funds Convenientlythrough Any Of Our Supported Withdrawal Start Trading'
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
}

.steps-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.2rem;
}

.step-card {
  position: relative;
  height: 3.1rem;
  padding: 0.4rem 0.2rem;
  background: #0a0d14;
  text-align: center;
  backdrop-filter: blur(10px);
  border-radius: 0.2rem;
  border: 1px solid rgb(81 109 167 / 50%);
}

.step-icon {
  margin-bottom: 0.2rem;

  img {
    height: 0.8rem;
  }
}

.text-content {
  position: absolute;
  top: 1.75rem;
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
}

.step-description {
  margin: 0 auto;
  color: #8297c0;
  font-size: 0.14rem;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: 0.157rem;
  text-transform: capitalize;
}

.btn-start-trading {
  margin-bottom: 0.6rem;
}
</style>
