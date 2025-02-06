<template>
  <div v-show="show" class="message-bar">
    <div class="img-container">
      <img class="img img1" src="@/assets/images/icon_money1.png" alt="" />
      <img class="img" src="@/assets/images/icon_money.png" alt="" />
    </div>
    <span v-if="currentTextList.length > 0">
      {{ currentTextList[0] }}
      <template v-if="currentTextList.length > 1">
        <span class="yellow-text">successfully</span>
        {{ currentTextList[currentTextList.length - 1] }}
      </template>
    </span>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { getSystemMsgApi } from '@/server/api/home'
const show = ref(false)
const messageList = ref([])
const current = ref(0)
let showTime = null
let hideTime = null

const currentTextList = computed(() => {
  if (!messageList.value?.[current.value]) return []

  return messageList.value[current.value].split('successfully')
})
const init = async () => {
  try {
    getSystemMsgApi().then(res => {
      messageList.value = res.data
      current.value = 0
      show.value = true
      clearTimeout(hideTime)
      hideTime = setTimeout(() => {
        show.value = false
        next()
      }, 3000)
    })
  } catch (e) {
    show.value = false
  }
}
init()

const next = () => {
  show.value = false
  if (current.value >= messageList.value.length - 1) {
    init()
    return
  }
  showTime = setTimeout(() => {
    current.value += 1
    show.value = true
    clearTimeout(hideTime)
    hideTime = setTimeout(() => {
      show.value = false
      next()
    }, 3000)
  }, 2000)
}

onBeforeUnmount(() => {
  clearTimeout(showTime)
  clearTimeout(hideTime)
})
</script>

<style lang="scss" scoped>
.message-bar {
  width: 184px;
  opacity: 1;
  background: linear-gradient(180deg, #ffffff 0%, #ffe6d7 100%);
  box-sizing: border-box;
  border: 1px solid #ffb882;
  position: fixed;
  right: 0;
  top: 97px;
  z-index: 99;
  border-top-left-radius: 44px;
  border-bottom-left-radius: 44px;
  display: flex;
  align-items: center;
  color: $text-black-2;
  line-height: 14px;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 0;
  padding: 4px 0;
  animation: fade-in-right 0.3s ease-in-out;
  // 动画效果，出现的时候从右侧滑入，消失的时候从左侧滑出
  @keyframes fade-in-right {
    0% {
      transform: translateX(100%);
    }
    100% {
      transform: translateX(0);
    }
  }
  .img-container {
    position: relative;
    margin-right: 10px;
    margin-left: 14px;
    width: 21px;
    min-width: 21px;
    height: 36px;
    .img {
      width: 21px;
      height: 22px;
      position: absolute;
      left: 0;
      bottom: 0;
    }
    .img1 {
      width: 19px;
      height: 19px;
      position: absolute;
      left: 1px;
      top: 1px;
      z-index: 1;
    }
  }
  .yellow-text {
    color: $primary-color;
  }
}
</style>
