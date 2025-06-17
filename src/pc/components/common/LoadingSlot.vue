<template>
  <div class="loading-slot-container">
    <!-- Loading状态插槽 -->
    <div
      v-if="loading"
      class="loading-slot"
      :class="{ 'fade-in': fadeIn }"
      :style="loadingSlotStyle"
    >
      <slot name="loading">
        <div class="default-loading" :style="defaultLoadingStyle">
          <div class="spinner" :style="spinnerStyle"></div>
          <div v-if="loadingText" class="loading-text" :style="textStyle">{{ loadingText }}</div>
        </div>
      </slot>
    </div>

    <!-- 默认内容插槽 -->
    <div v-else class="content-slot" :class="{ 'fade-in': fadeIn }">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

defineOptions({
  name: 'LoadingSlot'
})

const props = defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  loadingText: {
    type: String,
    default: 'Loading...'
  },
  height: {
    type: [String, Number],
    default: 'auto'
  },
  minHeight: {
    type: [String, Number],
    default: 'auto'
  },
  fadeIn: {
    type: Boolean,
    default: false
  },
  spinnerSize: {
    type: [String, Number],
    default: 40
  },
  textSize: {
    type: [String, Number],
    default: 14
  },
  justify: {
    type: String,
    default: 'center',
    validator: value =>
      [
        'flex-start',
        'center',
        'flex-end',
        'space-between',
        'space-around',
        'space-evenly'
      ].includes(value)
  },
  align: {
    type: String,
    default: 'center',
    validator: value => ['flex-start', 'center', 'flex-end', 'stretch', 'baseline'].includes(value)
  }
})

const loadingStyle = computed(() => ({
  minHeight: typeof props.minHeight === 'number' ? `${props.minHeight}px` : props.minHeight,
  height: typeof props.height === 'number' ? `${props.height}px` : props.height
}))

const spinnerStyle = computed(() => {
  const size = typeof props.spinnerSize === 'number' ? `${props.spinnerSize}px` : props.spinnerSize
  const borderWidth = Math.max(2, Math.round(props.spinnerSize * 0.1)) // 根据尺寸动态计算边框宽度

  return {
    width: size,
    height: size,
    borderWidth: `${borderWidth}px`,
    borderStyle: 'solid',
    borderColor: '#f3f3f3',
    borderTopColor: '#E35728'
  }
})

const textStyle = computed(() => ({
  fontSize: typeof props.textSize === 'number' ? `${props.textSize}px` : props.textSize
}))

const loadingSlotStyle = computed(() => ({
  ...loadingStyle.value,
  justifyContent: props.justify
}))

const defaultLoadingStyle = computed(() => ({
  alignItems: props.align
}))
</script>

<style scoped>
.loading-slot-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.loading-slot {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  transition: all 0.3s ease;
}

.content-slot {
  width: 100%;
  height: 100%;
  transition: all 0.3s ease;
}

.default-loading {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
}

.spinner {
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loading-text {
  color: #666;
  text-align: center;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

/* 渐入渐出动画 - 可选 */
.loading-slot.fade-in,
.content-slot.fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
