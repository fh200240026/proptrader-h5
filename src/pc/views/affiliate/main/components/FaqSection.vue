<template>
  <section class="faq-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      FAQ
    </motion.h2>
    <div class="faq-container">
      <div
        v-for="(faq, index) in faqs"
        :key="index"
        class="faq-item"
        :class="{ active: activeIndex === index }"
        @click="toggleFaq(index)"
      >
        <div class="faq-question">
          <span>{{ faq.question }}</span>
          <div class="icon-toggle">
            <span class="icon-toggle-text">{{ activeIndex === index ? '-' : '+' }}</span>
          </div>
        </div>
        <motion.div
          class="faq-answer-container"
          :initial="{ height: 0, opacity: 0, marginTop: '0' }"
          :animate="
            activeIndex === index
              ? { height: 'auto', opacity: 1, marginTop: '0.2rem' }
              : { height: 0, opacity: 0, marginTop: '0' }
          "
          :transition="{ duration: 0.3, ease: 'easeInOut' }"
        >
          <p class="faq-answer">
            {{ faq.answer }}
          </p>
        </motion.div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { motion } from 'motion-v'

defineOptions({
  name: 'FaqSection'
})

const activeIndex = ref(0) // First item is open by default

const faqs = ref([
  {
    question: 'What is Vertigo?',
    answer:
      'Our user-friendly dashboard provides a clear overview of your business operations, allowing you to monitor important metrics and track progress in real-time. Streamline your project.'
  },
  {
    question: 'How can Vertigo benefit my business?',
    answer:
      'Vertigo offers numerous benefits, including increased efficiency, better data-driven decision making, and seamless integration with your existing tools, ultimately boosting your overall productivity and profitability.'
  },
  {
    question: 'Is Vertigo suitable for businesses of all sizes?',
    answer:
      'Yes, Vertigo is designed to be scalable. It is perfectly suitable for small businesses, mid-sized companies, and large enterprises, with flexible plans to match your specific needs.'
  },
  {
    question: 'Can I integrate Vertigo with other tools we use?',
    answer:
      'Absolutely. Vertigo comes with a powerful API and supports integrations with many popular business tools. You can easily connect it to your existing workflow to create a unified ecosystem.'
  },
  {
    question: 'Is my data secure with Vertigo?',
    answer:
      'We take data security very seriously. Vertigo uses industry-standard encryption, regular security audits, and robust access control measures to ensure your data is always safe and protected.'
  }
])

const toggleFaq = index => {
  if (activeIndex.value === index) {
    // Optionally close the item if clicked again
    // activeIndex.value = null;
  } else {
    activeIndex.value = index
  }
}
</script>

<style lang="scss" scoped>
.faq-section {
  margin: 0 auto;
  padding: 1rem 0;
  max-width: 12rem;
}

.section-title {
  color: #fff;
  font-size: 0.4rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 0.6rem;
}

.faq-container {
  display: flex;
  flex-direction: column;
  gap: 0.16rem;
}

.faq-item {
  padding: 0.2rem;

  //   border-radius: 0.08rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(#516da7, 0.5);

  &.active {
    // background-color: #1a233d;
    background: linear-gradient(180deg, rgb(59 118 236 / 36%) 0%, rgb(31 31 31 / 0%) 100%);
  }
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  font-size: 0.32rem;
  font-weight: 500;
  border-radius: 0.08rem;
  font-style: normal;
  line-height: 0.42rem; /* 131.25% */
  letter-spacing: 0.02rem;
}

.icon-toggle {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 0.58rem;
  height: 0.58rem;
  color: #000;
  font-size: 0.24rem;
  font-weight: bold;
  flex-shrink: 0;
  border-radius: 50%;
  background-color: #fff;
  text-align: center;

  .icon-toggle-text {
    color: #000;
    font-size: 0.32rem;
    text-align: center;

    // font-weight: bold;
  }
}

.faq-answer-container {
  overflow: hidden;
}

.faq-answer {
  color: #8297c0;
  font-size: 0.2rem;
  font-weight: 300;
  font-style: normal;
  line-height: 0.32rem;
  letter-spacing: -0.0025rem;
}
</style>
