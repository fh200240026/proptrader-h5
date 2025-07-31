<template>
  <teleport to="body">
    <base-dialog
      :model-value="modelValue"
      :type="'type2'"
      @update:model-value="$emit('update:modelValue', $event)"
    >
      <div class="info-dialog-content-container" :class="dialogClass" :style="dialogStyle">
        <div class="dialog-title">{{ title }}</div>
        <div v-if="embedUrl" class="video-container">
          <iframe
            width="560"
            height="315"
            :src="embedUrl"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        </div>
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
      default: 0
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
    },
    videoUrl: {
      type: String,
      default: ''
    }
  }
}
</script>

<script setup>
import { computed } from 'vue'
import BaseDialog from './BaseDialog.vue'

defineEmits(['update:modelValue', 'confirm', 'cancel'])

const props = defineProps()

const embedUrl = computed(() => {
  if (!props.videoUrl) return ''
  try {
    const url = new URL(props.videoUrl)
    if (url.hostname === 'www.youtube.com' || url.hostname === 'youtube.com') {
      const videoId = url.searchParams.get('v')
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`
      }
    }
  } catch (e) {
    console.error('Invalid video URL passed to InfoDialogType2', e)
  }
  return ''
})

const dialogClass = computed(() => ({
  [`bg-${props.type}`]: true
}))

const dialogStyle = computed(() => {
  if (props.height) {
    // return { height: typeof props.height === 'number' ? `${props.height}px` : props.height }
  }
  return {}
})
</script>

<style lang="scss" scoped>
.info-dialog-content-container {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 295px;
  padding: 24px 16px;
  background-size: cover;
  border-radius: 8px;
  max-height: 65vh;
  overflow: hidden;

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
    // background: linear-gradient(126deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 37%),
    //   linear-gradient(
    //     215deg,
    //     rgb(255 243 23 / 23.5%) -1%,
    //     rgb(255 255 255 / 0%) 38%,
    //     rgb(255 255 255 / 0%) 38%
    //   ),
    //   linear-gradient(178deg, #ffd19f -14%, #fff 45%);

    // background: linear-gradient(180deg, #ffc2a0 0%, #fff 32%);

    background: linear-gradient(180deg, $primary-color 0%, #fff 32%);
  }

  &.bg-long {
    // height: 538px;

    // background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
    // background-size: 100% 100%;

    // background: linear-gradient(161deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 19%),
    //   linear-gradient(
    //     195deg,
    //     rgb(255 243 23 / 23.5%) -3%,
    //     rgb(255 255 255 / 0%) 15%,
    //     rgb(255 255 255 / 0%) 15%
    //   ),
    //   linear-gradient(179deg, #ffd19f -18%, #fff 19%);

    // background: linear-gradient(180deg, #ffc2a0 0%, #fff 32%);

    // background: linear-gradient(180deg, $primary-color 0%, #fff 32%);
    border-radius: 16px;
    border: 1px solid rgb(255 255 255 / 10%);
    background: rgb(255 255 255 / 4%);
    backdrop-filter: blur(35.7px);
  }

  .dialog-title {
    color: #fff;
    font-family: Poppins;
    font-size: 20px;
    font-weight: 600;
    text-align: center;
    margin-bottom: 13px;
    flex-shrink: 0;
    font-style: normal;
    line-height: normal;
  }

  .video-container {
    position: relative;
    overflow: hidden;
    width: 100%;
    padding-top: 56.25%; /* 16:9 Aspect Ratio */
    margin-bottom: 15px;
    border-radius: 8px;
    background-color: #000;

    iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: none;
    }
  }

  .dialog-content {
    flex: 1;
    color: $primary-light-blue;
    font-size: 14px;
    font-weight: 400;
    text-align: left;
    overflow-y: auto;
    font-style: normal;
    line-height: normal;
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
      color: $text-black-3;
      border: 0.5px solid $text-gray-1;
    }

    .confirm-btn {
      border: none;
    }
  }
}
</style>
