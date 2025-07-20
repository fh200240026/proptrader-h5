<template>
  <teleport to="body">
    <base-dialog
      :model-value="modelValue"
      @update:model-value="$emit('update:modelValue', $event)"
      :type="type"
    >
      <div class="common-dialog-content" :class="customClass">
        <!-- 标题 - 仅在提供title时显示 -->
        <div class="title" v-if="title">{{ title }}</div>

        <!-- 描述文本 -->
        <div class="description" v-html="description"></div>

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
import { onMounted, watch, ref } from 'vue'

const props = defineProps({
  type: {
    type: String,
    required: false,
    default: 'type2'
  },
  modelValue: {
    type: Boolean,
    required: true
  },
  // 标题 - 更改为非必传
  title: {
    type: String,
    required: false,
    default: ''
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
  },
  // 高亮文本颜色
  highlightColor: {
    type: String,
    required: false,
    default: '#FF6060'
  },
  // 添加自定义类名支持
  customClass: {
    type: String,
    required: false,
    default: ''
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

// 动态样式处理
const styleEl = ref(null)

const updateHighlightStyle = () => {
  if (styleEl.value) {
    styleEl.value.textContent = `
      .dialog-highlight {
        color: ${props.highlightColor} !important;
        font-weight: bold;
      }
    `
  }
}

onMounted(() => {
  // 创建动态样式标签
  styleEl.value = document.createElement('style')
  styleEl.value.id = 'dialog-highlight-style'
  document.head.appendChild(styleEl.value)

  // 初始更新样式
  updateHighlightStyle()
})

// 监听颜色变化
watch(
  () => props.highlightColor,
  () => {
    updateHighlightStyle()
  }
)
</script>

<style lang="scss" scoped>
.common-dialog-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 280px;
  padding: 24px 18px 16px;
  font-family: $font-family-sf-pro-display;
  text-align: center;
  min-height: 210px;
  max-height: 50vh;
  border-radius: 8px;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display;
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

    // background: linear-gradient(142deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 42%),
    //   linear-gradient(
    //     202deg,
    //     rgb(255 243 23 / 23.5%) -2%,
    //     rgb(255 255 255 / 0%) 51%,
    //     rgb(255 255 255 / 0%) 51%
    //   ),
    //   linear-gradient(179deg, #ffd19f -17%, #fff 45%);
    background: linear-gradient(180deg, $primary-color 0%, #fff 32%);
    content: '';
  }
}

.title {
  top: 25px;

  // color: #f15c43;
  color: $primary-color;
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
  text-align: left;
  margin-bottom: 90px;
  line-height: 18px;
  min-height: 56px;
  max-height: calc(100% - 120px);
  overflow-y: auto;
  letter-spacing: 0;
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

  // background-color: #f15c43;
  background-color: $primary-color;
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

<style>
/* 高亮文本样式，不使用scoped以确保在所有组件中可见 */
.dialog-highlight {
  font-weight: 700;
}

.dialog-tip {
  color: #888;
  font-size: 12px;
  font-weight: normal;
}
</style>
