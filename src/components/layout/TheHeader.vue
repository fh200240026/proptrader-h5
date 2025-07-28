<template>
  <div>
    <!-- Header -->
    <motion.header
      class="the-header"
      :initial="isInitialLoad ? { y: -20, opacity: 0 } : false"
      :animate="{ y: 0, opacity: 1 }"
      :transition="{ duration: 0.6, delay: 0.2 }"
    >
      <div class="header-container">
        <div class="header-content">
          <!-- Logo -->
          <motion.div
            class="logo-wrapper"
            :initial="isInitialLoad ? { x: -20, opacity: 0 } : false"
            :animate="{ x: 0, opacity: 1 }"
            :transition="{ duration: 0.6, delay: 0.4 }"
            @click="navigateTo(ROUTES.PC.HOME)"
          >
            <img
              src="@/assets/images/logo/logo-text-gradient.png"
              alt="Trading Platform Logo"
              class="logo"
            />
          </motion.div>

          <!-- Desktop Navigation -->
          <motion.nav class="desktop-nav">
            <motion.a
              @click="goTo(ROUTES.PC.HOME)"
              class="nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.HOME) }"
              :whileHover="{ color: '#fff' }"
              :transition="{ duration: 0.3 }"
              >Home</motion.a
            >
            <motion.a
              @click="goTo(ROUTES.PC.PROMOTIONS)"
              class="nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.PROMOTIONS) }"
              :whileHover="{ color: '#fff' }"
              :transition="{ duration: 0.3 }"
              >Promotions</motion.a
            >
            <motion.a
              @click="goTo(ROUTES.PC.FAQ)"
              class="nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.FAQ) }"
              :whileHover="{ color: '#fff' }"
              :transition="{ duration: 0.3 }"
              >FAQ</motion.a
            >
            <!-- Trading Dropdown -->
            <!-- <el-dropdown
              class="trading-dropdown"
              popper-class="trading-dropdown-popper"
              placement="bottom-end"
              @command="handleTradingCommand"
            >
              <motion.a
                class="nav-link trading-link"
                :class="{ active: isRouteActive(ROUTES.PC.TRADING) }"
                :whileHover="{ color: '#fff' }"
                :transition="{ duration: 0.3 }"
              >
                Trading
                <svg
                  class="dropdown-arrow"
                  width="8"
                  height="5"
                  viewBox="0 0 8 5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 1L4 4L7 1"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </motion.a>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item
                    :command="ROUTES.PC.TRADING_TWO_STEP"
                    class="trading-dropdown-item"
                    :class="{ active: route.name === ROUTES.PC.TRADING_TWO_STEP }"
                  >
                    <span>Two-Step Challenge</span>
                  </el-dropdown-item>
                  <el-dropdown-item
                    :command="ROUTES.PC.TRADING_ONE_STEP"
                    class="trading-dropdown-item"
                    :class="{ active: route.name === ROUTES.PC.TRADING_ONE_STEP }"
                  >
                    <span>1-Step Challenge</span>
                  </el-dropdown-item>
                  <el-dropdown-item
                    :command="ROUTES.PC.TRADING_INSTANT"
                    class="trading-dropdown-item"
                    :class="{ active: route.name === ROUTES.PC.TRADING_INSTANT }"
                  >
                    <span>Instant Funding</span>
                  </el-dropdown-item>
                  <el-dropdown-item
                    :command="ROUTES.PC.TRADING_CLIMBER"
                    class="trading-dropdown-item"
                    :class="{ active: route.name === ROUTES.PC.TRADING_CLIMBER }"
                  >
                    <span>Climber Challenge</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown> -->

            <motion.a
              @click="goTo(ROUTES.PC.ABOUT_US)"
              class="nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.ABOUT_US) }"
              :whileHover="{ color: '#fff' }"
              :transition="{ duration: 0.3 }"
              >About Us</motion.a
            >
            <motion.a
              @click="goTo(ROUTES.PC.AFFILIATE)"
              class="nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.AFFILIATE) }"
              :whileHover="{ color: '#fff' }"
              :transition="{ duration: 0.3 }"
              >Affiliate</motion.a
            >
          </motion.nav>

          <!-- Auth Buttons / User Profile -->
          <motion.div
            class="auth-buttons"
            :initial="isInitialLoad ? { x: 20, opacity: 0 } : false"
            :animate="{ x: 0, opacity: 1 }"
            :transition="{ duration: 0.6, delay: 0.8 }"
          >
            <!-- Language Switcher -->
            <TheLanguage />

            <!-- Unauthenticated: Login & Sign up Buttons -->
            <template v-if="!token">
              <!-- Login Button -->
              <motion.button
                class="btn-login"
                :variants="loginButtonVariants"
                initial="initial"
                whileHover="hover"
                whileTap="press"
                @click="navigateTo(ROUTES.LOGIN)"
              >
                <motion.div class="shine-effect" :variants="shineEffectVariants" />
                Log in
              </motion.button>

              <!-- Sign up Button -->
              <motion.button
                class="btn-signup"
                :variants="signupButtonVariants"
                initial="initial"
                whileHover="hover"
                whileTap="press"
                @click="navigateTo(ROUTES.LOGIN, { isRegister: true })"
              >
                <motion.div class="shine-effect" :variants="shineEffectVariants" />
                <p class="btn-signup-text">Sign up</p>
                <el-icon class="icon-arrow"><Right /></el-icon>
              </motion.button>
            </template>

            <!-- Authenticated: User Avatar -->
            <template v-else>
              <motion.div
                class="header-users"
                v-el-loading="logoutLoading"
                :initial="isInitialLoad ? { x: 20, opacity: 0 } : false"
                :animate="{ x: 0, opacity: 1 }"
                :transition="{ duration: 0.6, delay: 0.8 }"
              >
                <el-dropdown
                  class="user-dropdown"
                  popper-class="language-dropdown-popper"
                  placement="bottom-end"
                  @command="handleCommand"
                >
                  <div class="avatar-dropdown">
                    <div class="avatar-con">
                      <img class="avatar" src="@/assets/images/logo/logo-blue.png" alt="" />
                    </div>
                    <el-icon class="avatar-icon">
                      <ArrowDown />
                    </el-icon>
                  </div>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="logout" class="language-dropdown-item">
                        <img :src="iconLogout" class="dropdown-icon" alt="Logout" />
                        {{ $t('MENU.LOGOUT') }}
                      </el-dropdown-item>
                      <el-dropdown-item command="propTrader" class="language-dropdown-item">
                        <img :src="iconPropTrader" class="dropdown-icon" alt="Prop Trader" />
                        Prop Trader
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </motion.div>
            </template>

            <!-- Mobile menu button -->
            <motion.button
              class="btn-mobile-menu"
              @click="isMobileMenuOpen = true"
              :whileHover="{ scale: 1.1 }"
              :whilePress="{ scale: 0.9 }"
              :transition="{ duration: 0.2 }"
            >
              <svg class="icon-menu" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.header>

    <!-- Mobile Navigation Overlay -->
    <AnimatePresence>
      <motion.div
        v-if="isMobileMenuOpen"
        class="mobile-overlay"
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :exit="{ opacity: 0 }"
        :transition="{ duration: 0.3 }"
      >
        <motion.div
          class="mobile-menu"
          :initial="{ x: '100%' }"
          :animate="{ x: 0 }"
          :exit="{ x: '100%' }"
          :transition="{ duration: 0.4, ease: 'easeOut' }"
        >
          <motion.div
            class="mobile-header"
            :initial="{ y: -20, opacity: 0 }"
            :animate="{ y: 0, opacity: 1 }"
            :transition="{ duration: 0.4, delay: 0.2 }"
          >
            <img
              src="@/assets/images/logo/logo-text-gradient.png"
              alt="Trading Platform Logo"
              class="mobile-logo"
              @click="navigateTo(ROUTES.PC.HOME)"
            />
            <motion.button
              class="btn-close"
              @click="isMobileMenuOpen = false"
              :whileHover="{ scale: 1.1 }"
              :whilePress="{ scale: 0.9 }"
              :transition="{ duration: 0.2 }"
            >
              <svg class="icon-close" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </motion.button>
          </motion.div>

          <motion.nav
            class="mobile-nav"
            :initial="{ opacity: 0 }"
            :animate="{ opacity: 1 }"
            :transition="{ duration: 0.4, delay: 0.4 }"
          >
            <motion.a
              @click="goTo(ROUTES.PC.HOME)"
              class="mobile-nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.HOME) }"
              :initial="{ x: 20, opacity: 0 }"
              :animate="{ x: 0, opacity: 1 }"
              :transition="{ duration: 0.2, delay: 0.1 }"
              :whileHover="{ scale: 1.05, x: 10, transition: { duration: 0.2, ease: 'easeOut' } }"
              >Home</motion.a
            >
            <motion.a
              @click="goTo(ROUTES.PC.PROMOTIONS)"
              class="mobile-nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.PROMOTIONS) }"
              :initial="{ x: 20, opacity: 0 }"
              :animate="{ x: 0, opacity: 1 }"
              :transition="{ duration: 0.2, delay: 0.16 }"
              :whileHover="{ scale: 1.05, x: 10, transition: { duration: 0.2, ease: 'easeOut' } }"
              >Promotions</motion.a
            >
            <motion.a
              @click="goTo(ROUTES.PC.FAQ)"
              class="mobile-nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.FAQ) }"
              :initial="{ x: 20, opacity: 0 }"
              :animate="{ x: 0, opacity: 1 }"
              :transition="{ duration: 0.2, delay: 0.12 }"
              :whileHover="{ scale: 1.05, x: 10, transition: { duration: 0.2, ease: 'easeOut' } }"
              >FAQ</motion.a
            >
            <!-- Mobile Trading Dropdown -->
            <!-- <el-dropdown
              class="mobile-trading-dropdown"
              popper-class="mobile-trading-dropdown-popper"
              placement="top"
              @command="handleTradingCommand"
            >
              <motion.a
                class="mobile-nav-link trading-link"
                :class="{ active: isRouteActive(ROUTES.PC.TRADING) }"
                :initial="{ x: 20, opacity: 0 }"
                :animate="{ x: 0, opacity: 1 }"
                :transition="{ duration: 0.2, delay: 0.14 }"
                :whileHover="{ scale: 1.05, x: 10, transition: { duration: 0.2, ease: 'easeOut' } }"
              >
                Trading
                <svg
                  class="dropdown-arrow"
                  width="8"
                  height="5"
                  viewBox="0 0 8 5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 1L4 4L7 1"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </motion.a>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item
                    :command="ROUTES.PC.TRADING_TWO_STEP"
                    class="mobile-trading-dropdown-item"
                    :class="{ active: route.name === ROUTES.PC.TRADING_TWO_STEP }"
                  >
                    <span>Two-Step Challenge</span>
                  </el-dropdown-item>
                  <el-dropdown-item
                    :command="ROUTES.PC.TRADING_ONE_STEP"
                    class="mobile-trading-dropdown-item"
                    :class="{ active: route.name === ROUTES.PC.TRADING_ONE_STEP }"
                  >
                    <span>1-Step Challenge</span>
                  </el-dropdown-item>
                  <el-dropdown-item
                    :command="ROUTES.PC.TRADING_INSTANT"
                    class="mobile-trading-dropdown-item"
                    :class="{ active: route.name === ROUTES.PC.TRADING_INSTANT }"
                  >
                    <span>Instant Funding</span>
                  </el-dropdown-item>
                  <el-dropdown-item
                    :command="ROUTES.PC.TRADING_CLIMBER"
                    class="mobile-trading-dropdown-item"
                    :class="{ active: route.name === ROUTES.PC.TRADING_CLIMBER }"
                  >
                    <span>Climber Challenge</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown> -->
            <motion.a
              @click="goTo(ROUTES.PC.ABOUT_US)"
              class="mobile-nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.ABOUT_US) }"
              :initial="{ x: 20, opacity: 0 }"
              :animate="{ x: 0, opacity: 1 }"
              :transition="{ duration: 0.2, delay: 0.18 }"
              :whileHover="{ scale: 1.05, x: 10, transition: { duration: 0.2, ease: 'easeOut' } }"
              >About Us</motion.a
            >
            <motion.a
              @click="goTo(ROUTES.PC.AFFILIATE)"
              class="mobile-nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.AFFILIATE) }"
              :initial="{ x: 20, opacity: 0 }"
              :animate="{ x: 0, opacity: 1 }"
              :transition="{ duration: 0.2, delay: 0.2 }"
              :whileHover="{ scale: 1.05, x: 10, transition: { duration: 0.2, ease: 'easeOut' } }"
              >Affiliate</motion.a
            >
          </motion.nav>

          <motion.div
            class="mobile-actions"
            :initial="{ y: 20, opacity: 0 }"
            :animate="{ y: 0, opacity: 1 }"
            :transition="{ duration: 0.4, delay: 1.0 }"
          >
            <!-- Mobile Language Switcher -->
            <el-dropdown
              class="mobile-language-dropdown"
              popper-class="mobile-language-dropdown-popper"
              placement="top"
              @command="handleLanguageCommand"
            >
              <div class="mobile-language-trigger">
                <img :src="languageSwitchIcon" alt="Language" class="language-icon" />
                <span>{{ currentLocaleName }}</span>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item
                    v-for="(name, code) in SUPPORTED_LOCALES_NAME"
                    :key="code"
                    :command="code"
                    class="mobile-language-dropdown-item"
                  >
                    <img class="flag-icon" :src="getFlagIcon(code)" alt="" />
                    <span>{{ name }}</span>
                    <span v-if="isLocaleMatch(currentLocale, code)" class="check-icon">
                      <el-icon color="#3b82f6"><Select /></el-icon>
                    </span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>

            <!-- Mobile Unauthenticated: Login & Sign up Buttons -->
            <template v-if="!token">
              <motion.button
                class="btn-mobile-login"
                :whileHover="{ scale: 1.02, y: -2 }"
                :whilePress="{ scale: 0.98 }"
                :transition="{ duration: 0.2 }"
                @click="navigateTo(ROUTES.LOGIN)"
                >Log in</motion.button
              >
              <motion.button
                class="btn-mobile-signup"
                :whileHover="{ scale: 1.02, y: -2 }"
                :whilePress="{ scale: 0.98 }"
                :transition="{ duration: 0.2 }"
                @click="navigateTo(ROUTES.LOGIN, { isRegister: true })"
              >
                <p class="btn-signup-text">Sign up</p>
                <el-icon class="icon-arrow"><Right /></el-icon>
              </motion.button>
            </template>

            <!-- Mobile Authenticated: User Info -->
            <template v-else>
              <motion.div
                class="mobile-user-info"
                v-el-loading="logoutLoading"
                :whileHover="{ scale: 1.02, y: -2 }"
                :whilePress="{ scale: 0.98 }"
                :transition="{ duration: 0.2 }"
              >
                <el-dropdown
                  class="mobile-user-dropdown"
                  popper-class="mobile-language-dropdown-popper"
                  placement="top"
                  @command="handleCommand"
                >
                  <div class="mobile-user-trigger">
                    <div class="mobile-avatar-con">
                      <img class="mobile-avatar" :src="avatar" alt="User Avatar" />
                    </div>
                    <span class="mobile-username">Prop Trader</span>
                    <el-icon class="mobile-user-icon">
                      <ArrowDown />
                    </el-icon>
                  </div>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="logout" class="mobile-language-dropdown-item">
                        <img :src="iconLogout" class="dropdown-icon" alt="Logout" />
                        {{ $t('MENU.LOGOUT') }}
                      </el-dropdown-item>
                      <el-dropdown-item command="propTrader" class="mobile-language-dropdown-item">
                        <img :src="iconPropTrader" class="dropdown-icon" alt="Prop Trader" />
                        Prop Trader
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </motion.div>
            </template>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { motion, AnimatePresence } from 'motion-v'
