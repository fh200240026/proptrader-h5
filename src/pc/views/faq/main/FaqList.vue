<template>
  <div class="faq-list">
    <FaqCard
      v-for="(item, index) in props.list"
      :key="item.id"
      :data="item"
      :is-overflow="!props.isMobile"
      :is-mobile="props.isMobile"
      :active-question="props.modelValue?.question"
      :motion-initial="{ opacity: 0, y: 60 }"
      :motion-in-view="{
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.5,
          delay: index * 0.1,
          ease: 'easeOut'
        }
      }"
      @change="handleChange"
    />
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
  },
  isMobile: {
    type: Boolean,
    default: false
  }
})

const emits = defineEmits(['update:modelValue'])
const handleChange = data => {
  // 在移动端时，如果点击的是同一个问题，则清空选择（收起详情）
  if (props.isMobile && props.modelValue?.question === data.question) {
    emits('update:modelValue', {})
  } else {
    emits('update:modelValue', data)
  }
}
</script>

<style lang="scss" scoped>
.faq-list {
  display: flex;
  justify-content: center;
  margin: 0 1.25rem;
  gap: 0.36rem;
  flex-wrap: wrap;

  // 平板响应式
  @media (width <= 1200px) {
    gap: 0.4rem;
    margin: 0 1.15rem;
  }

  // 手机响应式
  @media (width <= 768px) {
    flex-direction: column;
    align-items: center;
    margin: 0 0.4rem;
    gap: 0.3rem;
  }
}
</style>
