<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <div class="swipe-info-dialog">
        <div class="dialog-content" :class="dialogStyle.className">
          <div class="title">{{ contents[currentIndex]?.title }}</div>
          <van-swipe
            class="swipe-content"
            :show-indicators="false"
            :touchable="true"
            :stop-propagation="true"
            @change="handleSwipeChange"
          >
            <van-swipe-item v-for="(item, index) in contents" :key="index">
              <div class="message">{{ item.message }}</div>
            </van-swipe-item>
          </van-swipe>
          <div class="swipe-indicators">
            <div
              v-for="(_, index) in contents"
              :key="index"
              class="indicator"
              :class="{ active: currentIndex === index }"
            ></div>
          </div>
        </div>
      </div>
    </base-dialog>
  </teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import BaseDialog from './BaseDialog.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  contents: {
    type: Array,
    required: true,
    default: () => []
  }
})

defineEmits(['update:modelValue'])

const currentIndex = ref(0)

// 监听 contents 变化，重置 currentIndex
watch(
  () => props.contents,
  () => {
    currentIndex.value = 0
  }
)

const handleSwipeChange = index => {
  // 确保 index 在有效范围内
  if (index >= 0 && index < props.contents.length) {
    currentIndex.value = index
  }
}

// 定义不同类型的弹窗样式配置
const DIALOG_STYLE_MAP = {
  [t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.TODAY_PERMITTED_LOSS')]: {
    className: 'bg-default'
  },
  [t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.MAX_PERMITTED_LOSS')]: {
    className: 'bg-default'
  },
  [t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.TODAY_PROFIT')]: {
    className: 'bg-default'
  },
  default: {
    className: 'bg-default'
  }
}

const dialogStyle = computed(() => {
  // 确保 contents 存在且有内容
  if (!props.contents?.length) {
    return DIALOG_STYLE_MAP.default
  }

  // 确保 currentIndex 在有效范围内
  const safeIndex = Math.min(currentIndex.value, props.contents.length - 1)
  const currentTitle = props.contents[safeIndex]?.title

  return DIALOG_STYLE_MAP[currentTitle] || DIALOG_STYLE_MAP.default
})
</script>

<style lang="scss" scoped>
.swipe-info-dialog {
  .dialog-content {
    display: flex;
    flex-direction: column;
    width: 295px;
    height: 100%;
    padding: 20px 15px;
    border-radius: 8px;

    &.bg-short {
      height: 200px;

      // background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
      // background-size: 100% 100%;
      background: linear-gradient(180deg, #ffc2a0 0%, #fff 32%);
    }

    &.bg-default {
      height: 238px;

      // background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
      // background-size: 100% 100%;
      background: linear-gradient(180deg, #ffc2a0 0%, #fff 32%);
    }

    .title {
      color: $text-black-0;
      font-family: Arial-BoldMT;
      font-size: 20px;
      margin-bottom: 13px;
      text-align: center;
      flex-shrink: 0;
      will-change: transform;
    }
  }

  .swipe-content {
    flex: 1;

    // 动态计算高度：容器高度 - 标题高度(含margin) - 指示器高度(含margin) - padding
    height: calc(100% - 33px - 48px - 40px);

    :deep(.van-swipe__track) {
      height: 100%;
    }

    .van-swipe-item {
      height: 100%;
      overflow: hidden;
    }
  }

  .message {
    height: 100%;
    padding: 0 15px;
    color: $text-black-2;
    font-size: 14px;
    text-align: left;
    line-height: 1.5;
    overflow-y: auto; // 允许内容过长时滚动
  }

  .swipe-indicators {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    justify-content: center;
    gap: 8px;
    height: 28px; // 明确指定高度
    flex-shrink: 0;

    .indicator {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: rgb(0 0 0 / 20%);
      transition: all 0.3s;

      &.active {
        width: 16px;
        border-radius: 4px;
        background: $primary-color;
      }
    }
  }
}
</style>