import { useButtonMotion } from '@/composables/useButtonMotion'
import { ROUTES } from '@/constants/routes'
import { useAnimationStore } from '@/stores/animation'
import { Right, Select, ArrowDown } from '@element-plus/icons-vue'
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES_NAME, SUPPORTED_LOCALES_MAP } from '@/constants/enums'
import { useLanguageSwitch } from '@/composables/useLanguageSwitch'
import languageSwitchIcon from '@/assets/images/common/language-switch.png'
import iconLogout from '@/assets/images/common/icon-logout.png'
import iconPropTrader from '@/assets/images/common/icon-prop-trader.png'
import Cookies from 'js-cookie'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { resetAllStores } from '@/plugins/pinia-plugin-reset'
import defaultAvatar from '@/assets/images/logo/logo-blue.png'
import TheLanguage from './TheLanguage.vue'

defineOptions({
  name: 'TheHeader'
})

const { locale, t } = useI18n()
const animationStore = useAnimationStore()
const isInitialLoad = computed(() => !animationStore.hasHeaderAnimated)

const router = useRouter()
const route = useRoute()
const isMobileMenuOpen = ref(false)

// 用户相关
const token = ref(Cookies.get('VEBSON_PROP_TRADER_TOKEN'))
const userStore = useCurrentUserInfoStore()
const logoutLoading = ref(false)

