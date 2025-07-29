<template>
  <motion.div
    class="faq-section"
    :initial="{ opacity: 0, y: 50 }"
    :in-view="{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } }"
  >
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 20 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.4 } }"
    >
      FAQ
    </motion.h2>
    <div class="faq-container">
      <motion.div
        v-for="(faq, index) in faqs"
        :key="index"
        class="faq-item"
        :class="{ active: activeIndex === index }"
        @click="toggleFaq(index)"
        :initial="{ opacity: 0, x: 30 }"
        :in-view="{ opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.5 + index * 0.1 } }"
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
          <p class="faq-answer" v-html="faq.answer"></p>
        </motion.div>
      </motion.div>
    </div>
  </motion.div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { motion } from 'motion-v'
import { useFaqListStore } from '@/stores/faq-list'

defineOptions({ name: 'TradingFaqSection' })

const props = defineProps({
  challengeType: {
    type: Number,
    required: true
  }
})

const activeIndex = ref(0)
const faqs = ref([])

const faqListStore = useFaqListStore()

const fetchTradingFaqs = async () => {
  try {
    // 请求 type: 3 的 Trading FAQ (根据实际API调整type值)
    const data = await faqListStore.fetchFaqList({ type: 2 })
    // 合并所有 section 的 list
    faqs.value = (data.data || []).flatMap(section =>
      (section.list || []).map(item => ({
        question: item.question,
        answer: item.content // 注意接口字段为 content
      }))
    )

    // 如果没有数据，使用默认的FAQ数据
    if (faqs.value.length === 0) {
      faqs.value = getDefaultFaqs()
    }
  } catch (e) {
    console.error('Error fetching Trading FAQs:', e)
    faqs.value = getDefaultFaqs()
  }
}

// 根据挑战类型获取默认FAQ数据
const getDefaultFaqs = () => {
  const challengeTypeNames = {
    0: 'Two-Step Challenge',
    1: 'One-Step Challenge',
    3: 'Instant Funding',
    4: 'Climber Challenge'
  }

  const challengeName = challengeTypeNames[props.challengeType] || 'Trading Challenge'

  return []
}

onMounted(() => {
  fetchTradingFaqs()
})

const toggleFaq = index => {
  if (activeIndex.value === index) {
    // activeIndex.value = null // 如需可收起，取消注释
  } else {
    activeIndex.value = index
  }
}
</script>

<style lang="scss" scoped>
.faq-section {
  margin: 1.4rem auto;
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
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(#516da7, 0.5);

  &.active {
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
  color: $primary-light-blue;
  font-size: 0.2rem;
  font-weight: 300;
  font-style: normal;
  line-height: 0.32rem;
  letter-spacing: -0.0025rem;
}

@media (width <= 768px) {
  .faq-section {
    padding: 0.8rem 0.24rem;
  }

  .section-title {
    font-size: 0.32rem;
    margin-bottom: 0.4rem;
  }

  .faq-item {
    padding: 0.16rem;
  }

  .faq-question {
    font-size: 0.18rem;
    line-height: 1.4;
    letter-spacing: normal;
  }

  .icon-toggle {
    width: 0.4rem;
    height: 0.4rem;

    svg {
      width: 14px;
      height: 14px;
    }
  }

  .faq-answer-container {
    margin-top: 0.16rem;
  }

  .faq-answer {
    font-size: 0.14rem;
    line-height: 1.6;
  }
}
</style>
