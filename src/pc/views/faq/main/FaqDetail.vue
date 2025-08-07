<template>
  <div class="faq-detail-con">
    <motion.div
      class="faq-list"
      :initial="{ opacity: 0, x: -50 }"
      :in-view="{ opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.1 } }"
    >
      <motion.div
        v-for="(item, index) in props.list"
        :key="item.id"
        :initial="{ opacity: 0, y: 30 }"
        :in-view="{
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            delay: 0.2 + index * 0.1,
            ease: 'easeOut'
          }
        }"
      >
        <FaqCard
          class="faq-item-card"
          :data="item"
          :active="props.modelValue?.question"
          @change="handleChange"
        />
      </motion.div>
    </motion.div>
    <motion.div
      class="faq-detail"
      :initial="{ opacity: 0, x: 50 }"
      :in-view="{ opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.3 } }"
    >
      <!-- 目录 -->
      <motion.div
        class="faq-directory"
        :initial="{ opacity: 0, y: 20 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.4 } }"
      >
        <span class="faq-bac" @click="emits('changeFaq')">FAQ</span>
        <img class="img" src="@/assets/images/pc/san.png" alt="" />
        <span>{{ props.modelValue?.faqType }}</span>
        <img class="img" src="@/assets/images/pc/san.png" alt="" />
        <span>{{ props.modelValue?.question }}</span>
      </motion.div>
      <motion.div
        class="faq-content"
        :initial="{ opacity: 0, y: 30 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5 } }"
      >
        <motion.div
          class="faq-question"
          :initial="{ opacity: 0, y: 20 }"
          :in-view="{ opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.6 } }"
        >
          {{ props.modelValue?.question }}
        </motion.div>
        <motion.div
          class="faq-answer"
          :initial="{ opacity: 0, y: 20 }"
          :in-view="{ opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.7 } }"
          v-html="formattedContent"
        ></motion.div>
      </motion.div>
    </motion.div>
  </div>
</template>

<script setup>
import { computed, watch, nextTick } from 'vue'
import { motion } from 'motion-v'
import FaqCard from './FaqCard.vue'

const props = defineProps({
  list: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: Object,
    default: () => ({})
  }
})

const emits = defineEmits(['update:modelValue', 'changeFaq'])

const handleChange = data => {
  emits('update:modelValue', data)
}

// 格式化内容，确保换行符正确显示
const formattedContent = computed(() => {
  const content = props.modelValue?.content || ''
  if (!content) return ''

  // 如果内容已经包含HTML标签，直接返回
  if (content.includes('<br>') || content.includes('<p>') || content.includes('<div>')) {
    return content
  }

  // 否则将换行符转换为<br>标签
  return content.replace(/\r\n/g, '<br>').replace(/\n/g, '<br>').replace(/\r/g, '<br>')
})

// 监听FAQ问题变化，自动滚动到页面顶部
watch(
  () => props.modelValue?.question,
  (newQuestion, oldQuestion) => {
    if (newQuestion && newQuestion !== oldQuestion) {
      nextTick(() => {
        // 找到正确的滚动容器
        const scrollContainer = document.querySelector('.faq-content')
        if (!scrollContainer) {
          console.warn('Failed to find scroll container .scroll-wrapper')
          return
        }

        // 获取FAQ内容区域
        const faqDetailElement = document.querySelector('.faq-detail-con')
        if (faqDetailElement) {
          // 获取滚动容器的位置
          const containerRect = scrollContainer.getBoundingClientRect()
          const elementRect = faqDetailElement.getBoundingClientRect()

          // 计算元素在滚动容器中的相对位置
          const elementTopInContainer =
            elementRect.top - containerRect.top + scrollContainer.scrollTop

          // 根据1920px设计稿基准计算偏移量 (120px / 1920px = 1.2rem)
          const offsetPx = (window.innerWidth * 1.2) / 19.2

          // 滚动到该位置，留一些顶部间距
          scrollContainer.scrollTo({
            top: elementTopInContainer - offsetPx,
            behavior: 'smooth'
          })
        } else {
          // 如果找不到FAQ内容区域，则滚动到容器顶部
          scrollContainer.scrollTo({
            top: 0,
            behavior: 'smooth'
          })
        }
      })
    }
  }
)
</script>

