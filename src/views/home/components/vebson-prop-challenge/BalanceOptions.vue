<template>
  <div class="balance-options">
    <div
      v-for="option in options"
      :key="option.value"
      class="option"
      :class="{ active: option.key === selectedValue }"
      @click="$emit('select', option.key)"
    >
      <div class="value">{{ option.value }}</div>
      <div v-if="option.tag" class="tag">{{ option.tag }}</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  options: {
    type: Array,
    required: true
  },
  selectedValue: {
    type: String,
    required: true
  }
})

defineEmits(['select'])
</script>

<style lang="scss" scoped>
.balance-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;

  .option {
    background: #fff;
    border-radius: 24px;
    padding: 16px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;

    .value {
      font-size: 16px;
      font-weight: bold;
      color: #03242a;
    }

    .tag {
      font-size: 12px;
      color: #ff6b35;
      margin-top: 4px;
    }

    &.active {
      background: #f26443;

      .value,
      .tag {
        color: #fff;
      }
    }
  }
}
</style>
