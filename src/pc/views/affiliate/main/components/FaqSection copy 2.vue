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
            <svg
              v-if="activeIndex === index"
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="4"
              viewBox="0 0 18 4"
              fill="none"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M16.5 0.078125C16.8978 0.078125 17.2794 0.236161 17.5607 0.517465C17.842 0.79877 18 1.1803 18 1.57812C18 1.97595 17.842 2.35748 17.5607 2.63878C17.2794 2.92009 16.8978 3.07812 16.5 3.07812C5.66225 3.07812 12.3377 3.07812 1.5 3.07812C1.10218 3.07812 0.720645 2.92009 0.43934 2.63878C0.158036 2.35748 0 1.97595 0 1.57812C0 1.1803 0.158036 0.79877 0.43934 0.517465C0.720645 0.236161 1.10218 0.078125 1.5 0.078125C12.3377 0.078125 5.66225 0.078125 16.5 0.078125Z"
                fill="black"
              />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="19"
              viewBox="0 0 18 19"
              fill="none"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M7.5 8.07812V2.07812C7.5 1.6803 7.65804 1.29877 7.93934 1.01747C8.22064 0.736161 8.60218 0.578125 9 0.578125C9.39782 0.578125 9.77936 0.736161 10.0607 1.01747C10.342 1.29877 10.5 1.6803 10.5 2.07812V8.07812H16.5C16.8978 8.07812 17.2794 8.23616 17.5607 8.51747C17.842 8.79877 18 9.1803 18 9.57812C18 9.97595 17.842 10.3575 17.5607 10.6388C17.2794 10.9201 16.8978 11.0781 16.5 11.0781H10.5V17.0781C10.5 17.476 10.342 17.8575 10.0607 18.1388C9.77936 18.4201 9.39782 18.5781 9 18.5781C8.60218 18.5781 8.22064 18.4201 7.93934 18.1388C7.65804 17.8575 7.5 17.476 7.5 17.0781V11.0781H1.5C1.10218 11.0781 0.720645 10.9201 0.43934 10.6388C0.158036 10.3575 0 9.97595 0 9.57812C0 9.1803 0.158036 8.79877 0.43934 8.51747C0.720645 8.23616 1.10218 8.07812 1.5 8.07812H7.5Z"
                fill="#222222"
              />
            </svg>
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
