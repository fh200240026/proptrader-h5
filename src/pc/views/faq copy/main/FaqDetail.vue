<template>
  <div class="faq-detail-con">
    <div class="faq-list">
      <FaqCard
        v-for="item in props.list"
        :key="item.id"
        class="faq-item-card"
        :data="item"
        :active="props.modelValue?.question"
        @change="handleChange"
      />
    </div>
    <div class="faq-detail">
      <!-- 目录 -->
      <div class="faq-directory">
        <span class="faq-bac" @click="emits('changeFaq')">FAQ</span>
        <img class="img" src="@/assets/images/pc/san.png" alt="" />
        <span>{{ props.modelValue?.faqType }}</span>
        <img class="img" src="@/assets/images/pc/san.png" alt="" />
        <span>{{ props.modelValue?.question }}</span>
      </div>
      <div class="faq-content">
        <div class="faq-question">{{ props.modelValue?.question }}</div>
        <div class="faq-answer" v-html="formattedContent"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, watch, nextTick } from 'vue'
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
        const scrollContainer = document.querySelector('.scroll-wrapper')
        if (!scrollContainer) {
          console.warn('无法找到滚动容器 .scroll-wrapper')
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

          // 根据1920px设计稿基准计算偏移量 (100px / 1920px = 5.208333vw)
          const offsetPx = (window.innerWidth * 120) / 1920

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
  gap: 40px;
  padding: 0 229px;

  .faq-list {
    .faq-item-card {
      border-radius: 0;

      &:first-child {
        border-top-left-radius: 16px;
        border-top-right-radius: 16px;
      }

      &:last-child {
        border-bottom-left-radius: 16px;
        border-bottom-right-radius: 16px;
      }
    }
  }

  .faq-detail {
    flex: 1;

    .faq-directory {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
      color: #fff;
      font-size: 16px;
      line-height: 1.5;

      .faq-bac {
        cursor: pointer;

        &:hover {
          color: $primary-color;
        }
      }

      .img {
        height: 8px;
      }
    }

    .faq-content {
      background-color: #fff;
      border-radius: 16px;

      .faq-question {
        position: relative;
        padding: 32px 32px 24px;
        font-size: 18px;
        font-weight: 500;
        line-height: 1.5;
        border-bottom: 1px solid #f2f2f2;

        &::before {
          position: absolute;
          top: 50%;
          left: 0;
          display: block;
          width: 4px;
          height: 24px;
          margin-top: 2px;
          content: '';
          background-color: $primary-color;
          transform: translateY(-50%);
        }
      }

      .faq-answer {
        padding: 20px 32px 64px;
        font-size: 16px;
        font-weight: normal;
        line-height: 24px;
      }
    }
  }
}
</style>
