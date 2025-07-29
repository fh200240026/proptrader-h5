<template>
  <div class="alliance-model-section">
    <div class="container">
      <motion.h2
        class="section-title"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
      >
        How Our Affiliate Program Works
      </motion.h2>
      <motion.div
        class="steps-scroll-wrapper"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
      >
        <div class="steps-container">
          <div class="timeline">
            <span class="timeline-item"></span>
            <span class="timeline-line"></span>
            <span class="timeline-light"></span>
          </div>
          <motion.div
            v-for="(step, index) in steps"
            :key="step.id"
            class="step"
            :initial="{ opacity: 0, y: 80 }"
            :in-view="{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.6,
                delay: 0.3 + index * 0.15,
                ease: 'easeOut'
              }
            }"
          >
            <div class="step-title">{{ step.title }}</div>
            <div class="step-description">{{ step.description }}</div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { motion } from 'motion-v'

defineOptions({
  name: 'AllianceModelSection'
})

const steps = ref([
  {
    id: 1,
    title: 'Apply',
    description: 'Apply for an account with us'
  },
  {
    id: 2,
    title: 'Get Verified',
    description: 'Complete your KYC to start referring'
  },
  {
    id: 3,
    title: 'Promote',
    description: 'Share your unique affiliate link and promote V Prop Trader'
  },
  {
    id: 4,
    title: 'Track',
    description: 'Monitor your progress on the affiliate dashboard'
  },
  {
    id: 5,
    title: 'Get Paid',
    description: 'Request your payout and receive your rewards'
  }
])
</script>

<style lang="scss" scoped>
.alliance-model-section {
  margin: 1rem auto;
  color: #fff;
  overflow: hidden;
}

.container {
  max-width: 11.6rem;
  margin: 0 auto;
  text-align: center;
}

.section-title {
  font-size: 0.4rem;
  font-weight: 600;
}

.steps-scroll-wrapper {
  overflow: auto hidden;

  /* Hide scrollbar for a cleaner look */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, and Opera */
  }
}

.steps-container {
  position: relative;
  display: flex;
  justify-content: space-between;
  text-align: center;
  min-width: 12rem; /* Force horizontal scroll on smaller screens */
  padding-top: 1rem; /* Make space for the timeline */
}

.timeline {
  position: absolute;
  top: 0.5rem; /* Position the timeline within the new padding area */
  right: 0;
  left: 0;
  height: 0.04rem;
  background: rgba(#516da7, 0.5);

  .timeline-item {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    width: 0.24rem;
    height: 0.24rem;
    background: #000;
    transform: translateY(-50%);
    border-radius: 50%;
    border: 0.04rem solid rgba(#516da7, 0.5);
  }

  .timeline-line {
    position: absolute;
    top: -1.19rem;
    left: 1.35rem;
    width: 0.04rem;
    height: 2.42rem;
    transform: rotate(-90deg);
    background: linear-gradient(0deg, $primary-light-blue 0%, rgb(61 71 90 / 0%) 100%);
    content: '';
  }

  .timeline-light {
    content: '';
    position: absolute;
    top: -0.215rem;
    left: 2.35rem;
    width: 100%;
    width: 0.43rem;
    height: 0.43rem;
    background: #fff;
    opacity: 0.3;
    filter: blur(0.1365rem);
  }
}

.step {
  position: relative;
  width: 20%;
  padding: 0 0.6rem 0 0.1rem; /* Add more padding on the right for the arrow */

  .step-title {
    display: flex;
    justify-content: center;
    align-items: center;
    color: $primary-light-blue;
    font-size: 0.4rem;
    font-weight: 400;
    margin-bottom: 0.2rem;
    min-height: 1rem;
    font-style: normal;
    line-height: 1.1;
    text-transform: capitalize;
  }

  .step-description {
    margin: 0 auto;
    color: #516da7;
    font-size: 0.16rem;
    font-weight: 500;
    max-width: 2rem;
    font-style: normal;
    line-height: normal;
  }
}

.step:not(:last-child)::after {
  // position: absolute;
  // top: 0.15rem;
  // right: 0.1rem; /* Position arrow inside the new padding area */
  // color: #fff;
  // font-size: 0.6rem;
  // font-weight: 100;
  // content: '>';
  // transform: scaleY(1.8);
}
</style>
