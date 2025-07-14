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
          >
            <img
              src="https://cdn.builder.io/api/v1/image/assets/TEMP/9b7d7aa6263b1ac8eafcbbd8215120bff1a1906c?width=258"
              alt="Trading Platform Logo"
              class="logo"
            />
          </motion.div>

          <!-- Desktop Navigation -->
          <motion.nav class="desktop-nav">
            <motion.a
              @click="goTo(ROUTES.PC.HOME_NEW)"
              class="nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.HOME_NEW) }"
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
            <motion.a
              @click="goTo(ROUTES.PC.TRADING)"
              class="nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.TRADING) }"
              :whileHover="{ color: '#fff' }"
              :transition="{ duration: 0.3 }"
              >Trading</motion.a
            >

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

          <!-- Auth Buttons -->
          <motion.div
            class="auth-buttons"
            :initial="isInitialLoad ? { x: 20, opacity: 0 } : false"
            :animate="{ x: 0, opacity: 1 }"
            :transition="{ duration: 0.6, delay: 0.8 }"
          >
            <!-- Login Button -->
            <motion.button
              class="btn-login"
              :variants="loginButtonVariants"
              initial="initial"
              whileHover="hover"
              whileTap="press"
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
            >
              <motion.div class="shine-effect" :variants="shineEffectVariants" />
              <p class="btn-signup-text">Sign up</p>
              <svg class="icon-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </motion.button>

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
              src="https://cdn.builder.io/api/v1/image/assets/TEMP/9b7d7aa6263b1ac8eafcbbd8215120bff1a1906c?width=258"
              alt="Trading Platform Logo"
              class="mobile-logo"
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
              @click="goTo(ROUTES.PC.HOME_NEW)"
              class="mobile-nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.HOME_NEW) }"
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
            <motion.a
              @click="goTo(ROUTES.PC.TRADING)"
              class="mobile-nav-link"
              :class="{ active: isRouteActive(ROUTES.PC.TRADING) }"
              :initial="{ x: 20, opacity: 0 }"
              :animate="{ x: 0, opacity: 1 }"
              :transition="{ duration: 0.2, delay: 0.14 }"
              :whileHover="{ scale: 1.05, x: 10, transition: { duration: 0.2, ease: 'easeOut' } }"
              >Trading</motion.a
            >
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
            <motion.button
              class="btn-mobile-login"
              :whileHover="{ scale: 1.02, y: -2 }"
              :whilePress="{ scale: 0.98 }"
              :transition="{ duration: 0.2 }"
              >Log in</motion.button
            >
            <motion.button
              class="btn-mobile-signup"
              :whileHover="{ scale: 1.02, y: -2 }"
              :whilePress="{ scale: 0.98 }"
              :transition="{ duration: 0.2 }"
            >
              <p class="btn-signup-text">Sign up</p>
              <svg class="icon-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { motion, AnimatePresence } from 'motion-v'
import { useButtonMotion } from '@/composables/useButtonMotion'
import { ROUTES } from '@/constants/routes'
import { useAnimationStore } from '@/stores/animation'

defineOptions({
  name: 'TheHeader'
})

const animationStore = useAnimationStore()
const isInitialLoad = computed(() => !animationStore.hasHeaderAnimated)

const router = useRouter()
const route = useRoute()
const isMobileMenuOpen = ref(false)

const { buttonVariants: loginButtonVariants, shineEffectVariants } = useButtonMotion()
const { buttonVariants: signupButtonVariants } = useButtonMotion({ hasShadow: true })

const goTo = name => {
  router.push({ name })
  isMobileMenuOpen.value = false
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
  background: rgb(255 255 255 / 7%);
  backdrop-filter: blur(0.573rem);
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
  gap: 0.32rem;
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
  border: 1px solid #b2d9ff;
  font-style: normal;
  line-height: 150%; /* 24px */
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
  backdrop-filter: blur(12px);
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
  padding: 0.24rem;
  gap: 0.16rem;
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
}

@media (width >= 1280px) {
  .desktop-nav {
    gap: 0.48rem;
  }
}
</style>