// 计算头像路径
const avatar = computed(() => {
  // return userStore.userInfo?.avatar || defaultAvatar
  return defaultAvatar
})

// 语言切换相关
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
  sessionStorage.setItem('language_switching', 'true')
  handleLanguageSelect(code)
}

// 导航函数
const navigateTo = (name, query) => {
  if (!name) return
  router.push({ name, query })
  isMobileMenuOpen.value = false
}

const { buttonVariants: loginButtonVariants, shineEffectVariants } = useButtonMotion()
const { buttonVariants: signupButtonVariants } = useButtonMotion({ hasShadow: true })

const goTo = name => {
  router.push({ name })
  isMobileMenuOpen.value = false
}

// 处理 Trading 下拉菜单命令
const handleTradingCommand = command => {
  router.push({ name: command })
  isMobileMenuOpen.value = false
}

// 退出登录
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

// 处理用户菜单命令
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

const isRouteActive = routeName => {
  if (!routeName) return false
  const resolvedRoute = router.resolve({ name: routeName })
  // 如果目标路由是根路径，则需要完全匹配
  if (resolvedRoute.path === '/') {
    return route.path === '/'
  }
  // 否则，检查当前路径是否以目标路由路径开头
  return route.path.startsWith(resolvedRoute.path)
}

onMounted(() => {
  if (!animationStore.hasHeaderAnimated) {
    animationStore.setHeaderAnimated(true)
  }

  // 监听token变化
  const checkToken = () => {
    token.value = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
  }

  // 定期检查token状态
  const tokenInterval = setInterval(checkToken, 1000)

  onUnmounted(() => {
    clearInterval(tokenInterval)
  })
})
</script>

