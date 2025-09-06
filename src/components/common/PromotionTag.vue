<template>
  <div class="promotion-tag-wrapper" :class="{ 'direction-down': direction === 'down' }">
    <svg
      width="0.92rem"
      height="0.32rem"
      viewBox="0 0 92 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path :d="svgPath" :fill="`url(#${gradientId})`" />
      <defs>
        <linearGradient
          :id="gradientId"
          x1="0"
          y1="0"
          x2="92"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#0055FF" />
          <stop offset="1" stop-color="#A353FF" />
        </linearGradient>
      </defs>
    </svg>
    <span class="promotion-text">{{ text }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: {
    type: String,
    default: 'Buy 1 Free 1'
  },
  direction: {
    type: String,
    default: 'up', // 'up' 或 'down'
    validator: value => ['up', 'down'].includes(value)
  }
})

// 生成唯一的gradient ID避免多个组件实例间的冲突
const gradientId = computed(() => {
  return `promotion-gradient-${Math.random().toString(36).substr(2, 9)}`
})

// 根据direction计算SVG路径
const svgPath = computed(() => {
  if (props.direction === 'down') {
    // 向下箭头：三角形在底部
    return 'M 15 24 L 20 32 L 25 24 H 80 A 12 12 0 0 0 92 12 A 12 12 0 0 0 80 0 H 12 A 12 12 0 0 0 0 12 A 12 12 0 0 0 12 24 H 15 Z'
  } else {
    // 向上箭头：三角形在顶部（原始）
    return 'M 15 8 L 20 0 L 25 8 H 80 A 12 12 0 0 1 92 20 A 12 12 0 0 1 80 32 H 12 A 12 12 0 0 1 0 20 A 12 12 0 0 1 12 8 H 15 Z'
  }
})
</script>

<style lang="scss" scoped>
.promotion-tag-wrapper {
  position: absolute;
  top: calc(100% + 0.02rem); /* 从选项底部向下偏移 */
  left: 50%;
  z-index: 999; /* 高层级但不超过模态框 */
  font-family: Poppins;
  pointer-events: none; /* 确保不干扰点击事件 */
  white-space: nowrap; /* 防止标签文字换行 */

  * {
    font-family: Poppins;
  }

  &.direction-down {
    top: calc(-100% - 0.02rem); /* 向下箭头时，标签在选项上方 */
  }

  .promotion-text {
    position: absolute;
    top: 53%;
    left: 50%;
    color: white;
    font-size: 0.12rem;
    font-weight: 600;
    transform: translateX(-50%) translateY(-50%);
    font-style: italic;
    line-height: 1;
    letter-spacing: 0.002rem;
    white-space: nowrap;
  }

  &.direction-down .promotion-text {
    top: 30%;
  }
}
</style>
