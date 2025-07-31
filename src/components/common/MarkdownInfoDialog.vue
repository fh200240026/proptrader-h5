<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <div class="markdown-info-dialog">
        <div class="dialog-content" :class="dialogStyle.backgroundClass">
          <div class="title">{{ title }}</div>
          <div class="markdown-content" v-html="renderedContent" @click="handleImageClick"></div>
          <div class="dialog-footer">
            <van-button class="footer-btn cancel-btn" @click="emit('update:modelValue', false)">
              {{ t('BUTTONS.CANCEL') }}
            </van-button>
            <van-button class="footer-btn confirm-btn" type="primary" @click="handleConfirm">
              {{ t('BUTTONS.OK') }}
            </van-button>
          </div>
        </div>
      </div>
    </base-dialog>
  </teleport>
</template>

<script setup>
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import { showImagePreview } from 'vant'
import BaseDialog from './BaseDialog.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const md = new MarkdownIt({
  html: true,
  breaks: true,
  linkify: true,
  typographer: true
})

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: ''
  },
  content: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

// 渲染 markdown 内容
const renderedContent = computed(() => {
  return md.render(props.content)
})

const dialogStyle = computed(() => ({
  backgroundClass: 'bg-default'
}))

// 处理图片点击
const handleImageClick = event => {
  const target = event.target
  if (target.tagName === 'IMG') {
    // 获取所有图片元素
    const allImages = document.querySelectorAll('.markdown-content img')
    // 转换为 URL 数组
    const imageUrls = Array.from(allImages).map(img => img.src)
    // 获取当前点击图片的索引
    const startPosition = Array.from(allImages).indexOf(target)

    showImagePreview({
      images: imageUrls,
      startPosition,
      closeable: true,
      closeIconPosition: 'top-right'
    })
  }
}

const handleConfirm = () => {
  emit('update:modelValue', false)
}
</script>

<style lang="scss" scoped>
.markdown-info-dialog {
  .dialog-content {
    display: flex;
    flex-direction: column;
    width: 295px;
    padding: 20px 15px;
    border-radius: 8px;

    &.bg-default {
      height: 538px;

      // background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
      // background-size: 100% 100%;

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
    }

    .title {
      // color: $text-black-2;
      color: #fff;
      font-family: Arial-BoldMT;
      font-size: 20px;
      margin-bottom: 13px;
      text-align: center;
      flex-shrink: 0;
    }

    .dialog-footer {
      display: flex;
      justify-content: center;
      gap: 9px;
      margin-top: 16px;
      flex-shrink: 0;

      .footer-btn {
        flex: 1;
        height: 44px;
        font-size: 16px;
        border-radius: 10px;

        &.cancel-btn {
          background: $bg-white-0;
          color: $text-black-2;
          border: 0.5px solid $text-gray-1;
        }

        &.confirm-btn {
          background: $primary-color;
          color: $text-white-0;
          border: none;
        }
      }
    }
  }

  .markdown-content {
    flex: 1;
    padding: 0 5px;

    // color: $text-black-2;
    color: #fff;
    font-size: 14px;
    text-align: left;
    overflow: hidden auto;
    line-height: 1.5;
    padding-bottom: 20px;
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

    :deep(h1) {
      margin: 12px 0 8px;

      // color: $text-black-2;
      color: #fff;
      font-size: 16px;
      font-weight: bold;
      line-height: 20px;
    }

    :deep(h2) {
      margin: 10px 0 8px;

      // color: $text-black-2;
      color: #fff;
      font-size: 15px;
      font-weight: bold;
      line-height: 18px;
    }

    :deep(h3) {
      margin: 8px 0 6px;

      // color: $text-black-2;
      color: #fff;
      font-size: 14.5px;
      font-weight: bold;
      line-height: 1.3;
    }

    :deep(h4),
    :deep(h5),
    :deep(h6) {
      margin: 8px 0 6px;

      // color: $text-black-2;
      color: #fff;
      font-size: 14px;
      font-weight: bold;
      line-height: 1.3;
    }

    :deep(p) {
      margin: 8px 0;
    }

    :deep(ul),
    :deep(ol) {
      margin: 8px 0;
      padding-left: 20px;
    }

    :deep(li) {
      margin: 4px 0;
    }

    :deep(a) {
      color: $primary-color;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }

    :deep(code) {
      padding: 2px 4px;
      background-color: rgb(0 0 0 / 5%);
      border-radius: 3px;
      font-family: monospace;
    }

    :deep(pre) {
      margin: 12px 0;
      padding: 12px;
      background-color: rgb(0 0 0 / 5%);
      border-radius: 6px;
      overflow-x: auto;

      code {
        padding: 0;
        background: none;
      }
    }

    :deep(blockquote) {
      margin: 12px 0;
      padding: 8px 16px;
      border-left: 4px solid $primary-color;
      background-color: rgb(0 0 0 / 5%);
    }

    :deep(table) {
      width: 100%;
      margin: 12px 0;
      border-collapse: collapse;

      th,
      td {
        padding: 8px;
        border: 1px solid rgb(0 0 0 / 10%);
      }

      th {
        background-color: rgb(0 0 0 / 5%);
      }
    }

    :deep(img) {
      display: block;
      width: 100%;
      height: auto;
      margin: 12px 0;
      border-radius: 6px;
      cursor: pointer;
    }

    :deep(p:has(img)) {
      margin: 16px 0;
      padding: 0;
    }
  }
}
</style>
