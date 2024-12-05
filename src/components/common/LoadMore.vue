<template>
  <div
    v-if="hasMore"
    class="load-more"
    v-load-more="{
      loading,
      hasMore,
      onLoad,
      rootMargin,
      threshold
    }"
  >
    <van-loading v-if="loading" type="spinner" :size="size" />
    <span v-else class="load-more-text">{{ TEXTS.LOAD_MORE.SWIPE_MORE }}</span>
  </div>
  <span v-else-if="isShowNoMore" class="no-more">{{ TEXTS.LOAD_MORE.NO_MORE }}</span>
</template>

<script setup>
import { TEXTS } from '@/constants/texts'

defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  hasMore: {
    type: Boolean,
    default: false
  },
  isShowNoMore: {
    type: Boolean,
    default: true
  },
  onLoad: {
    type: Function,
    required: true
  },
  rootMargin: {
    type: String,
    default: '50px'
  },
  threshold: {
    type: Number,
    default: 0
  },
  size: {
    type: String,
    default: '22px'
  }
})
</script>

<style lang="scss" scoped>
.load-more {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 17px;
  padding: 20px 0;
  color: $text-gray-1;
  font-size: 13px;

  .load-more-text {
    color: $text-gray-1;
  }
}

.no-more {
  display: flex;
  justify-content: center;
  align-items: center;
  color: $text-gray-1;
  font-size: 13px;
}
</style>
