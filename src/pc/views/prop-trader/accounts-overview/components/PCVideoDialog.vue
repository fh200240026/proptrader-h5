<template>
  <el-dialog
    v-model="dialogVisible"
    :title="''"
    :show-close="true"
    width="800px"
    class="pc-video-dialog-custom"
    @close="handleClose"
    append-to-body
  >
    <video
      v-if="dialogVisible"
      class="video-player"
      :src="videoUrl"
      controls
      autoplay
      playsinline
    ></video>
  </el-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true
  },
  videoUrl: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:visible'])

const dialogVisible = ref(props.visible)

watch(
  () => props.visible,
  newVal => {
    dialogVisible.value = newVal
  }
)

const handleClose = () => {
  emit('update:visible', false)
}
</script>

<style lang="scss" scoped>
.pc-video-dialog-custom {
  background-color: #000 !important;
  border-radius: 12px !important;

  .el-dialog__header {
    padding: 10px;
    background-color: #000;

    .el-dialog__headerbtn {
      top: 12px;
      right: 12px;

      .el-dialog__close {
        color: #fff;
        font-size: 20px;
      }
    }
  }

  .el-dialog__body {
    padding: 0;
  }

  .video-player {
    display: block;
    width: 100%;
    max-height: 65vh;
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
  }
}
</style>
