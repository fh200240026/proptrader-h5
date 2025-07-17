<template>
  <div class="alliance-model-section">
    <div class="container">
      <motion.h2
        class="section-title"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
      >
        How Our Alliance Model Works
      </motion.h2>
      <motion.div
        class="steps-scroll-wrapper"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
      >
        <div class="steps-container">
          <div class="timeline"></div>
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
    description: 'Apply for the Alliance Program'
  },
  {
    id: 2,
    title: 'Get Verified',
    description:
      'After verification, you will receive your affiliate account credentials via email.'
  },
  {
    id: 3,
    title: 'Drive',
    description: 'Promote FundedNext and share your affiliate link.'
  },
  {
    id: 4,
    title: 'Track',
    description: 'Track your progress through your alliance dashboard.'
  },
  {
    id: 5,
    title: 'Request Payment',
    description: 'Request payment after reaching the commission goal.'
  }
])
</script>

<style lang="scss" scoped>
.alliance-model-section {
  margin: 1rem auto;
  background: #000;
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
  overflow-x: auto;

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
  background: #516da7;
  opacity: 0.5;

  &::before {
    position: absolute;
    top: 50%;
    left: 0;
    width: 0.14rem;
    height: 0.14rem;
    background: #2a3854;
    content: '';
    transform: translateY(-50%);
    border-radius: 50%;
    border: 0.02rem solid #8c8c8c;
  }

  &::after {
    position: absolute;
    top: 50%;
    left: 0%;
    width: 1.5rem;
    height: 0.1rem;
    content: '';
    transform: translateY(-50%);
    filter: blur(0.08rem);
    background: #fff;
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
    color: #8297c0;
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
    text-transform: capitalize;
  }
}

.step:not(:last-child)::after {
  position: absolute;
  top: 0.15rem;
  right: 0.1rem; /* Position arrow inside the new padding area */
  color: #fff;
  font-size: 0.6rem;
  font-weight: 100;
  content: '>';
  transform: scaleY(1.8);
}
</style>
