<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <div class="video-dialog">
        <video class="video-player" :src="videoUrl" controls autoplay playsinline></video>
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
  videoUrl: {
    type: String,
    required: true
  }
})

defineEmits(['update:modelValue'])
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
}
</style>
