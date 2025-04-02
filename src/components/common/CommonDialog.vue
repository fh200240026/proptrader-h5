<template>
  <teleport to="body">
    <base-dialog
      :model-value="modelValue"
      @update:model-value="$emit('update:modelValue', $event)"
      type="type2"
    >
      <div class="common-dialog-content">
        <!-- 标题 -->
        <div class="title">{{ title }}</div>

        <!-- 描述文本 -->
        <div class="description">{{ description }}</div>

        <!-- 按钮区域 -->
        <div class="buttons">
          <div v-if="primaryButtonText" class="primary-button" @click="handlePrimaryAction">
            {{ primaryButtonText }}
          </div>
          <div v-if="secondaryButtonText" class="secondary-button" @click="handleSecondaryAction">
            {{ secondaryButtonText }}
          </div>
        </div>
      </div>
    </base-dialog>
  </teleport>
</template>

<script setup>
import BaseDialog from './BaseDialog.vue'

defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  // 标题
  title: {
    type: String,
    required: true
  },
  // 描述文本
  description: {
    type: String,
    required: true
  },
  // 主按钮文本
  primaryButtonText: {
    type: String,
    required: false,
    default: null
  },
  // 次要按钮文本
  secondaryButtonText: {
    type: String,
    required: false,
    default: null
  }
})

const emit = defineEmits(['update:modelValue', 'primary-action', 'secondary-action'])

// 主按钮点击事件
const handlePrimaryAction = () => {
  emit('primary-action')
  emit('update:modelValue', false)
}

// 次要按钮点击事件
const handleSecondaryAction = () => {
  emit('secondary-action')
  emit('update:modelValue', false)
}
</script>

<style lang="scss" scoped>
.common-dialog-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 280px;
  padding: 24px 20px 16px;
  font-family: $font-family-sf-ui-display;
  text-align: center;
  min-height: 210px;
  max-height: 50vh;
  border-radius: 8px;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -10;
    width: 100%;
    height: 100%;
    background-color: #fff;
    border-radius: 8px;
    content: '';
  }

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 210px;
    border-radius: 8px;
    background: linear-gradient(142deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 42%),
      linear-gradient(
        202deg,
        rgb(255 243 23 / 23.5%) -2%,
        rgb(255 255 255 / 0%) 51%,
        rgb(255 255 255 / 0%) 51%
      ),
      linear-gradient(179deg, #ffd19f -17%, #fff 45%);
    content: '';
  }
}

.title {
  top: 25px;
  color: #f15c43;
  font-family: $font-family-sf-bold;
  font-size: 20px;
  font-weight: 900;
  text-align: center;
  line-height: 20px;
  letter-spacing: 0;
  font-variation-settings: 'opsz' auto;
  text-shadow:
    -2px -2px 0 #fff,
    2px -2px 0 #fff,
    -2px 2px 0 #fff,
    2px 2px 0 #fff;
  margin-bottom: 15px;
}

.description {
  color: rgb(0 0 0 / 80%);
  font-size: 15px;
  font-weight: normal;
  margin-bottom: 24px;
  line-height: 18px;
  text-align: left;
  min-height: 56px;
  max-height: calc(100% - 120px);
  overflow-y: auto;
}

.buttons {
  position: absolute;
  bottom: 15px;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.primary-button {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 250px;
  height: 44px;
  margin-bottom: 8px;
  background-color: #f15c43;
  color: white;
  font-size: 18px;
  font-weight: bold;
  line-height: normal;
  border-radius: 22px;
  cursor: pointer;

  &:active {
    opacity: 0.9;
    transform: scale(0.98);
  }
}

.secondary-button {
  padding: 0 8px;
  color: #999;
  font-size: 15px;
  font-weight: normal;
  cursor: pointer;

  &:active {
    opacity: 0.9;
    transform: scale(0.98);
  }
}
</style>
