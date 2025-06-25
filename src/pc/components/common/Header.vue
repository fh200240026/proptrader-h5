<template>
  <div class="pc-header">
    <div class="header-inner">
      <!-- LOGO -->
      <div class="logo-container" @click="navigateTo(ROUTES.PC.HOME)">
        <img src="@/assets/images/logo/logo-white2.png" alt="Logo" class="logo" />
      </div>

      <!-- 主导航 -->
      <el-menu
        class="nav-menu"
        mode="horizontal"
        :default-active="activeMenu"
        background-color="transparent"
        text-color="#fff"
        :popper-offset="0"
        active-text-color="#f15b44"
        :ellipsis="false"
        trigger="click"
        @select="handleMenuSelect"
      >
        <template v-for="item in navItems" :key="item.name">
          <el-sub-menu
            v-if="getSubMenuItems(item.name).length > 0"
            :index="item.name"
            popper-class="nav-submenu-popper"
          >
            <template #title>{{ item.title }}</template>
            <el-menu-item
              v-for="child in getSubMenuItems(item.name)"
              :key="child.name"
              :index="child.pathName || child.path"
              :disabled="child.disabled"
            >
              {{ child.name }}
            </el-menu-item>
          </el-sub-menu>
          <el-menu-item v-else :index="item.name">
            {{ item.title }}
          </el-menu-item>
        </template>
      </el-menu>

      <!-- 右侧按钮 -->
      <div v-if="!token" class="header-actions">
        <button
          class="header-btn signup-btn"
          plain
          @click="navigateTo(ROUTES.LOGIN, { isRegister: true })"
        >
          {{ $t('AUTH_LOGIN_DIALOG.SIGN_IN_BTN') }}
        </button>
        <button class="header-btn login-btn" type="primary" @click="navigateTo(ROUTES.LOGIN)">
          {{ $t('AUTH_LOGIN_DIALOG.LOGIN_BTN') }}
        </button>
      </div>
      <div v-else v-el-loading="logoutLoading" class="header-users">
        <el-dropdown
          popper-class="avatar-dropdown-popper"
          placement="bottom-end"
          @command="handleLanguageCommand"
        >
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
                  <el-icon color="#f15b44"><Select /></el-icon>
                </span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

        <el-dropdown
          popper-class="avatar-dropdown-popper"
          placement="bottom-end"
          @command="handleCommand"
        >
          <div class="avatar-dropdown">
            <div class="avatar-con">
              <!-- <img class="avatar" :src="avatar" alt="" /> -->
              <img class="avatar" src="@/assets/images/logo/logo-v-color.png" alt="" />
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
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import Cookies from 'js-cookie'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import defaultAvatar from '@images/avatar.png'
import { useRouter, useRoute } from 'vue-router'
import { ref, computed } from 'vue'
import { ROUTES } from '@/constants/routes'
import { getMenuConfig } from '@/constants/menu-pc'
import { ArrowDown, SwitchButton } from '@element-plus/icons-vue'
import { resetAllStores } from '@/plugins/pinia-plugin-reset'
import { SUPPORTED_LOCALES_NAME, SUPPORTED_LOCALES_MAP } from '@/constants/enums'
import { useLanguageSwitch } from '@/composables/useLanguageSwitch'
import { ElIcon } from 'element-plus'

defineOptions({ name: 'Header' })

const { locale, t } = useI18n()

const router = useRouter()
const route = useRoute()
const token = ref(Cookies.get('VEBSON_PROP_TRADER_TOKEN'))

const userStore = useCurrentUserInfoStore()
// 计算头像路径
const avatar = computed(() => {
  return userStore.userInfo?.avatar || defaultAvatar
})

// 导航菜单数据
const navItems = ref([
  { title: t('PC.MENU.HOME'), name: ROUTES.PC.HOME },
  { title: t('PC.MENU.FAQ'), name: ROUTES.PC.FAQ },
  { title: t('PC.MENU.TRADING'), name: ROUTES.PC.TRADING },
  { title: t('PC.MENU.ABOUT_US'), name: ROUTES.PC.ABOUT_US },
  { title: t('PC.MENU.AFFILIATE'), name: ROUTES.PC.AFFILIATE }
])

// 获取菜单配置
const MENU_CONFIG = computed(() => getMenuConfig())

const activeMenu = computed(() => {
  // Match parent route for sub-menu items
  const parentRoute = Object.keys(MENU_CONFIG.value).find(key => {
    const subMenuItems = getSubMenuItems(key)
    return subMenuItems.some(child => child.pathName === route.name)
  })
  return parentRoute || route.name
})

const getSubMenuItems = itemName => {
  const menuConfig = MENU_CONFIG.value[itemName]
  if (menuConfig?.children) {
    return menuConfig.children.flatMap(section => section.children || [])
  }
  return []
}

// 导航函数
const navigateTo = (name, query) => {
  if (!name) return
  router.push({ name, query })
}

const findSubMenuItem = indexPath => {
  const path = indexPath[indexPath.length - 1]
  for (const key in MENU_CONFIG.value) {
    const items = getSubMenuItems(key)
    const found = items.find(item => item.pathName === path || item.path === path)
    if (found) return found
  }
  return null
}

