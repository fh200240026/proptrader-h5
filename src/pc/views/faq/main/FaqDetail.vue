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
        <div class="faq-answer">{{ props.modelValue?.content }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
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
</script>

<style lang="scss" scoped>
.faq-detail-con {
  display: flex;
  gap: 40px;
  padding: 0 229px;
  .faq-list {
    max-height: calc(100vh - 476px);
    overflow-y: auto;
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
      color: #fff;
      font-size: 16px;
      line-height: 1.5;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 12px;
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
        padding: 32px 32px 24px;
        font-size: 18px;
        font-weight: 500;
        line-height: 1.5;
        position: relative;
        border-bottom: 1px solid #f2f2f2;
        &::before {
          content: '';
          display: block;
          width: 4px;
          height: 24px;
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          background-color: $primary-color;
          margin-top: 2px;
        }
      }
      .faq-answer {
        padding: 20px 32px 64px;
        font-weight: 500;
        font-size: 14px;
        font-weight: normal;
        line-height: 24px;
      }
    }
  }
}
</style>
