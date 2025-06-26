<template>
  <div v-if="messages.length" class="notice-bar">
    <van-notice-bar background="#0d4855" :scrollable="false">
      <template #left-icon>
        <img class="notice-icon" src="@images/icon_tongzhi@2x.png" alt="notice" />
      </template>
      <van-swipe
        vertical
        class="notice-swipe"
        :autoplay="3000"
        :touchable="false"
        :show-indicators="false"
      >
        <van-swipe-item v-for="(message, index) in messages" :key="index" class="notice-swipe-item">
          {{ message }}
        </van-swipe-item>
      </van-swipe>
    </van-notice-bar>
  </div>
</template>

<script setup>
defineProps({
  messages: {
    type: Array,
    default: () => []
  }
})
</script>

<style lang="scss" scoped>
.notice-bar {
  margin: 0 25px;

  :deep(.van-notice-bar) {
    align-items: center;
    height: 44px;
    padding: 0 16px;
    background: #0d4855 !important;
    font-family: $font-family-bold;
    border-radius: 20px;

    .van-notice-bar__content {
      width: 100%;
      font-size: 14px;
      line-height: 16px;
    }

    .notice-icon {
      width: 18px;
      height: 22px;
      margin-right: 8px;
    }
  }

  .notice-swipe {
    height: 40px;
    line-height: 40px;
  }

  :deep(.notice-swipe-item) {
    width: 100%;
    color: $text-white-0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
