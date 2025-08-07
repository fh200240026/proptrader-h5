<template>
  <div class="notification">
    <div class="notification-content">
      <img src="@/assets/images/home/home-icon-notification@2x.png" class="notification-icon" />
      <div class="notification-text-container">
        <transition-group name="slide-fade" tag="div" class="messages-wrapper">
          <div
            v-for="(message, index) in messageList"
            :key="index"
            class="message-item"
            v-show="current === index"
          >
            <template v-if="message.split('successfully').length > 0">
              {{ message.split('successfully')[0] }}
              <span class="highlight">successfully</span>
              {{ message.split('successfully')[1] || '' }}
            </template>
          </div>
        </transition-group>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { getSystemMsgApi } from '@/server/api/home'

defineOptions({
  name: 'Notification'
})

const messageList = ref([])
const current = ref(0)
let timer = null

const init = async () => {
  try {
    const res = await getSystemMsgApi()
    messageList.value = res.data || []
    startRotation()
  } catch (e) {
    console.error('Failed to fetch notification message:', e)
  }
}

const startRotation = () => {
  if (messageList.value.length <= 1) return

  timer = setInterval(() => {
    current.value = (current.value + 1) % messageList.value.length
  }, 3000)
}

onMounted(() => {
  init()
})

onBeforeUnmount(() => {
  clearInterval(timer)
})
</script>

<style lang="scss" scoped>
.notification {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  width: 100%;
  height: 32px;
  padding: 8px 16px;
  background: rgba(#000305, 0.3);
  backdrop-filter: blur(10px);

  .notification-content {
    display: flex;
    align-items: center;
    height: 100%;
    gap: 8px;

    .notification-icon {
      width: 17px;
      height: 19px;
      flex-shrink: 0;
    }

    .notification-text-container {
      position: relative;
      overflow: hidden;
      width: 100%;
      height: 20px;

      .messages-wrapper {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;
        height: 100%;
      }

      .message-item {
        position: absolute;
        width: 100%;
        color: #fff;
        font-family: $font-family-sf-ui-display;
        font-size: 12px;
        font-weight: 400;
        line-height: 14px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;

        .highlight {
          margin: 0 4px;
          color: $primary-color;
          font-weight: 700;
        }
      }
    }
  }
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.5s ease;
}

.slide-fade-enter-from {
  transform: translateY(100%);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
</style>
