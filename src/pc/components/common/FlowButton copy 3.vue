<template>
  <div
    class="flow-btn-wrapper"
    :style="wrapperStyle"
    :variants="buttonVariants"
    initial="initial"
    animate="animate"
    whileHover="hover"
    whileTap="press"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <div class="flow-btn" :style="mainStyle">
      <!-- 光泽效果 -->
      <div class="shine-effect" :variants="shineEffectVariants" />

      <!-- 椭圆光效 -->
      <div :class="ellipseClass" />

      <!-- 按钮文字 -->
      <div class="text-wrapper" :style="textStyle">{{ text }}</div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue'

defineOptions({
  name: 'FlowButton'
})

const props = defineProps({
  text: {
    type: String,
    default: 'Button'
  },
  textColor: {
    type: String,
    default: '#fff'
  },
  wrapperColor: {
    type: String,
    default: ''
  },
  minWidth: {
    type: String,
    default: '1.98rem'
  },
  minHeight: {
    type: String,
    default: '0.47rem'
  },
  ellipseStyle: {
    type: [Number, String],
    default: 1,
    validator: value => [1, 2, '1', '2'].includes(value)
  }
})

const emit = defineEmits(['mousemove', 'mouseleave', 'click'])

// 计算属性
const wrapperStyle = computed(() => {
  if (props.wrapperColor) {
    return {
      border: `0.01rem solid ${props.wrapperColor}`,
      padding: '0.025rem'
    }
  }
  return {}
})

const mainStyle = computed(() => ({
  minWidth: props.minWidth,
  minHeight: props.minHeight
}))

const textStyle = computed(() => ({
  color: props.textColor
}))

const ellipseClass = computed(() => ({
  ellipse: props.ellipseStyle == 1,
  'ellipse-2': props.ellipseStyle == 2
}))

// 按钮动画变体
const buttonVariants = {
  initial: {
    scale: 1,
    transition: { duration: 0.3 }
  },
  animate: {
    scale: 1,
    transition: { duration: 0.3 }
  },
  hover: {
    scale: 1.05,
    transition: { duration: 0.3, ease: 'easeOut' }
  },
  press: {
    scale: 0.98,
    transition: { duration: 0.1 }
  }
}

// 光泽效果变体
const shineEffectVariants = {
  initial: { x: '-100%', opacity: 0 },
  animate: { x: '-100%', opacity: 0 },
  hover: {
    x: '100%',
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeInOut' }
  }
}

const handleMouseMove = event => {
  emit('mousemove', event)
}

const handleMouseLeave = () => {
  emit('mouseleave')
}
</script>

<style lang="scss" scoped>
// 导入项目变量
@import '@/styles/variables';

// 定义可动画的CSS变量，用于流光边框旋转
@property --border-gradient-angle {
  syntax: '<angle>';
  inherits: true;
  initial-value: 0turn;
}

.flow-btn-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
  width: fit-content;
  margin: 0 auto;
  padding: 0.015rem; // 留出流光边框的空间
  border-radius: 0.1rem;
  cursor: pointer;

  &:hover {
    padding: 0.02rem;
  }

  //   background-image: conic-gradient(
  //     from var(--border-gradient-angle) at 50% 50%,
  //     transparent,
  //     $primary-color 14%,
  //     // 主题蓝色 #3b76ec
  //     #6b96ff 28%,
  //     // 亮蓝色
  //     $primary-light-blue 42%,
  //     // 浅蓝灰 #97a3ba
  //     #2d5fcc 56%,
  //     // 深蓝色
  //     #9bb5ff 70%,
  //     // 很亮的蓝色
  //     transparent 84%
  //   );

  background-image: conic-gradient(
    from var(--border-gradient-angle) at 50% 50%,
    $primary-color,
    #fff 14%,
    $primary-color 18%
  );
  background-size: contain;

  // 流光旋转动画 - 快速版本
  animation: buttonBorderSpin 3.5s linear infinite;

  // 悬停时加速旋转
  &:hover,
  &:active {
    animation-duration: 2s;

    .flow-btn {
      box-shadow:
        inset 0 0.01rem 0.03rem rgb(255 255 255 / 20%),
        0 0.04rem 0.15rem rgba($primary-color, 0.4),
        0 0.02rem 0.08rem rgba($primary-light-blue, 0.3);
    }

    .text-wrapper {
      text-shadow:
        0 0 0.08rem rgba($primary-color, 0.8),
        0 0 0.04rem rgb(255 255 255 / 60%),
        0 0.01rem 0.02rem rgb(0 0 0 / 40%);
    }

    .shine-effect {
      opacity: 1;
      transform: translateX(100%);
    }
  }

  // 激活时效果
  &:active {
    .flow-btn {
      transform: translateY(0);
      box-shadow:
        inset 0 0.01rem 0.02rem rgb(255 255 255 / 15%),
        0 0.02rem 0.08rem rgba($primary-color, 0.25);
    }
  }
}

