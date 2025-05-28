<template>
  <div class="header">
    <div class="header-inner">
      <!-- LOGO -->
      <div class="logo-container" @click="navigateTo(ROUTES.PC.HOME)">
        <img src="@/assets/images/logo/header-logo@2x.png" alt="Logo" class="logo" />
      </div>
      <!-- 主导航 -->
      <div class="nav-menu" @mouseleave="closeSubMenuWithDelay">
        <span
          v-for="item in navItems"
          :key="item.name"
          class="nav-item"
          :class="{ active: isActive(item.name) }"
          @click="navigateTo(item.name)"
          @mouseenter="openSubMenu(item)"
        >
          {{ item.title }}
        </span>
      </div>
      <!-- 右侧按钮 -->
      <div class="header-actions">
        <button class="header-btn signup-btn" plain @click="navigateTo(ROUTES.PC.REGISTER)">
          Sign up
        </button>
        <button class="header-btn login-btn" type="primary" @click="navigateTo(ROUTES.PC.LOGIN)">
          Log in
        </button>
      </div>
    </div>

    <!-- 子菜单 -->
    <!-- @mouseleave="closeSubMenuImmediately" -->
    <div
      v-if="activeSubMenu"
      ref="subMenuRef"
      class="sub-menu-container"
      @mouseenter="keepSubMenuOpen"
      @mouseleave="closeSubMenuImmediately"
    >
      <div class="sub-menu-overlay" @click="closeSubMenuImmediately"></div>
      <div class="sub-menu-content">
        <div class="sub-menu-inner">
          <!-- 左侧描述区域 -->
          <div class="sub-menu-description">
            <h5 class="sub-menu-title">{{ activeSubMenu.title?.toUpperCase() }}</h5>
            <div class="sub-menu-desc">{{ activeSubMenu.describe }}</div>
          </div>
          <!-- 右侧菜单列表 -->
          <div
            v-for="(section, index) in activeSubMenu.children"
            :key="index"
            class="sub-menu-section"
          >
            <h5 class="section-title">{{ section.name }}</h5>
            <ul class="section-list">
              <li
                v-for="child in section.children"
                :key="child.name"
                class="section-item"
                :class="{ disabled: child.disabled }"
                @click="handleSubMenuClick(child)"
              >
                <a
                  v-if="child.isExternal"
                  :href="child.path"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="section-link"
                >
                  {{ child.name }}
                </a>
                <span v-else class="section-link" :class="{ active: isPathActive(child.path) }">
                  {{ child.name }}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ROUTES } from '@/constants/routes'
import { MENU_CONFIG } from '@/constants/menu-pc'

defineOptions({ name: 'Header' })

const router = useRouter()
const route = useRoute()

// 子菜单相关
const activeSubMenu = ref(null)
const subMenuRef = ref(null)
let subMenuTimeline = null
let closeMenuTimer = null

// 导航菜单数据
const navItems = ref([
  { title: 'Home', name: ROUTES.PC.HOME },
  { title: 'FAQ', name: ROUTES.PC.FAQ },
  { title: 'Trading', name: ROUTES.PC.TRADING },
  { title: 'About us', name: ROUTES.PC.ABOUT_US },
  { title: 'Affiliate', name: ROUTES.PC.AFFILIATE }
])

// 导航函数
const navigateTo = name => {
  closeSubMenuImmediately()
  router.push({ name })
}

// 判断当前路由是否激活
const isActive = name => {
  return route.name === name
}

// 判断路径是否激活
const isPathActive = path => {
  return route.path.includes(path)
}

// 打开子菜单
const openSubMenu = item => {
  // 清除关闭定时器
  if (closeMenuTimer) {
    clearTimeout(closeMenuTimer)
    closeMenuTimer = null
  }

  const menuConfig = MENU_CONFIG[item.name]
  if (menuConfig) {
    activeSubMenu.value = menuConfig
    nextTick(() => {
      animateSubMenuIn()
    })
  } else {
    closeSubMenuWithDelay()
  }
}

// 保持子菜单打开状态
const keepSubMenuOpen = () => {
  if (closeMenuTimer) {
    clearTimeout(closeMenuTimer)
    closeMenuTimer = null
  }
}

// 延迟关闭子菜单
const closeSubMenuWithDelay = () => {
  if (closeMenuTimer) {
    clearTimeout(closeMenuTimer)
  }

  closeMenuTimer = setTimeout(() => {
    if (activeSubMenu.value) {
      animateSubMenuOut(() => {
        activeSubMenu.value = null
      })
    }
    closeMenuTimer = null
  }, 150) // 150ms延迟
}

// 立即关闭子菜单
const closeSubMenuImmediately = () => {
  if (closeMenuTimer) {
    clearTimeout(closeMenuTimer)
    closeMenuTimer = null
  }

  if (activeSubMenu.value) {
    animateSubMenuOut(() => {
      activeSubMenu.value = null
    })
  }
}

// 子菜单项点击处理
const handleSubMenuClick = child => {
  if (child.disabled) return

  closeSubMenuImmediately()

  if (child.isExternal) {
    window.open(child.path, '_blank')
  } else {
    router.push({ name: child.pathName })
  }
}

