<template>
  <van-notice-bar class="notice-bar" :text="text">
    <template #left-icon>
      <img class="notice-icon" src="@/assets/images/icon_tongzhi@2x.png" alt="notice" />
    </template>
  </van-notice-bar>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    required: true
  }
})
</script>

<style lang="scss" scoped>
.notice-bar {
  padding: 14px 36px;
  height: 44px;
  background: #0d4855;
  color: #fff;
  border-radius: 22px;
  margin: 0 25px;

  :deep(.van-notice-bar) {
    .van-notice-bar__content {
      font-size: 14px;
    }
  }

  .notice-icon {
    width: 16px;
    height: 16px;
    margin-right: 6px;
    vertical-align: -3px;
  }
}
</style>