<style lang="scss" scoped>
// 颜色变量
$primary-blue: #3b82f6;
$primary-blue-dark: #1d4ed8;
$primary-blue-darker: #1e40af;
$primary-blue-light: #60a5fa;
$blue-300: #93c5fd;
$slate-900: #0f172a;
$slate-800: #1e293b;
$white: #fff;
$gray-light: #e2e8f0;

// Header 样式
.the-header {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 20;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 0.88rem;
  background: rgb(255 255 255 / 4%);
  backdrop-filter: blur(0.2865rem);
  font-family: Poppins;
  line-height: normal;

  * {
    font-family: Poppins;
    line-height: normal;
  }
}

.header-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  padding: 0.16rem 0;
  max-width: 11.6rem;
}

.header-content {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.logo-wrapper {
  flex-shrink: 0;
  cursor: pointer;
}

.logo {
  width: auto;
  height: 0.4rem;
}

// 桌面导航
.desktop-nav {
  // Use individual transform properties to avoid conflicts with motion.js
  position: absolute;
  left: 50%;
  translate: -50% 0;
  display: none;
  align-items: center;
  gap: 0.3rem;
}

.nav-link {
  position: relative;
  color: $white;
  color: #8297c0;
  font-size: 0.18rem;
  font-weight: 400;
  text-decoration: none;
  font-style: normal;
  line-height: normal;
  cursor: pointer;
  white-space: nowrap;
}

.nav-link.active {
  color: $white;
  font-weight: 600;
}

// 认证按钮
.auth-buttons {
  display: flex;
  align-items: center;
  gap: 0.16rem;
}

// 用户头像相关样式
.header-users {
  display: flex;
  align-items: center;
  gap: 0.12rem;

  .user-dropdown {
    .avatar-dropdown {
      display: flex;
      align-items: center;
      padding: 0.04rem;
      background: transparent !important;
      gap: 0.08rem;
      cursor: pointer;
      border: none !important;
      outline: none !important;
      box-shadow: none !important;
      border-radius: 0.08rem;
      transition: background-color 0.3s ease;

      &:hover {
        background-color: rgb(255 255 255 / 10%) !important;
        border: none !important;
        box-shadow: none !important;
      }

      &:focus {
        border: none !important;
        outline: none !important;
        box-shadow: none !important;
      }

      .avatar-con {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 0.36rem;
        height: 0.36rem;

        // border-radius: 50%;
        overflow: hidden;

        .avatar {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .avatar-icon {
        color: $white;
        font-size: 0.16rem;
      }
    }
  }
}

.btn-login {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 0.36rem;
  padding: 0.08rem 0.2rem;
  background: rgb(59 130 246 / 10%);
  background: linear-gradient(101deg, rgb(231 239 255 / 18%) 12.17%, rgb(231 239 255 / 2%) 93.97%);
  color: $white;
  font-weight: 400;
  cursor: pointer;
  border-radius: 5.5rem;
  border: 0.01rem solid #b2d9ff;
  font-style: normal;
  line-height: 150%;
  overflow: hidden;
}

.btn-signup {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 0.36rem;
  padding: 0.16rem 0.2rem 0.18rem;
  background: linear-gradient(135deg, $primary-blue, $primary-blue-dark);
  color: $white;
  font-weight: 400;
  border-radius: 100rem;
  border: none;
  cursor: pointer;
  overflow: hidden;
  gap: 0.06rem;
}

.shine-effect {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgb(255 255 255 / 20%), transparent);
}

.icon-arrow {
  width: 0.16rem;
  height: 0.16rem;
}

// 语言切换器样式
.language-dropdown {
  .language-trigger {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 0.36rem;
    height: 0.36rem;
    cursor: pointer;
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    border-radius: 0.08rem;
    background: transparent !important;
    transition: background-color 0.3s ease;

    &:hover {
      background-color: rgb(255 255 255 / 10%) !important;
      border: none !important;
      box-shadow: none !important;
    }

    &:focus {
      border: none !important;
      outline: none !important;
      box-shadow: none !important;
    }

    .language-icon {
      width: 0.3rem;
      height: 0.3rem;
    }
  }
}

.btn-mobile-menu {
  display: block;
  padding: 0.08rem;
  background: none;
  border: none;
  color: $white;
  cursor: pointer;
  border-radius: 0.08rem;
}

.icon-menu {
  width: 0.24rem;
  height: 0.24rem;
}

// 移动端菜单
.mobile-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgb(15 23 42 / 95%);
  backdrop-filter: blur(0.12rem);
}

.mobile-menu {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(135deg, $slate-900, $slate-800);
}

.mobile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.24rem;
}

