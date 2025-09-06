<template>
  <div>
    <van-tabbar
      v-model="active"
      fixed
      safe-area-inset-bottom
      active-color="$primary-color"
      class="app-tabbar"
    >
      <van-tabbar-item @click="openPageMenu">
        <template #icon="props">
          <img :src="getTabIcon('navigation', active === 0)" />
        </template>
        <span class="tab-text">{{ $t('TABBAR.NAVIGATION') }}</span>
      </van-tabbar-item>

      <van-tabbar-item @click="handleTabClick('/account')">
        <template #icon="props">
          <img :src="getTabIcon('account', active === 1)" />
        </template>
        <span class="tab-text">{{ $t('TABBAR.ACCOUNT') }}</span>
      </van-tabbar-item>

      <van-tabbar-item class="home-tab" @click="handleTabClick('/home/main')">
        <img src="@/assets/images/logo/logo-v-gradient.png" class="home-icon" />
        <span class="tab-text home-tab-text">{{ $t('TABBAR.HOME') }}</span>
      </van-tabbar-item>

      <!-- <van-tabbar-item @click="handleTabClick('/home/chat')">
        <template #icon="props">
          <img :src="getTabIcon('chat', active === 3)" />
        </template>
        <span class="tab-text">{{ $t('TABBAR.CHAT') }}</span>
      </van-tabbar-item> -->

      <van-tabbar-item @click="handleTabClick('/home/promotions')">
        <template #icon="props">
          <div class="icon-wrapper">
            <img :src="getTabIcon('promotions', active === 3)" />
            <!-- <div v-if="totalCount > 0" class="badge">{{ totalCount }}</div> -->
            <PromotionTag direction="down" :scale="1.2" />
          </div>
        </template>
        <span class="tab-text">{{ $t('TABBAR.PROMOTIONS') }}</span>
      </van-tabbar-item>

      <van-tabbar-item @click="handleTabClick('/chat')" class="chat-tab">
        <template #icon="props">
          <img :src="getTabIcon('chat', active === 4)" class="chat-icon" />
        </template>
        <span class="tab-text">{{ $t('TABBAR.CHAT') }}</span>
      </van-tabbar-item>
    </van-tabbar>

    <page-menu v-model="menuShow" :is-tabbar-menu="true" />
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHomeNewStore } from '@/stores/home-new'
import PageMenu from './PageMenu.vue'
// 导入新的图标
import navigationIcon from '@/assets/images/tabbar/navigation@2x.png'
import navigationActiveIcon from '@/assets/images/tabbar/navigation_active@2x.png'
import homeIcon from '@/assets/images/tabbar/home@2x.png'
import homeActiveIcon from '@/assets/images/tabbar/home_active@2x.png'
import accountIcon from '@/assets/images/tabbar/account@2x.png'
import accountActiveIcon from '@/assets/images/tabbar/account_active@2x.png'
import chatIcon from '@/assets/images/tabbar/chat@2x.png'
import chatActiveIcon from '@/assets/images/tabbar/chat_active@2x.png'
import faqIcon from '@/assets/images/tabbar/faq@2x.png'
import faqActiveIcon from '@/assets/images/tabbar/faq_active@2x.png'
import promotionsIcon from '@/assets/images/tabbar/promotions@2x.png'
import promotionsActiveIcon from '@/assets/images/tabbar/promotions_active@2x.png'
import PromotionTag from '@/components/common/PromotionTag.vue'
import { useAuthStore } from '@/stores/auth-dialog'
const { checkIsLogin } = useAuthStore()

const route = useRoute()
const router = useRouter()
const active = ref(0)
const homeStore = useHomeNewStore()
const menuShow = ref(false)

// 获取优惠券数量
const couponCount = computed(() => homeStore.homeData.couponCount || 0)
const totalCount = computed(() => homeStore.homeData.totalCount || 0)

// 监听路由变化，更新active值
watch(
  () => route.path,
  path => {
    // 如果菜单是打开的，不更新active值
    if (menuShow.value) return

    if (path.startsWith('/home/main')) active.value = 2
    else if (path.startsWith('/account')) active.value = 1
    else if (path.startsWith('/chat')) active.value = 4
    else if (path.startsWith('/home/promotions')) active.value = 3
    else active.value = 2
  },
  { immediate: true }
)

// 当菜单关闭时，根据当前路由重新设置激活项
watch(
  () => menuShow.value,
  (newVal, oldVal) => {
    if (!newVal) {
      // 当menuShow为false时（关闭时）
      // 菜单已关闭，重新根据路由设置高亮项
      const path = route.path
      if (path.startsWith('/home/main')) active.value = 2
      else if (path.startsWith('/account')) active.value = 1
      else if (path.startsWith('/chat')) active.value = 4
      else if (path.startsWith('/home/promotions')) active.value = 3
      else active.value = 2
    }
  }
)

