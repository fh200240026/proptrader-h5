<template>
  <el-popover
    popper-class="chat-popover-con"
    trigger="click"
    @show="isShow = true"
    @hide="isShow = false"
  >
    <div class="chat-tool">
      <ChatItem :isShow="isShow" />
    </div>
    <template #reference>
      <div class="tool">
        <img style="width: 24px" src="@/assets/images/whatsapp.png" />
      </div>
    </template>
  </el-popover>
</template>

<script setup>
import ChatItem from './index.vue'

const isShow = ref(false)
</script>

<style lang="scss" scoped>
.tool {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: #f4f4f4;
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
  color: #fff;
  position: fixed;
  right: 20px;
  bottom: 20px;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}
.chat-tool {
  width: 100%;
  height: 100%;
}
</style>

<style lang="scss">
.chat-popover-con {
  width: 390px !important;
  max-height: 80vh;
  height: 590px;
  padding: 0 !important;
  border-radius: 20px !important;
  border: none !important;
  .el-popper__arrow {
    &::before {
      background-color: #202224 !important;
      border-color: #202224 !important;
    }
  }
}
</style>