.mobile-logo {
  width: auto;
  height: 0.32rem;
  cursor: pointer;
}

.btn-close {
  padding: 0.08rem;
  background: none;
  border: none;
  color: $white;
  cursor: pointer;
  border-radius: 0.08rem;
}

.icon-close {
  width: 0.24rem;
  height: 0.24rem;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex: 1;
  gap: 0.32rem;
}

.mobile-nav-link {
  padding: 0.08rem 0.16rem;
  color: $white;
  font-size: 0.24rem;
  font-weight: 400;
  text-decoration: none;
  border-radius: 0.08rem;
  cursor: pointer;
}

.mobile-nav-link.active {
  color: $primary-blue-light;
  font-weight: 600;
}

.mobile-actions {
  display: flex;
  flex-direction: column;
  width: 68%;
  margin: 0 auto;
  padding: 0.24rem;
  gap: 0.16rem;
}

.mobile-language-dropdown {
  margin-bottom: 0.16rem;

  .mobile-language-trigger {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 0.12rem;
    background: transparent !important;
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    color: $white;
    font-size: 0.16rem;
    gap: 0.08rem;
    border-radius: 0.08rem;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
      background-color: rgb(255 255 255 / 15%) !important;
      border: none !important;
      box-shadow: none !important;
    }

    &:focus {
      border: none !important;
      outline: none !important;
      box-shadow: none !important;
    }

    .language-icon {
      width: 0.2rem;
      height: 0.2rem;
    }
  }
}

