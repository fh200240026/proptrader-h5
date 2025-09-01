<template>
  <section class="bottom-button-section">
    <button
      class="btn-start-challenge-bottom"
      :class="{ 'btn-disabled': disabled }"
      :disabled="disabled"
      @click="handlePrimaryAction"
    >
      <div class="ellipse" />
      <div class="btn-text">{{ primaryButtonText }}</div>
    </button>
    <button v-if="showBackButton" class="btn-back-bottom" @click="handleSecondaryAction">
      {{ secondaryButtonText }}
    </button>
  </section>
</template>

<script setup>
defineOptions({
  name: 'PromotionBottomButtons'
})

const props = defineProps({
  primaryButtonText: {
    type: String,
    default: 'Get Started Now !'
  },
  secondaryButtonText: {
    type: String,
    default: 'Back'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  showBackButton: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['primary-click', 'secondary-click'])

const handlePrimaryAction = () => {
  if (!props.disabled) {
    emit('primary-click')
  }
}

const handleSecondaryAction = () => {
  emit('secondary-click')
}
</script>

<style lang="scss" scoped>
// 底部按钮模块样式
.bottom-button-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.24rem;
  width: 100%;
  max-width: 4.5rem;
  margin: 1.4rem auto 1rem;
}

.btn-start-challenge-bottom,
.btn-back-bottom {
  width: 4.54rem;
  height: 0.48rem;
  color: $primary-color;
  font-family: Poppins;
  font-size: 0.14rem;
  font-weight: 600;
  border-radius: 0.04rem;
  border: none;
  cursor: pointer;
  text-transform: capitalize;
  font-style: normal;
  line-height: normal;
}

.btn-start-challenge-bottom {
  position: relative;
  background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
  color: #fff;
  overflow: hidden;

  .ellipse {
    &::before {
      position: absolute;
      top: -109px;
      left: -143px;
      z-index: 0;
      width: 266px;
      height: 189px;
      background: #003bec;
      content: '';
      border-radius: 266px;
      filter: blur(32px);
    }

    &::after {
      position: absolute;
      right: -90px;
      bottom: -119px;
      z-index: 0;
      width: 213px;
      height: 213px;
      border-radius: 50%;
      background: #3b76ec;
      content: '';
      filter: blur(32px);
    }
  }

  .btn-text {
    position: relative;
    z-index: 1;
  }

  &:hover {
    opacity: 0.8;
  }

  &.btn-disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
}

.btn-back-bottom {
  background: #fff;
  color: $primary-color;
  border: 1px solid #eee;

  &:hover {
    opacity: 0.8;
  }
}

// 移动端底部按钮模块样式
@media (width <= 768px) {
  .bottom-button-section {
    max-width: 80%;
  }

  .btn-start-challenge-bottom,
  .btn-back-bottom {
    height: 0.5rem;
    font-size: 0.16rem;
  }
}
</style>
