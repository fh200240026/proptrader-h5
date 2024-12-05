<template>
  <div>
    <van-tabbar
      v-model="active"
      fixed
      safe-area-inset-bottom
      active-color="$primary-color"
      class="app-tabbar"
    >
      <van-tabbar-item @click="handleTabClick('/home/main')">
        <template #icon="props">
          <img :src="getTabIcon('home', active === 0)" />
        </template>
        <span>Home</span>
      </van-tabbar-item>

      <van-tabbar-item @click="handleTabClick('/account')">
        <template #icon="props">
          <img :src="getTabIcon('account', active === 1)" />
        </template>
        <span>Account</span>
      </van-tabbar-item>

      <van-tabbar-item @click="handleTabClick('/faq')">
        <template #icon="props">
          <img :src="getTabIcon('faq', active === 2)" />
        </template>
        <span>FAQ</span>
      </van-tabbar-item>

      <van-tabbar-item @click="handleTabClick('/me/main')">
        <template #icon="props">
          <img :src="getTabIcon('me', active === 3)" />
        </template>
        <span>Me</span>
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import homeIcon from '@/assets/images/nav_icon_home@2x.png'
import homeActiveIcon from '@/assets/images/nav_icon_home_pre@2x.png'
import accountIcon from '@/assets/images/nav_icon_Account@2x.png'
import accountActiveIcon from '@/assets/images/nav_icon_Account_pre@2x.png'
import faqIcon from '@/assets/images/nav_icon_FAQ@2x.png'
import faqActiveIcon from '@/assets/images/nav_icon_FAQ_pre@2x.png'
import meIcon from '@/assets/images/nav_icon_Me@2x.png'
import meActiveIcon from '@/assets/images/nav_icon_Me_pre@2x.png'

const route = useRoute()
const router = useRouter()
const active = ref(0)

// 监听路由变化，更新active值
watch(
  () => route.path,
  path => {
    if (path.startsWith('/home')) active.value = 0
    else if (path.startsWith('/account')) active.value = 1
    else if (path.startsWith('/faq')) active.value = 2
    else if (path.startsWith('/me')) active.value = 3
    else active.value = 0
  },
  { immediate: true }
)

// 处理标签点击
const handleTabClick = path => {
  router.push(path)
}

// 统一管理图标配置
const tabIcons = {
  home: {
    active: homeActiveIcon,
    default: homeIcon
  },
  account: {
    active: accountActiveIcon,
    default: accountIcon
  },
  faq: {
    active: faqActiveIcon,
    default: faqIcon
  },
  me: {
    active: meActiveIcon,
    default: meIcon
  }
}

// 创建一个获取图标的方法
const getTabIcon = (type, isActive) => {
  return isActive ? tabIcons[type].active : tabIcons[type].default
}
</script>

<style lang="scss" scoped>
.app-tabbar {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 100;
  height: $tabbar-height;
}

:deep(.van-tabbar-item) {
  height: $tabbar-height;
  background: $bg-dark-5;
  color: #eee;
  font-size: 9px;
  padding-bottom: 0;

  img {
    width: 24px;
    height: 24px;
    margin-bottom: 4px;
  }
}

:deep(.van-tabbar-item--active) {
  background: $bg-dark-5;
  color: $primary-color;
}
</style>
