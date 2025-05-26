<template>
  <el-header class="header">
    <div class="header-inner">
      <!-- LOGO -->
      <div class="logo-container" @click="navigateTo(ROUTES.HOME)">
        <img src="@/assets/images/logo/header-logo@2x.png" alt="Logo" class="logo" />
      </div>
      <!-- 主导航 -->
      <div class="nav-menu">
        <span
          v-for="item in navItems"
          :key="item.name"
          class="nav-item"
          :class="{ active: isActive(item.name) }"
          @click="navigateTo(item.name)"
        >
          {{ item.title }}
        </span>
      </div>
      <!-- 右侧按钮 -->
      <div class="header-actions">
        <el-button class="header-btn signup-btn" plain @click="navigateTo(ROUTES.REGISTER)"
          >Sign up</el-button
        >
        <el-button class="header-btn login-btn" type="primary" @click="navigateTo(ROUTES.LOGIN)"
          >Log in</el-button
        >
      </div>
    </div>
  </el-header>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { ref } from 'vue'
import { ROUTES } from '@/constants/routes'

defineOptions({ name: 'Header' })

const router = useRouter()
const route = useRoute()

// 导航菜单数据
const navItems = ref([
  { title: 'Home', name: ROUTES.HOME },
  { title: 'FAQ', name: ROUTES.FAQ },
  { title: 'Trading', name: ROUTES.ACCOUNT }, // 假设Trading对应账户页面
  { title: 'About us', name: ROUTES.CONTACT_US }, // 假设About us对应联系我们页面
  { title: 'Affiliate', name: ROUTES.AFFILIATE }
])

// 导航函数
const navigateTo = name => {
  router.push({ name })
}

// 判断当前路由是否激活
const isActive = name => {
  return route.name === name
}
</script>

<style lang="scss" scoped>
.header {
  position: absolute;
  top: 0;
  z-index: 10;
  width: 100%;
  height: 100px;
  padding: 0;
  background: rgb(255 255 255 / 5%);
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  // filter: blur(10px);

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    content: '';
    filter: blur(10px);
  }

  .header-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
    min-width: 1080px;
    max-width: 1460px;
    margin: 0 auto;
  }

  .logo-container {
    display: flex;
    align-items: center;
    height: 100%;
    cursor: pointer;

    .logo {
      height: 100%;
      padding: 20px 0;
      object-fit: contain;
    }
  }

  .nav-menu {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    gap: 8%;

    .nav-item {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 60px;
      padding: 0 15px;
      color: #fff;
      font-size: 20px;
      font-weight: 500;
      text-decoration: none;
      transition: all 0.2s;
      line-height: 18px;
      cursor: pointer !important;
      user-select: none;

      &:hover,
      &.active {
        color: #e25728;
        transform: scale(1.05);

        // &::after {
        //   content: '';
        //   position: absolute;
        //   bottom: 0;
        //   left: 0;
        //   width: 100%;
        //   height: 2px;
        //   background-color: #fff;
        // }
      }
    }
  }

  .header-actions {
    display: flex;
    gap: 10px;

    .header-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 118px;
      height: 44px;
      padding: 0 16px;
      border-radius: 10px;
      cursor: pointer;
    }

    .signup-btn {
      height: 34px;
      padding: 0 16px;
      background: transparent;
      color: #fff;
      font-size: 13px;
      font-weight: 500;
      border: 1px solid #fff;
      border-radius: 10px;

      &:hover,
      &:active {
        transform: scale(0.98);
        opacity: 0.8;
      }
    }

    .login-btn {
      height: 34px;
      padding: 0 16px;
      background: #e25728;
      color: #fff;
      font-size: 13px;
      font-weight: 500;
      border: none;
      border-radius: 10px;

      &:hover,
      &:active {
        transform: scale(0.98);
        opacity: 0.8;
      }
    }
  }
}
</style>