// 移动端用户信息样式
.mobile-user-info {
  margin: 0 auto 0.16rem;

  .mobile-user-dropdown {
    .mobile-user-trigger {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      padding: 0.12rem;
      background: transparent !important;
      border: none !important;
      outline: none !important;
      box-shadow: none !important;
      color: $white;
      font-size: 0.16rem;
      gap: 0.08rem;
      border-radius: 0.08rem;
      cursor: pointer;
      transition: background-color 0.3s ease;

      &:hover {
        background-color: rgb(255 255 255 / 15%) !important;
        border: none !important;
        box-shadow: none !important;
      }

      &:focus {
        border: none !important;
        outline: none !important;
        box-shadow: none !important;
      }

      .mobile-avatar-con {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 0.24rem;
        height: 0.24rem;
        background-color: $white;
        border-radius: 50%;
        overflow: hidden;

        .mobile-avatar {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .mobile-username {
        flex: 1;
        font-weight: 500;
        text-align: center;
      }

      .mobile-user-icon {
        width: 0.16rem;
        height: 0.16rem;
      }
    }
  }
}

.btn-mobile-login {
  width: 100%;
  padding: 0.12rem;
  border-radius: 100rem;
  border: 0.01rem solid $blue-300;
  background: rgb(59 130 246 / 10%);
  color: $white;
  font-weight: 400;
  cursor: pointer;
}

.btn-mobile-signup {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 0.12rem;
  background: linear-gradient(135deg, $primary-blue, $primary-blue-dark);
  color: $white;
  font-weight: 400;
  gap: 0.08rem;
  border-radius: 100rem;
  border: none;
  cursor: pointer;
}

// 响应式布局
@media (width <= 1024px) {
  .btn-signup {
    display: none;
  }

  .btn-login {
    display: none;
  }

  .language-dropdown {
    display: none;
  }

  .trading-dropdown {
    display: none;
  }

  .header-users {
    display: none;
  }

  .header-container {
    padding: 0.16rem 0.24rem;
  }
}

@media (width >= 1024px) {
  .desktop-nav {
    display: flex;
  }

  .btn-mobile-menu {
    display: none;
  }

  .mobile-overlay {
    display: none;
  }

  .mobile-language-dropdown {
    display: none;
  }

  .mobile-trading-dropdown {
    display: none;
  }

  .mobile-user-info {
    display: none;
  }
}
</style>

<style lang="scss">
// 全局Trading下拉菜单样式
.trading-dropdown {
  .trading-link {
    display: flex;
    align-items: center;
    gap: 0.08rem;
    cursor: pointer;

    .dropdown-arrow {
      width: 0.1rem;
      height: 0.06rem;
      transition: transform 0.3s ease;
    }

    &:hover .dropdown-arrow {
      transform: rotate(180deg);
    }
  }
}

.trading-dropdown-popper {
  position: relative;
  border: 0.01rem solid rgba(#4e89ff, 0.2) !important;
  border-radius: 0.1rem !important;
  background: linear-gradient(
    135deg,
    rgb(255 255 255 / 2%) 6.76%,
    rgb(255 255 255 / 6%) 100%
  ) !important;
  backdrop-filter: blur(0.213rem) !important;
  overflow: hidden !important;

  &::before {
    position: absolute;
    top: -0.65rem;
    left: -0.57rem;
    width: 1.3rem;
    height: 1.3rem;
    background: #05f;
    content: '';
    opacity: 0.3;
    filter: blur(0.4rem);
  }

  .el-dropdown-menu {
    background-color: transparent !important;
    border: none;
    padding: 0 !important;
    min-width: 2.4rem !important;
  }

  .trading-dropdown-item {
    position: relative !important;
    display: flex !important;
    align-items: center !important;
    height: 0.48rem !important;
    padding: 0 0.16rem !important;
    color: #fff !important;
    font-size: 0.14rem !important;
    font-weight: 400 !important;
    min-width: 2.4rem !important;
    background-color: transparent !important;

    &:hover {
      background-color: rgb(255 255 255 / 10%) !important;
    }

    &.active {
      color: #3b82f6 !important;
      font-weight: 500 !important;

      &::after {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        width: 0.04rem;
        height: 100%;
        background-color: #3b82f6;
        border-radius: 0.02rem 0 0 0.02rem;
      }
    }
  }

  .el-popper__arrow {
    display: none !important;
  }
}

.mobile-trading-dropdown {
  .trading-link {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;

    .dropdown-arrow {
      width: 0.1rem;
      height: 0.06rem;
      transition: transform 0.3s ease;
    }

    &:hover .dropdown-arrow {
      transform: rotate(180deg);
    }
  }
}

.mobile-trading-dropdown-popper {
  border: 0.01rem solid rgba(#4e89ff, 0.2) !important;
  border-radius: 0.1rem !important;
  background: linear-gradient(
    135deg,
    rgb(255 255 255 / 2%) 6.76%,
    rgb(255 255 255 / 6%) 100%
  ) !important;
  backdrop-filter: blur(0.213rem) !important;

  .el-dropdown-menu {
    background-color: transparent !important;
    border: none;
    padding: 0 !important;
    min-width: 2.8rem !important;
  }

  .mobile-trading-dropdown-item {
    position: relative !important;
    display: flex !important;
    align-items: center !important;
    height: 0.48rem !important;
    padding: 0 0.16rem !important;
    color: #fff !important;
    font-size: 0.16rem !important;
    font-weight: 400 !important;
    min-width: 2.8rem !important;
    background-color: transparent !important;

    &:hover {
      background-color: rgb(255 255 255 / 10%) !important;
    }

    &.active {
      color: #3b82f6 !important;
      font-weight: 500 !important;

      &::after {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        width: 0.04rem;
        height: 100%;
        background-color: #3b82f6;
        border-radius: 0.02rem 0 0 0.02rem;
      }
    }
  }

  .el-popper__arrow {
    display: none !important;
  }
}

// 全局语言下拉菜单样式
.language-dropdown-popper {
  position: relative;
  border: 0.01rem solid rgba(#4e89ff, 0.2) !important;
  border-radius: 0.1rem !important;
  background: linear-gradient(
    135deg,
    rgb(255 255 255 / 2%) 6.76%,
    rgb(255 255 255 / 6%) 100%
  ) !important;
  backdrop-filter: blur(0.213rem) !important;
  overflow: hidden !important;

  &::before {
    position: absolute;
    top: -0.65rem;
    left: -0.57rem;
    width: 1.3rem;
    height: 1.3rem;
    background: #05f;
    content: '';
    opacity: 0.3;
    filter: blur(0.4rem);
  }

  .el-dropdown-menu {
    background-color: transparent !important;
    border: none;
    padding: 0 !important;
    min-width: 0.8rem !important;
  }

  .language-dropdown-item {
    display: flex !important;
    align-items: center !important;
    gap: 0.08rem !important;
    min-width: 2rem !important;
    height: 0.48rem !important;
    padding: 0 0.16rem !important;
    color: #fff !important;
    font-size: 0.14rem !important;
    font-weight: 400 !important;
    background-color: transparent !important;

    &:hover {
      background-color: rgb(255 255 255 / 10%) !important;
    }

    &.is-divided {
      border-top: 0.01rem solid rgb(255 255 255 / 20%) !important;
    }

    .flag-icon {
      width: 0.16rem !important;
      height: 0.16rem !important;
      border-radius: 0.02rem !important;
    }

    .dropdown-icon {
      width: 0.24rem;
      height: 0.24rem;
    }

    .check-icon {
      position: absolute !important;
      right: 0.12rem !important;
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;

      .el-icon {
        font-size: 0.16rem !important;
      }
    }

    // 用户菜单特殊样式
    .el-icon:first-child {
      font-size: 0.14rem !important;
      margin-right: 0.04rem !important;
    }
  }

  .el-popper__arrow {
    display: none !important;
  }
}

.mobile-language-dropdown-popper {
  border: 0.01rem solid rgba(#4e89ff, 0.2) !important;
  border-radius: 0.1rem !important;
  background: linear-gradient(
    135deg,
    rgb(255 255 255 / 2%) 6.76%,
    rgb(255 255 255 / 6%) 100%
  ) !important;
  backdrop-filter: blur(0.213rem) !important;

  .el-dropdown-menu {
    background-color: transparent !important;
    border: none;
    padding: 0 !important;
    min-width: 2.4rem !important;
  }

  .mobile-language-dropdown-item {
    display: flex !important;
    align-items: center !important;
    gap: 0.08rem !important;
    min-width: 2.4rem !important;
    height: 0.48rem !important;
    padding: 0 0.16rem !important;
    color: #fff !important;
    font-size: 0.16rem !important;
    font-weight: 400 !important;
    background-color: transparent !important;

    &:hover {
      background-color: rgb(255 255 255 / 10%) !important;
    }

    &.is-divided {
      border-top: 0.01rem solid rgb(255 255 255 / 20%) !important;
    }

    .flag-icon {
      width: 0.16rem !important;
      height: 0.16rem !important;
      border-radius: 0.02rem !important;
    }

    .dropdown-icon {
      width: 0.16rem;
      height: 0.16rem;
    }

    .check-icon {
      position: absolute !important;
      right: 0.12rem !important;
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;

      .el-icon {
        font-size: 0.16rem !important;
      }
    }

    // 用户菜单特殊样式
    .el-icon:first-child {
      font-size: 0.16rem !important;
      margin-right: 0.04rem !important;
    }
  }

  .el-popper__arrow {
    display: none !important;
  }
}
</style>
