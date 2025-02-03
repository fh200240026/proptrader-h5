<template>
  <div v-show="show" class="message-bar">
    <img class="img" src="@/assets/images/icon_money.png" alt="" />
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
  width: 186px;
  opacity: 1;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
  position: fixed;
  left: 0;
  top: 173px;
  z-index: 99;
  border-top-right-radius: 44px;
  border-bottom-right-radius: 44px;
  display: flex;
  align-items: center;
  color: $text-white-0;
  line-height: 14px;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 0;
  padding: 7px 0;
  .img {
    width: 21px;
    height: 22px;
    margin-right: 6px;
    margin-left: 8px;
  }
  .yellow-text {
    color: $text-yellow-1;
  }
}
</style>
