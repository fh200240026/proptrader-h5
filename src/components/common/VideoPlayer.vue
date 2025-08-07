<template>
  <teleport to="body">
    <div class="ignore-video-player-modal" v-if="visible">
      <div class="modal-content">
        <img
          class="close-btn"
          src="@/assets/images/icon_close@2x.png"
          alt="close"
          @click="closeModal"
        />
        <video
          ref="videoRef"
          class="video-element"
          :src="videoUrl"
          controls
          autoplay
          playsinline
          webkit-playsinline
        ></video>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  videoUrl: {
    type: String,
    default: ''
  }
  // closeIconUrl: {
  //   type: String,
  //   default: ''
  // }
})

const emit = defineEmits(['update:visible', 'close'])

const videoRef = ref(null)

// 关闭模态框
const closeModal = () => {
  if (videoRef.value) {
    videoRef.value.pause()
    videoRef.value.currentTime = 0
  }
  emit('update:visible', false)
  emit('close')
}

// 监听可见性变化
watch(
  () => props.visible,
  newVal => {
    if (newVal && videoRef.value) {
      // 当模态框显示时，尝试播放视频
      setTimeout(() => {
        videoRef.value.play().catch(e => console.error('Video auto-play failed:', e))
      }, 100)
    } else if (!newVal && videoRef.value) {
      // 当模态框隐藏时，暂停视频
      videoRef.value.pause()
      videoRef.value.currentTime = 0
    }
  }
)

// 确保在组件卸载时暂停视频
onUnmounted(() => {
  if (videoRef.value) {
    videoRef.value.pause()
    videoRef.value.src = ''
  }
})
</script>

<style lang="scss" scoped>
.ignore-video-player-modal {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 99999;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  background-color: rgb(0 0 0 / 80%);

  .modal-content {
    position: relative;
    display: flex;
    flex-direction: column;
    max-width: 80%;
    max-height: 60vh;
    background-color: #000;
    border-radius: 8px;
    overflow: visible;

    .close-btn {
      position: absolute;
      top: -50px;
      right: 0;
      z-index: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 28px;
      height: 28px;

      // background-color: rgb(0 0 0 / 50%);
      border-radius: 50%;
      cursor: pointer;

      img {
        width: 12px;
        height: 12px;
      }

      span {
        color: #fff;
        font-size: 20px;
        font-weight: bold;
        line-height: 1;
      }
    }

    .video-element {
      display: block;
      width: 100%;
      max-height: 60vh;
      object-fit: contain;
    }
  }
}
</style>