// 子菜单进入动画
const animateSubMenuIn = () => {
  if (!subMenuRef.value) return

  // 清除之前的动画
  if (subMenuTimeline) {
    subMenuTimeline.kill()
  }

  subMenuTimeline = gsap.timeline()

  // 设置初始状态
  gsap.set(subMenuRef.value, { opacity: 0 })
  gsap.set(subMenuRef.value.querySelector('.sub-menu-content'), { y: -20 })
  gsap.set(subMenuRef.value.querySelectorAll('.sub-menu-description, .sub-menu-section'), {
    opacity: 0,
    y: 20
  })

  // 执行动画
  subMenuTimeline
    .to(subMenuRef.value, {
      opacity: 1,
      duration: 0.2,
      ease: 'power2.out'
    })
    .to(
      subMenuRef.value.querySelector('.sub-menu-content'),
      {
        y: 0,
        duration: 0.3,
        ease: 'power2.out'
      },
      '-=0.1'
    )
    .to(
      subMenuRef.value.querySelectorAll('.sub-menu-description, .sub-menu-section'),
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.1,
        ease: 'power2.out'
      },
      '-=0.2'
    )
}

// 子菜单退出动画
const animateSubMenuOut = callback => {
  if (!subMenuRef.value) {
    callback?.()
    return
  }

  // 清除之前的动画
  if (subMenuTimeline) {
    subMenuTimeline.kill()
  }

  subMenuTimeline = gsap.timeline({ onComplete: callback })

  subMenuTimeline
    .to(subMenuRef.value.querySelectorAll('.sub-menu-description, .sub-menu-section'), {
      opacity: 0,
      y: -10,
      duration: 0.2,
      stagger: 0.05,
      ease: 'power2.in'
    })
    .to(
      subMenuRef.value.querySelector('.sub-menu-content'),
      {
        y: -20,
        duration: 0.2,
        ease: 'power2.in'
      },
      '-=0.1'
    )
    .to(
      subMenuRef.value,
      {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in'
      },
      '-=0.1'
    )
}

// 清理动画和定时器
onUnmounted(() => {
  if (subMenuTimeline) {
    subMenuTimeline.kill()
  }
  if (closeMenuTimer) {
    clearTimeout(closeMenuTimer)
  }
})
</script>

<style lang="scss" scoped>
.header {
  position: absolute;
  top: 0;
  z-index: 1000;
  width: 100%;
  height: 100px;
  padding: 0;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    content: '';
    background: rgb(255 255 255 / 5%);
    backdrop-filter: blur(20px);
  }

  .header-inner {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
    margin: 0 auto;
    min-width: 1080px;
    max-width: 1460px;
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
      &:active {
        color: $primary-color;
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

  // 子菜单样式
  .sub-menu-container {
    position: absolute;
    top: 100%;
    left: 0;
    z-index: 1000;
    width: 100%;
    height: 406px;

    // background: #fff;
    border-top: 2px solid #e25728;
    overflow: hidden;

    &::after {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
      width: 100%;
      height: 100%;
      content: '';

      // background: #fff;
      background: rgb(255 255 255 / 90%);

      // filter: blur(10px);
      backdrop-filter: blur(10px);
    }

    .sub-menu-overlay {
      position: absolute;
      top: 406px;
      left: 0;
      z-index: -1;
      width: 100%;
      height: 100vh;

      // background: rgb(0 0 0 / 50%);
    }

    .sub-menu-content {
      position: relative;
      z-index: 2;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100%;
    }

    .sub-menu-inner {
      display: flex;
      width: 100%;
      height: 100%;
      padding: 0 40px;
      max-width: 1460px;
      gap: 200px;
    }

    .sub-menu-description {
      max-width: 400px;
      padding-top: 54px;
      flex-shrink: 0;

      .sub-menu-title {
        color: #333;
        font-size: 28px;
        font-weight: 600;
        margin-bottom: 24px;
        line-height: 30px;
      }

      .sub-menu-desc {
        color: #666;
        font-size: 17px;
        font-weight: 600;
        line-height: 25px;
      }
    }

    .sub-menu-section {
      padding-top: 54px;
      flex-shrink: 0;

      .section-title {
        color: #666;
        font-size: 18px;
        font-weight: 600;
        margin-bottom: 16px;
      }

      .section-list {
        display: flex;
        flex-direction: column;
        margin: 0;
        padding: 0;
        gap: 10px;
        list-style: none;

        .section-item {
          cursor: pointer;
          transition: all 0.2s ease;

          &.disabled {
            cursor: not-allowed;
            opacity: 0.5;

            .section-link {
              color: #999 !important;
            }
          }

          &:not(.disabled):hover {
            transform: scale(1.05);

            .section-link {
              color: #e25728;
            }
          }

          .section-link {
            color: #333;
            font-family: $font-family-sf-ui-display;
            font-size: 20px;
            font-weight: 600;
            text-decoration: none;
            transition: color 0.2s ease;

            &.active {
              color: #e25728;
              font-weight: 600;
            }
          }
        }
      }
    }
  }
}
</style>
