<template>
  <div class="header">
    <div class="header-inner">
      <!-- LOGO -->
      <div class="logo-container" @click="navigateTo(ROUTES.PC.HOME)">
        <img src="@/assets/images/logo/logo-white2.png" alt="Logo" class="logo" />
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
      <div v-if="!token" class="header-actions">
        <button
          class="header-btn signup-btn"
          plain
          @click="navigateTo(ROUTES.LOGIN, { isRegister: true })"
        >
          Sign up
        </button>
        <button class="header-btn login-btn" type="primary" @click="navigateTo(ROUTES.LOGIN)">
          Log in
        </button>
      </div>
      <div v-else v-el-loading="logoutLoading" class="header-users">
        <el-dropdown popper-class="avatar-dropdown-popper" @command="handleLanguageCommand">
          <div class="locale-con">{{ currentLocaleName }}</div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item
                v-for="(name, code) in SUPPORTED_LOCALES_NAME"
                :key="code"
                :command="code"
                class="dropdown-item"
              >
                <img class="flag-icon" :src="getFlagIcon(code)" alt="" />
                <span>{{ name }}</span>
                <span v-if="isLocaleMatch(currentLocale, code)" class="check-icon">
                  <van-icon name="success" color="#F15B44" size="18" />
                </span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

        <el-dropdown popper-class="avatar-dropdown-popper" @command="handleCommand">
          <div class="avatar-dropdown">
            <div class="avatar-con">
              <img class="avatar" :src="avatar" alt="" />
            </div>
            <el-icon class="avatar-icon">
              <arrow-down />
            </el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="propTrader" class="dropdown-item">
                Prop Trader
              </el-dropdown-item>
              <el-dropdown-item divided command="logout" class="dropdown-item">
                <el-icon><SwitchButton /></el-icon>{{ $t('MENU.LOGOUT') }}
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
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
import { useI18n } from 'vue-i18n'
import Cookies from 'js-cookie'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import defaultAvatar from '@images/avatar.png'
import { useRouter, useRoute } from 'vue-router'
import { ref, nextTick, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ROUTES } from '@/constants/routes'
import { MENU_CONFIG } from '@/constants/menu-pc'
import { ArrowDown, SwitchButton } from '@element-plus/icons-vue'
import { resetAllStores } from '@/plugins/pinia-plugin-reset'
import { SUPPORTED_LOCALES_NAME, SUPPORTED_LOCALES_MAP } from '@/constants/enums'
import { useLanguageSwitch } from '@/composables/useLanguageSwitch'

defineOptions({ name: 'Header' })

const { locale } = useI18n()

const router = useRouter()
const route = useRoute()
const token = ref(Cookies.get('VEBSON_PROP_TRADER_TOKEN'))

const userStore = useCurrentUserInfoStore()
// 计算头像路径
const avatar = computed(() => {
  return userStore.userInfo?.avatar || defaultAvatar
})

// 计算用户是否已认证
const isUserVerified = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === 3
})

const handleVerifyClick = () => {
  router.push({ name: ROUTES.PERSONAL_CENTER })
}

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
const navigateTo = (name, query) => {
  closeSubMenuImmediately()
  router.push({ name, query })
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

const logoutLoading = ref(false)
const handleLogout = async () => {
  logoutLoading.value = true
  try {
    await userStore.logout()
    // 重置所有 store
    resetAllStores()
    Cookies.remove('VEBSON_PROP_TRADER_TOKEN')
    token.value = ''
    router.push({ name: ROUTES.PC.HOME })
  } finally {
    logoutLoading.value = false
  }
}

const handleCommand = command => {
  switch (command) {
    case 'logout':
      handleLogout()
      break
    case 'propTrader':
      router.push({ name: ROUTES.PC.PROP_TRADER_HOME })
      break
  }
}

// 语言
const { handleLanguageSelect, FLAGS } = useLanguageSwitch()
const currentLocale = computed(() => locale.value)
const currentLocaleName = computed(() => SUPPORTED_LOCALES_NAME[currentLocale.value])

// 检查语言代码是否匹配
const isLocaleMatch = (code1, code2) => {
  return SUPPORTED_LOCALES_MAP[code1] === SUPPORTED_LOCALES_MAP[code2]
}

// 获取国旗图标
const getFlagIcon = code => {
  const mappedCode = SUPPORTED_LOCALES_MAP[code] || 'en-US'
  return FLAGS[mappedCode] || FLAGS['en-US']
}

const handleLanguageCommand = code => {
  // 直接设置语言切换标记，确保在调用handleLanguageSelect前就设置
  sessionStorage.setItem('language_switching', 'true')
  handleLanguageSelect(code)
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
    color: #fff;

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

  .header-users {
    display: flex;
    align-items: center;
    gap: 12px;

    .locale-con {
      margin-right: 20px;
      outline: none;
      color: #fff;
      cursor: pointer;
    }

    :deep(.el-dropdown) {
      border: none !important;
      box-shadow: none !important;
    }

    .avatar-dropdown {
      display: flex;
      align-items: flex-end;
      gap: 12px;
      outline: none;

      .avatar-con {
        display: flex;
        align-items: center;

        .avatar {
          height: 60px;
        }
      }

      .avatar-icon {
        color: #fff;
        font-size: 18px;
      }
    }

    .verify-badge {
      /* 自动布局 */
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      min-height: 30px;
      padding: 0 12px;
      background: #ffdcdd;
      color: #f90000;
      font-size: 13px;
      font-weight: 600;
      text-align: center;
      min-width: 74px;
      background-color: #ffdcdd;
      border-radius: 4px;
      opacity: 1;
      box-sizing: border-box;
      border: 1px solid rgb(255 0 0 / 37%);
      line-height: normal;
      letter-spacing: 0.35px;

      .verify-text {
        height: 100%;
        line-height: 24px;
      }

      .icon-circle {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 12px;
        height: 12px;
        background-color: #f90000;
        border-radius: 50%;
        margin-right: 4px;

        .van-icon {
          margin-left: 1px;
        }

        &.verified-icon {
          background-color: #009303;
        }
      }

      &.verified {
        border: 1px solid #009303;
        background-color: rgba(#ccffda, 0.4);
        color: #009303;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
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

.avatar-dropdown-popper {
  .dropdown-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;

    .flag-icon {
      margin-right: 5px;
    }

    .check-icon {
      margin-left: 15px;
    }
  }
}
</style>
