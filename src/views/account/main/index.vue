<template>
  <div class="account" ref="keepScrollWrapper">
    <!-- <page-header-bar /> -->
    <!-- 账户列表组件 -->
    <!-- <account-list /> -->
    <account-list-v2 />

    <!-- 账户介绍组件 -->
    <account-intro />
  </div>
  <tab-bar />
</template>

<script setup name="AccountMain">
import PageHeaderBar from '@/components/common/PageHeaderBar.vue'
import TabBar from '@/components/common/TabBar.vue'
import AccountList from './components/AccountList.vue'
import AccountIntro from './components/AccountIntro.vue'
import AccountListV2 from './components/AccountListV2.vue'
import { useKeepScroll } from '@/composables/useKeepScroll'

const { keepScrollWrapper } = useKeepScroll()
</script>

<style lang="scss" scoped>
.account {
  height: 100%;
  background: $bg-dark-1;
  overflow: hidden auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
  padding-bottom: calc(env(safe-area-inset-bottom) + 55px);
}
</style>
