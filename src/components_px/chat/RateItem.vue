<template>
  <div class="rate-item">
    <span
      v-for="(item, i) in icons"
      :key="item + i"
      @mouseenter="handleMouseEnter(i)"
      @mouseleave="handleMouseLeave"
      @click="handleClick(i)"
    >
      <svg :class="['icon', { active: (hoverIndex ?? value) === i }]" aria-hidden="true">
        <use :xlink:href="item"></use>
      </svg>
    </span>
  </div>
</template>

<script setup>
const props = defineProps({
  value: {
    type: Number,
    default: null
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:value'])
const icons = ['#icon-bad', '#icon-good']

const hoverIndex = ref(null)
const handleMouseEnter = index => {
  if (props.disabled) return
  hoverIndex.value = index
}
const handleMouseLeave = () => {
  if (props.disabled) return
  hoverIndex.value = null
}
const handleClick = index => {
  if (props.disabled) return
  emit('update:value', index)
}
</script>

<style lang="scss" scoped>
.rate-item {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  .icon {
    cursor: pointer;
    fill: #ced0d5;
    width: 28px;
    height: 28px;
    &.active {
      fill: #516da7;
    }
  }
}
</style>
