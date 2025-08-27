<template>
  <motion.div
    :class="['flow-btn-wrapper', { 'hide-shine': props.hideShine }]"
    :style="wrapperStyle"
    :variants="buttonVariants"
    initial="initial"
    animate="animate"
    :whileHover="props.enableWhileHover ? 'hover' : undefined"
    whileTap="press"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
    @click="handleClick"
  >
    <div class="flow-btn" :style="mainStyle">
      <!-- 光泽效果 -->
      <motion.div class="shine-effect" :variants="shineEffectVariants" />

      <!-- 椭圆光效 -->
      <div :class="ellipseClass" />

      <!-- 按钮文字 -->
      <div class="text-wrapper" :style="textStyle">
        <van-loading v-if="props.loading" style="margin-right: 5px" size="12" />
        {{ text }}
      </div>
    </div>
  </motion.div>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue'
import { motion } from 'motion-v'
import { useButtonMotion } from '@/composables/useButtonMotion'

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
  textRadius: {
    type: String,
    default: null
  },
  textSize: {
    type: String,
    default: null
  },
  wrapperColor: {
    type: String,
    default: ''
  },
  backgroundColor: {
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
  },
  hideShine: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  },
  enableWhileHover: {
    type: Boolean,
    default: true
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
  minHeight: props.minHeight,
  backgroundColor: props.backgroundColor
}))

const textStyle = computed(() => ({
  color: props.textColor,
  fontSize: props.textSize,
  borderRadius: props.textRadius
}))

const ellipseClass = computed(() => ({
  ellipse: props.ellipseStyle == 1,
  'ellipse-2': props.ellipseStyle == 2
}))

// 使用 motion 动画
const { buttonVariants, shineEffectVariants } = useButtonMotion({
  hasShadow: true,
  shineDuration: 1.5 // 调慢扫光速度，配合流光边框 3s 的节奏
})

const handleMouseMove = event => {
  emit('mousemove', event)
}

const handleMouseLeave = () => {
  emit('mouseleave')
}

const handleClick = event => {
  if (props.disabled || props.loading) return
  emit('click', event)
}
</script>

<style lang="scss" scoped>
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
  border-radius: 0.14rem;
  cursor: pointer;

  &::before {
    content: '';
    position: absolute;
    z-index: 0;
    inset: -0.01rem;
    border-radius: calc(0.1rem + 0.02rem);
    background-image: conic-gradient(
      from var(--border-gradient-angle) at 50% 50%,
      transparent,
      #fff 18%,
      transparent 28%
    );
    background-size: contain;
    animation: buttonBorderSpin 3s linear infinite;
  }

  &.hide-shine {
    &::before {
      display: none;
    }
  }

  // &::after {
  //   content: '';
  //   position: absolute;
  //   z-index: -1;
  //   inset: 0.01rem;
  //   border-radius: calc(0.1rem + 0.02rem);
  //   background-image: conic-gradient(
  //     from var(--border-gradient-angle) at 50% 50%,
  //     transparent,
  //     #afc4ff 14%,
  //     transparent 58%
  //   );
  //   background-size: contain;
  //   animation: buttonBorderSpin 3s linear infinite;
  // }

  // 悬停效果
  &:hover {
    .flow-btn {
      //   transform: translateY(-1px);
      box-shadow:
        0 0.04rem 0.15rem rgba($primary-color, 0.4),
        0 0.02rem 0.08rem rgba($primary-light-blue, 0.3);
    }

    .text-wrapper {
      text-shadow:
        0 0 0.08rem rgba($primary-color, 0.8),
        0 0 0.04rem rgb(255 255 255 / 60%),
        0 0.01rem 0.02rem rgb(0 0 0 / 40%);
    }
  }

  // 激活时效果
  &:active {
    .flow-btn {
      transform: translateY(0);
      box-shadow: 0 0.02rem 0.08rem rgba($primary-color, 0.25);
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
  border: 0.01rem solid rgb(255 255 255 / 32%);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  // 流光边框效果 - 在内层按钮上
  // &::before {
  //   content: '';
  //   position: absolute;
  //   z-index: -1;
  //   inset: -0.02rem;
  //   border-radius: calc(0.1rem + 0.02rem);

  //   // background: conic-gradient(
  //   //   from var(--border-gradient-angle) at 50% 50%,
  //   //   transparent,
  //   //   $primary-color 14%,
  //   //   #6b96ff 28%,
  //   //   $primary-light-blue 42%,
  //   //   #2d5fcc 56%,
  //   //   #9bb5ff 70%,
  //   //   transparent 84%
  //   // );
  //   background-image: conic-gradient(
  //     from var(--border-gradient-angle) at 50% 50%,
  //     $primary-color,
  //     #fff 14%,
  //     $primary-color 18%
  //   );
  //   background-size: contain;
  //   animation: buttonBorderSpin 3s linear infinite;
  // }

  // // 内层背景遮罩
  // &::after {
  //   content: '';
  //   position: absolute;
  //   z-index: -1;

  //   // inset: 0.02rem;
  //   border-radius: calc(0.1rem - 0.01rem);
  //   background: $primary-color;
  // }

  // 悬停时加速流光
  &:hover::before {
    // animation-duration: 2s;
  }

  &:hover::after {
    // inset: 0.02rem;
  }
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
  left: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgb(255 255 255 / 50%), transparent);
  pointer-events: none;
}

.ellipse {
  position: absolute;
  bottom: -1.4345rem;
  left: 50%;
  z-index: 1;
  width: 1.5rem;
  height: 1.5rem;
  background: #fff;
  border-radius: 50%;
  filter: blur(0.2rem);
  transform: translateX(-50%);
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
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  font-size: 0.18rem;
  font-weight: 600;
  text-align: center;
  letter-spacing: 0.02rem;
  line-height: 1.2;
  text-shadow:
    0 0.01rem 0.02rem rgb(0 0 0 / 50%),
    0 0 0.04rem rgba($primary-color, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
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
