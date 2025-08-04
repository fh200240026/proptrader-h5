<template>
  <el-dialog
    v-model="dialogVisible"
    :title="''"
    :show-close="!showUnderstoodButton"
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
    <div v-if="showUnderstoodButton" class="button-container">
      <el-button type="primary" class="understood-btn" @click="handleUnderstoodClick">
        {{ understoodText }}
      </el-button>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  visible: {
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

const emit = defineEmits(['update:visible', 'understood'])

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

const handleUnderstoodClick = () => {
  emit('understood')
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

  .button-container {
    display: flex;
    justify-content: center;
    padding: 15px 20px;
    background-color: #000;
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;

    .understood-btn {
      min-width: 120px;
      height: 40px;
      background: $primary-color-pc;
      color: #fff;
      font-size: 14px;
      font-weight: bold;
      border: none;
      border-radius: 8px;

      &:hover {
        opacity: 0.9;
      }
    }
  }
}
</style>
