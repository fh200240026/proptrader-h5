<template>
  <div class="account" ref="keepScrollWrapper">
    <!-- 账户列表组件 -->
    <account-list />

    <!-- 账户介绍组件 -->
    <account-intro />

    <!-- 底部导航栏 -->
    <tab-bar />
  </div>
</template>

<script setup name="AccountMain">
import TabBar from '@/components/common/TabBar.vue'
import AccountList from './components/AccountList.vue'
import AccountIntro from './components/AccountIntro.vue'
import { useKeepScroll } from '@/composables/useKeepScroll'

const { keepScrollWrapper } = useKeepScroll()
</script>

<style lang="scss" scoped>
.account {
  height: 100%;
  padding-bottom: calc(env(safe-area-inset-bottom) + $tabbar-height);
  padding-bottom: calc(constant(safe-area-inset-bottom) + $tabbar-height);
  background: $bg-dark-1;
  overflow: hidden auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
}
</style>