// 处理标签点击
const handleTabClick = path => {
  // 如果菜单是打开的，关闭它
  if (menuShow.value) {
    menuShow.value = false
  }

  // 如果是点击活动按钮且有优惠券，自动跳转到优惠券标签页
  if (path === '/home/promotions' && couponCount.value > 0) {
    router.push({
      path,
      query: { showTab: 'coupons' }
    })
  } else if (path === '/account') {
    if (!checkIsLogin()) return
    router.push(path)
  } else {
    router.push(path)
  }
}

// 打开PageMenu组件
const openPageMenu = () => {
  // 在打开菜单时将active设为0 (NAVIGATION)
  active.value = 0
  menuShow.value = true
}

// 统一管理图标配置
const tabIcons = {
  navigation: {
    active: navigationActiveIcon,
    default: navigationIcon
  },
  home: {
    active: homeActiveIcon,
    default: homeIcon
  },
  account: {
    active: accountActiveIcon,
    default: accountIcon
  },
  chat: {
    active: chatActiveIcon,
    default: chatIcon
  },
  promotions: {
    active: promotionsActiveIcon,
    default: promotionsIcon
  },
  faq: {
    active: faqActiveIcon,
    default: faqIcon
  }
}

// 创建一个获取图标的方法
const getTabIcon = (type, isActive) => {
  // return isActive ? tabIcons[type].active : tabIcons[type].default
  return tabIcons[type].default
}
</script>

<style lang="scss" scoped>
.app-tabbar {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 2000;
  height: $tabbar-height;
  background: #000;
  border-top: none;

  :deep(.van-tabbar-item) {
    position: relative;
    height: $tabbar-height;
    padding-bottom: 0;
    background: transparent;
    color: #fff;
    font-size: 10px;
    transition: transform 0.15s ease;

    &:last-child {
      margin-top: -2px;
    }

    &:active {
      transform: scale(0.95);
      background-color: rgb(255 255 255 / 2%);
    }

    img {
      width: 18px;
      height: 18px;
      margin-bottom: 4px;
      transition: transform 0.2s ease;
    }

    .faq-icon {
      width: 18px;
      height: 23px;
      margin-top: -4px;
      margin-bottom: 2px;
    }

    .chat-icon {
      width: 20px;
      height: 20px;
      margin-top: 4px;
      margin-bottom: 2px;
    }

    .logo-icon {
      width: 24px;
      height: 24px;
      margin-bottom: 2px;
    }

    .icon-wrapper {
      position: relative;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      overflow: visible; /* 确保PromotionTag可见 */

      .badge {
        position: absolute;
        top: -2px;
        right: -20px;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 24px;
        height: 12px;
        padding: 0 4px;
        background: $primary-color;
        color: #fff;
        font-size: 10px;
        font-weight: 500;
        text-align: center;
        border-radius: 8px;
        line-height: 24px;
      }

      .promotion-tag-wrapper {
        margin: -5px 0 0 -25px;
        transform: scale(0.7);
      }
    }
  }

  :deep(.van-tabbar-item--active) {
    background: transparent;
    color: $primary-color;
  }

  .tab-text {
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: $font-family-sf-ui-display;
    font-size: 12px;
    font-weight: 500;
    text-align: center;
    transition: transform 0.15s ease;
  }

  .home-tab {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex: none;
    width: 60px;
    height: 60px;
    margin-top: -15px;
    background: #000;
    border-radius: 50%;
    overflow: visible;
    transition: transform 0.15s ease;

    // 为home-tab覆盖全局的active样式
    &.van-tabbar-item:active,
    &:active {
      transform: scale(0.95);
      background-color: #000 !important; // 强制保持黑色背景

      .home-icon {
        transform: translate(-50%, -50%) scale(1.05);
      }
    }

    .home-icon {
      position: absolute;
      top: 40%;
      left: 50%;
      width: 35px;
      height: 35px;
      transform: translate(-50%, -50%);
      transition: transform 0.15s ease;
    }

    .home-tab-text {
      position: absolute;
      bottom: -1px;
      left: 53%;
      min-width: 80px;
      transform: translateX(-50%);
      font-family: $font-family-sf-ui-display;
      font-size: 12px;
      font-weight: 500;
      text-align: center;
    }
  }
}

:deep(.chat-tab) {
  .van-badge__wrapper {
    position: relative;
    padding: 0 5px;

    &::after {
      position: absolute;
      top: 2px;
      right: 0;
      width: 6px;
      height: 6px;
      content: '';
      border-radius: 50%;
      background-color: $success-color;
      box-shadow: 0 0 0 2px rgba($success-color, 0.2);
    }
  }
}
</style>
