<template>
  <div class="step-indicator">
    <div
      v-for="index in 5"
      :key="index"
      class="dot"
      :class="{ active: modelValue === index - 1 }"
      @click="$emit('update:modelValue', index - 1)"
    ></div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Number,
    required: true
  }
})

defineEmits(['update:modelValue'])
</script>

<style lang="scss" scoped>
.step-indicator {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-bottom: 40px;

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: rgb(255 255 255 / 30%);
    cursor: pointer;
    transition: all 0.3s ease;

    &.active {
      background-color: #fff;
      transform: scale(1.2);
    }
  }
}
</style>
