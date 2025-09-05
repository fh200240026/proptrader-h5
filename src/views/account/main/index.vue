<template>
  <div class="account-container">
    <!-- 吸顶固定的SecondaryBanner -->
    <div class="sticky-banner">
      <secondary-banner />
    </div>

    <div class="account" ref="keepScrollWrapper">
      <!-- <page-header-bar /> -->
      <!-- 账户列表组件 -->
      <!-- <account-list /> -->
      <account-list-v2 />

      <!-- 账户介绍组件 -->
      <account-intro />
    </div>
  </div>
  <tab-bar />
</template>

<script setup name="AccountMain">
import PageHeaderBar from '@/components/common/PageHeaderBar.vue'
import TabBar from '@/components/common/TabBar.vue'
import AccountList from './components/AccountList.vue'
import AccountIntro from './components/AccountIntro.vue'
import AccountListV2 from './components/AccountListV2.vue'
import SecondaryBanner from '@/components/common/HomeBanner/SecondaryBanner.vue'
import { useKeepScroll } from '@/composables/useKeepScroll'

const { keepScrollWrapper } = useKeepScroll()
</script>

<style lang="scss" scoped>
.account-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: $primary-color-background;
}

.sticky-banner {
  position: sticky;
  top: 0;
  z-index: 100;
  background: $primary-color-background;
}

.account {
  flex: 1;
  background: $primary-color-background;
  overflow: hidden auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
  padding-bottom: calc(env(safe-area-inset-bottom) + 55px);
}
</style>
