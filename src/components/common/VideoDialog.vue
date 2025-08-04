<template>
  <teleport to="body">
    <base-dialog
      :model-value="modelValue"
      :show-close="!showUnderstoodButton"
      @update:model-value="$emit('update:modelValue', $event)"
    >
      <div class="video-dialog">
        <video class="video-player" :src="videoUrl" controls autoplay playsinline></video>
        <div v-if="showUnderstoodButton" class="button-container">
          <van-button class="understood-btn" @click="handleUnderstoodClick">
            {{ understoodText }}
          </van-button>
        </div>
      </div>
    </base-dialog>
  </teleport>
</template>

<script setup>
import BaseDialog from './BaseDialog.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  videoUrl: {
    type: String,
    required: true
  },
  showUnderstoodButton: {
    type: Boolean,
    default: false
  },
  understoodText: {
    type: String,
    default: 'I understand'
  }
})

const emit = defineEmits(['update:modelValue', 'understood'])

const handleUnderstoodClick = () => {
  emit('understood')
  emit('update:modelValue', false)
}
</script>

<style lang="scss" scoped>
.video-dialog {
  padding: 10px;
  background-color: #000;
  border-radius: 8px;

  .video-player {
    display: block;
    width: 100%;
    max-height: 65vh;
    border-radius: 8px;
  }

  .button-container {
    display: flex;
    justify-content: center;
    margin-top: 30px;
    padding: 0 10px;

    .understood-btn {
      width: 100%;
      height: 40px;
      background: $primary-color;
      color: #fff;
      font-size: 14px;
      font-weight: bold;
      border: none;
      border-radius: 8px;
    }
  }
}
</style>
