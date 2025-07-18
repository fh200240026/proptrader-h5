<template>
  <div class="faq-list">
    <FaqCard
      v-for="item in props.list"
      :key="item.id"
      :data="item"
      is-overflow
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
  }
})

const emits = defineEmits(['update:modelValue'])
const handleChange = data => {
  emits('update:modelValue', data)
}
</script>

<style lang="scss" scoped>
.faq-list {
  display: flex;
  gap: 56px;
  flex-wrap: wrap;
  margin: 0 229px;
}
</style>