const handleMenuSelect = (index, indexPath) => {
  const subMenuItem = findSubMenuItem(indexPath)

  if (subMenuItem) {
    if (subMenuItem.isExternal) {
      window.open(subMenuItem.path, '_blank')
      return
    }
    if (subMenuItem.pathName) {
      router.push({ name: subMenuItem.pathName })
      return
    }
  }

  // Handle top-level menu items
  if (index) {
    router.push({ name: index })
  }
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
</script>

<style lang="scss" scoped>
.pc-header {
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
    justify-content: center;
    flex: 1;
    height: 100%;
    border-bottom: none !important;
    gap: 8%;

    :deep(.el-menu-item) {
      padding: 0 15px;
      color: #fff !important;
      font-size: 20px;
      font-weight: 500;
      background-color: transparent !important;
      border-bottom: none;

      &:hover {
        color: #f15b44 !important;
        background-color: transparent !important;
      }
    }

    :deep(.el-sub-menu__title) {
      height: 100%;
      padding: 0 !important;
      color: #fff !important;
      font-size: 20px;
      font-weight: 500;

      &:hover {
        color: #f15b44 !important;
        background-color: transparent !important;
      }
    }

    :deep(.el-sub-menu__icon-arrow) {
      position: absolute;
      top: 42.5%;
      right: -35%;
      margin: 0;
      font-size: 18px !important;
    }

    :deep(.el-menu-item.is-active) {
      color: #f15b44 !important;
      border-bottom: none;
    }

    :deep(.el-sub-menu.is-active .el-sub-menu__title) {
      color: #f15b44 !important;
      border-bottom: none !important;
    }
  }

  .header-actions {
    display: flex;
    gap: 16px;
    color: #fff;
    font-size: 16px;

    .header-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      min-width: 118px;
      height: 44px;
      padding: 0 16px;
      border-radius: 10px;
      cursor: pointer;
    }

    .signup-btn {
      padding: 0 16px;
      background: transparent;
      color: #fff;
      font-weight: 500;
      border: 1px solid #fff;
      border-radius: 10px;

      &:hover,
      &:active {
        opacity: 0.8;
      }
    }

    .login-btn {
      padding: 0 16px;
      background: $primary-color;
      color: #fff;
      font-weight: 500;
      border: none;
      border-radius: 10px;

      &:hover,
      &:active {
        opacity: 0.8;
      }
    }
  }

  .header-users {
    display: flex;
    align-items: center;
    gap: 12px;

    .locale-con {
      color: #fff;
      font-size: 20px;
      margin-right: 20px;
      outline: none;
      cursor: pointer;
    }

    :deep(.el-dropdown) {
      border: none !important;
      box-shadow: none !important;
    }

    .avatar-dropdown {
      display: flex;
      align-items: center;
      gap: 12px;
      outline: none;

      .avatar-con {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 50px;
        height: 50px;
        padding: 8px;
        background-color: #fff;
        border-radius: 50%;
        overflow: hidden;

        .avatar {
          margin-top: 4px;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      }

      .avatar-icon {
        color: #fff;
        font-size: 18px;
      }
    }
  }
}
</style>

<style lang="scss">
.nav-submenu-popper {
  // background: rgb(30 30 40 / 75%) !important;
  border: none !important;
  background: rgb(255 255 255 / 5%) !important;
  backdrop-filter: blur(20px);

  .el-menu {
    background-color: transparent !important;
    border-right: none;
  }

  .el-menu--popup {
    padding: 0 !important;
    min-height: 68px !important;
  }

  .el-menu-item {
    height: 58px !important;
    color: #fff !important;
    font-size: 16px !important;
    font-weight: 500 !important;

    // transition:
    //   background-color 0.2s ease,
    //   color 0.2s ease !important;

    &:hover {
      // background-color: rgb(255 255 255 / 10%) !important;
      background-color: transparent !important;
      border-right: 5px solid $primary-color !important;

      // color: $primary-color !important;
    }

    &.is-active {
      // color: $primary-color !important;
      background-color: transparent !important;
      font-weight: 500 !important;
    }

    &.is-disabled {
      color: #999 !important;
      opacity: 0.5 !important;
    }
  }

  .el-popper__arrow {
    display: none;
  }
}

.avatar-dropdown-popper {
  border: none !important;
  background: rgb(255 255 255 / 5%) !important;
  backdrop-filter: blur(20px);

  .el-dropdown-menu {
    background-color: transparent !important;
    border: none;
    padding: 0 !important;

    .el-dropdown-menu__item--divided {
      margin: 0 !important;
    }
  }

  .el-dropdown-menu__item {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 220px !important;
    height: 58px !important;
    padding: 0 20px !important;
    color: #fff !important;
    font-size: 16px !important;
    font-weight: 500 !important;
    background-color: transparent !important;

    &:hover {
      background-color: transparent !important;
      border-right: 5px solid $primary-color !important;
    }

    &.is-divided {
      border-top: 1px solid rgb(255 255 255 / 10%);
    }
  }

  .dropdown-item {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 58px !important;
    padding: 0 20px !important;
    color: #fff !important;
    font-size: 16px !important;
    font-weight: 500 !important;

    &:hover {
      background-color: transparent !important;
      border-right: 5px solid $primary-color !important;
    }

    .flag-icon {
      margin-right: 5px;
    }

    .check-icon {
      position: absolute;
      right: 10px;
      display: flex;
      justify-content: center;
      align-items: center;

      .el-icon {
        font-size: 20px !important;
      }
    }
  }

  .el-popper__arrow {
    display: none;
  }
}
</style>
