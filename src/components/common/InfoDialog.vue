<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <div class="info-dialog-content-container" :class="dialogClass" :style="dialogStyle">
        <div class="dialog-title">{{ title }}</div>
        <div class="dialog-content">
          <slot>{{ message }}</slot>
        </div>
        <div v-if="showActions" class="action-buttons">
          <van-button
            block
            class="cancel-btn"
            :disabled="!actionable || loading"
            @click="$emit('cancel')"
          >
            {{ cancelText }}
          </van-button>
          <van-button
            block
            type="primary"
            class="confirm-btn"
            :disabled="!actionable || loading"
            :loading="loading"
            @click="$emit('confirm')"
          >
            {{ confirmText }}
          </van-button>
        </div>
      </div>
    </base-dialog>
  </teleport>
</template>

<script>
import { useI18n } from 'vue-i18n'

export default {
  props: {
    modelValue: {
      type: Boolean,
      required: true
    },
    title: {
      type: String,
      default: ''
    },
    message: {
      type: String,
      default: ''
    },
    type: {
      type: String,
      default: 'long',
      validator: value => ['short', 'long'].includes(value)
    },
    height: {
      type: [Number, String],
      default: 200
    },
    actionable: {
      type: Boolean,
      default: true
    },
    showActions: {
      type: Boolean,
      default: false
    },
    confirmText: {
      type: String,
      default() {
        const { t } = useI18n()
        return t('BUTTONS.OK')
      }
    },
    cancelText: {
      type: String,
      default() {
        const { t } = useI18n()
        return t('BUTTONS.CANCEL')
      }
    },
    loading: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<script setup>
import { computed } from 'vue'
import BaseDialog from './BaseDialog.vue'
import { styleUtils } from '@/utils'

defineEmits(['update:modelValue', 'confirm', 'cancel'])

const props = defineProps()

const dialogClass = computed(() => ({
  [`bg-${props.type}`]: true
}))

const dialogStyle = computed(() => {
  // if (props.height) {
  //   return { height: styleUtils.convertToVw(props.height) }
  // }
  return {}
})
</script>

<style lang="scss" scoped>
.info-dialog-content-container {
  display: flex;
  flex-direction: column;
  width: 295px;
  padding: 20px 15px;

  // background-size: cover;
  // border-radius: 30px;

  // background: linear-gradient(180deg, #ffc2a0 0%, #fff 32%);
  overflow: auto;
  border-radius: 16px;
  border: 1px solid rgb(255 255 255 / 10%);
  background: rgb(255 255 255 / 4%);
  backdrop-filter: blur(35.7px);

  &::before {
    position: absolute;
    top: -94px;
    left: -93px;
    z-index: -1;
    width: 187px;
    height: 187px;
    background: #6daaff;
    content: '';
    filter: blur(108.5px);
  }

  &.bg-short {
    // height: 150px;
    // background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
    // background-size: 100% 100%;

    max-height: 350px;
  }

  &.bg-long {
    // height: 538px;
    // background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
    // background-size: 100% 100%;

    max-height: 538px;
  }

  .dialog-title {
    // color: $text-black-2;
    color: #fff;
    font-family: Arial-BoldMT;
    font-size: 20px;
    margin-bottom: 13px;
    text-align: center;
    flex-shrink: 0;
  }

  .dialog-content {
    flex: 1;

    // color: $text-black-2;
    color: #fff;
    font-size: 14px;
    line-height: 1.5;
    text-align: left;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;

    // 美化滚动条 - 始终显示
    &::-webkit-scrollbar {
      display: block;
      width: 6px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: rgb(0 0 0 / 20%);
      border-radius: 3px;
    }

    &::-webkit-scrollbar-track {
      background-color: rgb(0 0 0 / 5%);
      border-radius: 3px;
    }
  }

  .action-buttons {
    display: flex;
    gap: 12px;
    margin-top: 20px;

    .cancel-btn,
    .confirm-btn {
      flex: 1;
      height: 40px;
      font-size: 16px;
      border-radius: 10px;
    }

    .cancel-btn {
      background: transparent;

      // color: $text-black-3;
      border: 0.5px solid $text-gray-2;
    }

    .confirm-btn {
      border: none;
    }
  }
}
</style>
