<template>
  <van-tabbar v-model="active" fixed route safe-area-inset-bottom active-color="#ff6b35">
    <van-tabbar-item replace to="/home">
      <template #icon="props">
        <img :src="getTabIcon('home', props.active)" />
      </template>
      <span>Home</span>
    </van-tabbar-item>

    <van-tabbar-item replace to="/account">
      <template #icon="props">
        <img :src="getTabIcon('account', props.active)" />
      </template>
      <span>Account</span>
    </van-tabbar-item>

    <van-tabbar-item replace to="/faq">
      <template #icon="props">
        <img :src="getTabIcon('faq', props.active)" />
      </template>
      <span>FAQ</span>
    </van-tabbar-item>

    <van-tabbar-item replace to="/me">
      <template #icon="props">
        <img :src="getTabIcon('me', props.active)" />
      </template>
      <span>Me</span>
    </van-tabbar-item>
  </van-tabbar>
</template>

<script setup>
import { ref, computed } from 'vue'

const active = ref(0)

// 统一管理图标配置
const tabIcons = {
  home: {
    active: new URL('@/assets/images/nav_icon_home_pre@2x.png', import.meta.url).href,
    default: new URL('@/assets/images/nav_icon_home@2x.png', import.meta.url).href
  },
  account: {
    active: new URL('@/assets/images/nav_icon_Account_pre@2x.png', import.meta.url).href,
    default: new URL('@/assets/images/nav_icon_Account@2x.png', import.meta.url).href
  },
  faq: {
    active: new URL('@/assets/images/nav_icon_FAQ_pre@2x.png', import.meta.url).href,
    default: new URL('@/assets/images/nav_icon_FAQ@2x.png', import.meta.url).href
  },
  me: {
    active: new URL('@/assets/images/nav_icon_Me_pre@2x.png', import.meta.url).href,
    default: new URL('@/assets/images/nav_icon_Me@2x.png', import.meta.url).href
  }
}

// 创建一个获取图标的方法
const getTabIcon = (type, isActive) => {
  return isActive ? tabIcons[type].active : tabIcons[type].default
}
</script>

<style lang="scss" scoped>
.van-tabbar {
  position: fixed;
  z-index: 100;

  :deep(.van-tabbar) {
    background-color: #0c0c0c;
    backdrop-filter: none;
    border-top: none;
    margin: 0;
    padding: 0;

    // 覆盖 hairline 样式
    &.van-hairline--top-bottom::after {
      border: none;
    }
  }

  :deep(.van-tabbar-item) {
    img {
      width: 24px;
      height: 24px;
    }
  }

  :deep(.van-tabbar-item--active) {
    background: transparent;
  }
}
</style>
