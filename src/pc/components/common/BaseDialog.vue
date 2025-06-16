<template>
  <div class="ignore-pc-base-dialog-container" v-show="modelValue">
    <el-dialog
      :model-value="modelValue"
      @update:model-value="$emit('update:modelValue', $event)"
      :show-close="false"
      center
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      class="pc-base-dialog"
      align-center
      width="320px"
      destroy-on-close
    >
      <template #header><span></span></template>
      <div class="ignore-dialog-wrapper">
        <slot></slot>
        <img
          v-if="type === 'type1'"
          class="ignore-close-icon"
          src="@/assets/images/icon_close@2x.png"
          @click="$emit('update:modelValue', false)"
        />
        <el-icon
          v-else-if="type === 'type2'"
          class="ignore-close-icon-type2"
          @click="$emit('update:modelValue', false)"
        >
          <Close />
        </el-icon>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ElDialog, ElIcon } from 'element-plus'
import { Close } from '@element-plus/icons-vue'

defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  type: {
    type: String,
    default: 'type1',
    validator: value => ['type1', 'type2'].includes(value)
  }
})

defineEmits(['update:modelValue'])
</script>

<style lang="scss" scoped>
.ignore-pc-base-dialog-container {
  position: relative;
  z-index: 3001;
}

.ignore-dialog-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.ignore-close-icon {
  position: absolute;
  top: -55px;
  right: -13px;
  z-index: 2999;
  width: 28px;
  height: 28px;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
  }
}

.ignore-close-icon-type2 {
  position: absolute;
  top: 13px;
  right: 13px;
  z-index: 2999;
  color: #000;
  font-size: 18px;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.7;
  }
}
</style>

<style lang="scss">
// 全局样式，用于自定义Element Plus弹窗
.pc-base-dialog {
  .el-dialog {
    width: 320px !important;
    margin: 0;
    background: transparent;
    box-shadow: none;
    border-radius: 0;
    max-width: 320px;
  }

  .el-dialog__header {
    display: none;
  }

  .el-dialog__body {
    padding: 0;
    background: transparent;
  }

  .el-dialog__footer {
    display: none;
  }

  // 自定义对话框背景遮罩
  .el-overlay {
    background-color: rgb(0 0 0 / 50%);
    backdrop-filter: blur(3px);
  }
}

// 弹窗出现动画
.pc-base-dialog.el-dialog {
  animation: pcDialogSlideIn 0.3s ease-out;
}

@keyframes pcDialogSlideIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }

  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
</style>
