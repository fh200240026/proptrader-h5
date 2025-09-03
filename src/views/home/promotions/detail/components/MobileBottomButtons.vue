<template>
  <section
    class="bottom-button-section"
    :class="{
      'bottom-button-section--fixed': showFixed
    }"
  >
    <van-button
      v-if="!hideMainButton"
      block
      class="btn-start-challenge-bottom"
      :class="{ 'btn-disabled': disabled }"
      :loading="loading"
      :disabled="disabled"
      @click="handlePrimaryAction"
    >
      <div class="ellipse" />
      <div class="btn-text">{{ primaryButtonText }}</div>
    </van-button>

    <!-- 已参与状态的按钮组 -->
    <template v-if="hideMainButton">
      <van-button block class="btn-start-challenge-bottom btn-disabled" disabled>
        <div class="btn-text">{{ primaryButtonText }}</div>
      </van-button>
      <van-button
        v-if="showBackButton"
        block
        class="btn-back-bottom"
        @click="handleSecondaryAction"
      >
        {{ secondaryButtonText }}
      </van-button>
    </template>
  </section>
</template>

<script setup>
defineOptions({
  name: 'MobileBottomButtons'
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
  loading: {
    type: Boolean,
    default: false
  },
  showFixed: {
    type: Boolean,
    default: false
  },
  showBackButton: {
    type: Boolean,
    default: false
  },
  hideMainButton: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['primary-click', 'secondary-click'])

const handlePrimaryAction = () => {
  if (!props.disabled && !props.loading) {
    emit('primary-click')
  }
}

const handleSecondaryAction = () => {
  emit('secondary-click')
}
</script>

<style lang="scss" scoped>
// 底部按钮区域
.bottom-button-section {
  display: flex;
  flex-direction: column;
  margin: 20px 0 60px;
  padding: 30px 20px 20px;
  gap: 10px;

  // 固定在底部的样式（可参与时）
  &.bottom-button-section--fixed {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 1000;
    margin: 0;
    padding: 16px 20px;
    padding-bottom: calc(16px + env(safe-area-inset-bottom));
    padding-bottom: calc(16px + constant(safe-area-inset-bottom));
    background: linear-gradient(
      to top,
      rgb(13 14 15 / 95%) 0%,
      rgb(13 14 15 / 90%) 50%,
      transparent 100%
    );
    backdrop-filter: blur(10px);
    box-shadow: 0 -4px 20px rgb(0 0 0 / 30%);
  }

  .btn-start-challenge-bottom,
  .btn-back-bottom {
    height: 44px;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    border-radius: 4px;
    border: none;
    font-style: normal;
    line-height: normal;

    &:active {
      opacity: 0.8;
    }
  }

  .btn-start-challenge-bottom {
    position: relative;
    border-radius: 4px;
    background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
    color: #fff;
    overflow: hidden;

    // text-shadow:
    //   0 0 8px rgb(255 255 255 / 60%),
    //   0 0 16px rgb(255 255 255 / 30%);
    .ellipse {
      &::before {
        position: absolute;
        top: -109px;
        left: -183px;
        z-index: 0;
        width: 100%;
        width: 266px;
        height: 189px;
        background: #003bec;
        content: '';
        border-radius: 266px;
        filter: blur(32px);
      }

      &::after {
        position: absolute;
        right: -197px;
        bottom: -127px;
        z-index: 0;
        width: 213px;
        height: 213px;
        background: #3b76ec;
        content: '';
        filter: blur(32px);
      }
    }

    .btn-text {
      position: relative;
      z-index: 1;
    }

    &.btn-disabled {
      // background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  .btn-back-bottom {
    background: #fff;
    color: $primary-color;
    text-shadow:
      0 0 6px rgb(88 144 255 / 40%),
      0 0 12px rgb(88 144 255 / 20%);
  }
}
</style>
