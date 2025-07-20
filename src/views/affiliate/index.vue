<template>
  <div class="affiliate-page">
    <nav-bar :title="t('AFFILIATE.TITLE')" bg-color="transparent" />

    <!-- 根据用户验证状态显示不同的组件 -->
    <div class="affiliate-content">
      <template v-if="isUserApplied">
        <affiliate-applied />
      </template>
      <template v-else>
        <affiliate-un-applied />
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import NavBar from '@/components/common/NavBar.vue'
import AffiliateUnApplied from './components/AffiliateUnApplied.vue'
import AffiliateApplied from './components/AffiliateApplied.vue'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'

const { t } = useI18n()
const userStore = useCurrentUserInfoStore()

// 计算用户是否已申请成为IB
const isUserApplied = computed(() => {
  return userStore.userInfo?.type === 1 || userStore.userInfo?.type === 3
})
</script>

<style lang="scss" scoped>
.affiliate-page {
  position: relative;
  width: 100%;
  height: 100%;

  // background: linear-gradient(91deg, #0b2334 0%, #242893 97%);
  background: $bg-dark-1;

  &:deep(.van-overlay) {
    position: fixed !important;
    top: 0;
    left: 0;
    z-index: 10000;

    // background-color: #fff;
  }

  .affiliate-content {
    position: absolute;
    top: var(--van-nav-bar-height);
    width: 100%;
    height: calc(100% - var(--van-nav-bar-height));

    // background: linear-gradient(91deg, #0b2334 0%, #242893 97%);
    background: $bg-dark-1;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    padding-bottom: calc(env(safe-area-inset-bottom));
  }
}
</style>