<style lang="scss" scoped>
.faq-detail-con {
  display: flex;
  justify-content: flex-start;
  width: 100%;
  padding: 0 1.65rem;
  gap: 0.4rem;
  box-sizing: border-box;
  overflow: hidden;

  .faq-list {
    flex: 1;
    min-width: 0;
    max-width: 33.33%;
    overflow: hidden;

    .faq-item-card {
      border-radius: 0;

      &:first-child {
        border-top-left-radius: 0.16rem;
        border-top-right-radius: 0.16rem;
      }

      &:last-child {
        border-bottom-left-radius: 0.16rem;
        border-bottom-right-radius: 0.16rem;
      }
    }
  }

  .faq-detail {
    flex: 2;
    min-width: 0;
    max-width: 66.67%;
    overflow: hidden;

    .faq-directory {
      display: flex;
      align-items: center;
      gap: 0.12rem;
      margin-bottom: 0.12rem;
      color: #fff;
      font-size: 0.16rem;
      line-height: 1.5;
      word-wrap: break-word;
      overflow-wrap: break-word;

      .faq-bac {
        cursor: pointer;

        &:hover {
          color: #3b76ec;
        }
      }

      .img {
        height: 0.08rem;
      }
    }

    .faq-content {
      // background-color: #fff;
      color: #fff;
      border-radius: 0.16rem;

      .faq-question {
        position: relative;
        padding: 0.32rem 0.32rem 0.24rem;
        background: rgb(255 255 255 / 11%);
        font-size: 0.18rem;
        font-weight: 500;
        line-height: 1.5;
        border-bottom: 1px solid #f2f2f2;

        &::before {
          position: absolute;
          top: 50%;
          left: 0;
          display: block;
          width: 0.04rem;
          height: 0.24rem;
          margin-top: 0.02rem;
          content: '';
          background-color: #3b76ec;
          transform: translateY(-50%);
        }
      }

      .faq-answer {
        padding: 0.2rem 0.32rem 0.64rem;
        background: rgb(255 255 255 / 8%);
        font-size: 0.16rem;
        font-weight: normal;
        line-height: 0.24rem;
        word-wrap: break-word;
        overflow-wrap: break-word;
      }
    }
  }

  // 平板响应式
  @media (width <= 1200px) {
    gap: 0.3rem;
    padding: 0 1.15rem;

    .faq-list {
      max-width: 35%;
    }

    .faq-detail {
      max-width: 65%;

      .faq-directory {
        font-size: 0.14rem;
        gap: 0.1rem;
        margin-bottom: 0.1rem;

        .img {
          height: 0.06rem;
        }
      }

      .faq-content {
        .faq-question {
          padding: 0.25rem 0.25rem 0.2rem;
          font-size: 0.16rem;

          &::before {
            width: 0.03rem;
            height: 0.2rem;
          }
        }

        .faq-answer {
          padding: 0.15rem 0.25rem 0.5rem;
          font-size: 0.14rem;
          line-height: 0.22rem;
        }
      }
    }
  }

  // 手机响应式
  @media (width <= 768px) {
    flex-direction: column;
    gap: 0.2rem;
    padding: 0 0.4rem;

    .faq-list {
      order: 2;
      max-width: 100%;
    }

    .faq-detail {
      order: 1;
      max-width: 100%;

      .faq-directory {
        font-size: 0.12rem;
        gap: 0.08rem;
        margin-bottom: 0.08rem;
        flex-wrap: wrap;

        .img {
          height: 0.05rem;
        }
      }

      .faq-content {
        .faq-question {
          padding: 0.2rem 0.2rem 0.15rem;
          font-size: 0.14rem;

          &::before {
            width: 0.025rem;
            height: 0.15rem;
          }
        }

        .faq-answer {
          padding: 0.12rem 0.2rem 0.4rem;
          font-size: 0.12rem;
          line-height: 0.18rem;
        }
      }
    }
  }
}
</style>
