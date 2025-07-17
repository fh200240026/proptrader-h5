<template>
  <div v-show="!isShow" class="tool" @click="handleOpen">
    <img style="height: 100px" src="@/assets/images/chat/message.png" />
  </div>
  <div v-show="isShow" class="chat-popover-con" v-outside="handleOutside">
    <div class="chat-tool">
      <ChatItem :isShow="isShow" @close="isShow = false" />
    </div>
  </div>
</template>

<script setup>
import ChatItem from './index.vue'

const isShow = ref(false)

const handleOpen = () => {
  setTimeout(() => {
    isShow.value = true
  }, 100)
}

const handleOutside = () => {
  if (isShow.value) {
    console.log(2)
    isShow.value = false
  }
}
</script>

<style lang="scss" scoped>
.tool {
  border-radius: 50%;
  background-color: #f4f4f4;
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
  color: #fff;
  position: fixed;
  right: 20px;
  bottom: 20px;
  cursor: pointer;
  z-index: 10;
}

.chat-popover-con {
  width: 390px;
  max-height: 80vh;
  height: 590px;
  padding: 0;
  border-radius: 20px;
  position: fixed;
  right: 0;
  bottom: 0;
  background-color: #202224;
  z-index: 9999;
  .chat-tool {
    width: 100%;
    height: 100%;
  }
}
</style>