// 流光边框旋转动画

@keyframes buttonBorderSpin {
  0% {
    --border-gradient-angle: 0turn;
  }

  100% {
    --border-gradient-angle: 1turn;
  }
}

.flow-btn {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0.1rem 0.2rem;
  border-radius: 0.1rem;
  overflow: hidden;
  background: $primary-color;

  // 基于项目主题的渐变背景
  //   background: linear-gradient(
  //     135deg,
  //     $primary-color-background 0%,
  //     // #020b1d
  //     #1a2554 25%,
  //     // 深蓝色
  //     $bg-dark-1 50%,
  //     // #0e1117
  //     #1e2d5d 75%,
  //     // 深蓝色
  //     $primary-color-background 100% // #020b1d
  //   );

  //   // 内部微光效果
  //   &::before {
  //     content: '';
  //     position: absolute;
  //     inset: 0;
  //     background: linear-gradient(45deg, transparent 30%, rgb(255 255 255 / 8%) 50%, transparent 70%);
  //     background-size: 300% 300%;
  //     animation: innerGlow 4s ease-in-out infinite;
  //     pointer-events: none;
  //   }
}

// 内部微光动画

@keyframes innerGlow {
  0%,
  100% {
    background-position: 0% 0%;
    opacity: 0.3;
  }

  50% {
    background-position: 100% 100%;
    opacity: 0.8;
  }
}

.shine-effect {
  position: absolute;
  top: 0;
  left: -100%;
  z-index: 2;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgb(255 255 255 / 30%) 50%, transparent);
  transform: skewX(-20deg);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
}

.ellipse {
  position: absolute;
  bottom: -2.1rem;
  left: 50%;
  z-index: 1;
  width: 2.15rem;
  height: 2.15rem;
  background: $text-white-0;
  border-radius: 50%;
  filter: blur(0.4rem);
  transform: translateX(-50%);
  opacity: 0.8;
}

.ellipse-2 {
  position: absolute;
  bottom: -1.5rem;
  left: 50%;
  z-index: 1;
  width: 1.5rem;
  height: 1.5rem;
  background: $text-white-0;
  border-radius: 50%;
  filter: blur(0.2rem);
  transform: translateX(-50%);
  opacity: 0.9;
}

// 椭圆光效脉冲动画

@keyframes ellipsePulse {
  0%,
  100% {
    opacity: 0.4;
    transform: translate(-50%, -50%) scale(1);
  }

  50% {
    opacity: 0.8;
    transform: translate(-50%, -50%) scale(1.1);
  }
}

.text-wrapper {
  position: relative;
  z-index: 3;
  color: #fff;
  font-size: 0.18rem;
  font-weight: 600;
  text-align: center;
  letter-spacing: 0.02rem;
  line-height: 1.2;
  text-shadow:
    0 0.01rem 0.02rem rgb(0 0 0 / 50%),
    0 0 0.04rem rgba($primary-color, 0.3);
  transition: all 0.3s ease;
}

// 响应式设计
@media (width <= 768px) {
  .text-wrapper {
    font-size: 0.16rem;
  }
}

// 减少动画偏好
@media (prefers-reduced-motion: reduce) {
  .flow-btn-wrapper {
    animation: none;
  }

  .flow-btn::before {
    animation: none;
  }

  .ellipse {
    animation: none;
  }

  .shine-effect {
    transition: none;
  }
}

// 高对比度模式
@media (prefers-contrast: high) {
  .flow-btn-wrapper {
    background-image: conic-gradient(
      from var(--border-gradient-angle) at 50% 50%,
      transparent,
      $text-white-0 14%,
      transparent 28%
    );
  }

  .flow-btn {
    background: $bg-dark-0;
    border: 0.01rem solid $text-white-0;
  }

  .text-wrapper {
    color: $text-white-0;
    text-shadow: none;
  }
}
</style>
