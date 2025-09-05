<template>
  <span>
    <img
      v-if="!isTabbarMenu"
      @click="updateShow(true)"
      class="icon-btn small"
      src="@/assets/images/icon_menu.png"
      alt=""
    />
    <Teleport to="body">
      <div class="page-left-layout" v-show="modelValue" @click="updateShow(false)">
        <div class="layout-container" @click.stop>
          <div class="layout-content">
            <div class="avatar-container">
              <van-image class="avatar" :src="avatar" @click="handleAvatarClick" />
              <div
                v-if="token"
                class="verify-badge"
                :class="{ verified: isUserVerified }"
                @click="handleVerifyClick"
              >
                <span v-if="!isUserVerified" class="icon-circle">
                  <van-icon name="cross" size="8" color="#fff" />
                </span>
                <span v-else class="icon-circle verified-icon">
                  <van-icon name="success" size="8" color="#fff" />
                </span>
                <span class="verify-text">{{
                  isUserVerified ? t('COMMON.VERIFIED') : t('COMMON.VERIFY')
                }}</span>
              </div>
              <!-- 钱包余额显示 -->
              <div class="wallet-balance-container">
                <div class="wallet-balance">
                  <div class="wallet-label">{{ t('COMMON.WALLET_BALANCE') }}</div>
                  <div class="balance-amount">
                    <!-- <img class="wallet-icon" :src="iconWalletBalance" alt="" /> -->
                    <el-icon size="16" class="wallet-icon"><WalletFilled /></el-icon>
                    <span>$ {{ walletBalance }}</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              v-for="item in menuList"
              :key="item.text"
              class="menu-item"
              :class="{ 'has-submenu': item.key === 'language' }"
            >
              <div
                class="menu-item-main"
                @click="handleMenuClick(item)"
                :class="{
                  active: activeMenuItem === item.type
                }"
              >
                <img
                  class="icon"
                  :class="{ big: item.bigIcon, 'flag-icon': item.key === 'language' }"
                  :src="item.icon"
                  alt=""
                />
                <span>{{ item.text }}</span>
                <van-icon
                  v-if="item.key === 'language' && showLanguageMenu"
                  class="arrow"
                  name="arrow-down"
                  color="#fff"
                  size="14"
                />
                <van-icon
                  v-else-if="item.key === 'language'"
                  class="arrow"
                  name="arrow-up"
                  color="#fff"
                  size="14"
                />
              </div>
              <!-- 语言选择二级菜单 -->
              <div v-if="item.key === 'language' && showLanguageMenu" class="language-submenu">
                <div
                  v-for="(name, code) in SUPPORTED_LOCALES_NAME"
                  :key="code"
                  class="language-item"
                  :class="{ active: isLocaleMatch(currentLocale, code) }"
                  @click.stop="changeLanguage(code)"
                >
                  <img class="flag-icon" :src="getFlagIcon(code)" alt="" />
                  <span>{{ name }}</span>
                  <span v-if="isLocaleMatch(currentLocale, code)" class="check-icon">
                    <van-icon name="success" color="#3b76ec" size="18" />
                  </span>
                </div>
              </div>
            </div>

            <!-- 其他菜单项 -->
          </div>
          <img
            class="fold-icon"
            src="@/assets/images/icon_collage.png"
            alt=""
            @click="updateShow(false)"
          />
        </div>
      </div>

      <!-- 退出确认弹窗 -->
      <logout-dialog v-model="showLogout" @confirm="handleLogout" />

      <!-- 使用全局加载遮罩组件 -->
      <loading-mask
        v-model="showLanguageLoadingMask"
        :text="t('MESSAGES.LOADING.CHANGING_LANGUAGE')"
      />
    </Teleport>
  </span>
</template>

<script setup>
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import defaultAvatar from '@images/logo/logo-blue.png'
import { useI18n } from 'vue-i18n'
import iconHome from '@assets/images/icon_home_white.png'
import iconAccount from '@assets/images/icon_account.png'
import iconPersonal from '@assets/images/icon_person_white.png'
import iconAcademy from '@assets/images/icon_academy.png'
import iconLeaderboard from '@assets/images/icon_leaderboard_white.png'
import iconFaq from '@assets/images/icon_faq_white.png'
import iconPromotions from '@assets/images/icon_promotions.png'
import iconBills from '@assets/images/icon_bills_white.png'
import iconLogout from '@assets/images/icon_logout_white.png'
import iconFreeTrial from '@assets/images/icon_free-trial@2x.png'
import iconChat from '@/assets/images/icon_chat@2x.png'
import iconWalletBalance from '@assets/images/wallet-balance@2x.png'
import iconAffiliatee from '@assets/images/icon_affiliate_white@2x.png'
import iconAboutUs from '@assets/images/icon_about-us@2x.png'
import iconDownload from '@assets/images/icon_download@2x.png'
// import iconLanguage from '@assets/images/icon_language.png'
import { useRoute, useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import LogoutDialog from '@/components/common/LogoutDialog.vue'
import { watch, ref, computed, onMounted, onUnmounted, defineProps, defineEmits } from 'vue'
import { showToast } from 'vant'
import { SUPPORTED_LOCALES_NAME, SUPPORTED_LOCALES_MAP } from '@/constants/enums'
import { useLanguageSwitch } from '@/composables/useLanguageSwitch'
import LoadingMask from '@/components/common/LoadingMask.vue'
import Cookies from 'js-cookie'
import { useAuthStore } from '@/stores/auth-dialog'
import { resetAllStores } from '@/plugins/pinia-plugin-reset'
import { WalletFilled } from '@element-plus/icons-vue'
import { trackType6 } from '@/server/api/save-event-tracking-log'

const { checkIsLogin } = useAuthStore()

// 菜单类型枚举
const MenuType = {
  HOME: 'home',
  LANGUAGE: 'language',
  BILLING: 'billing',
  PERSONAL: 'personal',
  ACADEMY: 'academy',
  LEADERBOARD: 'leaderboard',
  FAQ: 'faq',
  CHAT: 'chat',
  FREE_TRIAL: 'free_trial',
  LOGOUT: 'logout',
  AFFILIATE: 'affiliate',
  ABOUT_US: 'about_us',
  DOWNLOAD: 'download'
}

// 路由名称到MenuType的映射
const RouteToMenuType = {
  [ROUTES.HOME]: MenuType.HOME,
  [ROUTES.HOME_MAIN]: MenuType.HOME,
  [ROUTES.MY_BILLING]: MenuType.BILLING,
  [ROUTES.ME_MAIN]: MenuType.PERSONAL,
  [ROUTES.LEADERBOARD]: MenuType.LEADERBOARD,
  [ROUTES.FAQ_MAIN]: MenuType.FAQ,
  [ROUTES.CHAT]: MenuType.CHAT,
  [ROUTES.FREE_TRIAL]: MenuType.FREE_TRIAL,
  [ROUTES.AFFILIATE]: MenuType.AFFILIATE,
  [ROUTES.ABOUT_US]: MenuType.ABOUT_US,
  [ROUTES.DOWNLOAD]: MenuType.DOWNLOAD
}

const router = useRouter()
const route = useRoute()
const { t, locale } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  isTabbarMenu: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const updateShow = value => {
  emit('update:modelValue', value)
}

const showLanguageMenu = ref(false)
const currentLocale = computed(() => locale.value)

// 根据当前路由计算激活的菜单项
const activeMenuItem = computed(() => {
  // 如果是语言菜单展开状态，返回LANGUAGE类型
  if (showLanguageMenu.value) {
    return MenuType.LANGUAGE
  }
  // 否则根据当前路由返回对应的菜单类型
  return RouteToMenuType[route.name] || null
})

const userStore = useCurrentUserInfoStore()

// 计算头像路径
const avatar = computed(() => {
  // return userStore.userInfo?.avatar || defaultAvatar
  return defaultAvatar
})

// 计算用户是否已认证
const isUserVerified = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === 3
})

// 计算钱包余额
const walletBalance = computed(() => {
  return userStore.userInfo?.walletBalance || 0
})

const { showLanguageLoadingMask, handleLanguageSelect, FLAGS } = useLanguageSwitch()

// 获取国旗图标
const getFlagIcon = code => {
  const mappedCode = SUPPORTED_LOCALES_MAP[code] || 'en-US'
  return FLAGS[mappedCode] || FLAGS['en-US']
}

// 切换语言
const changeLanguage = code => {
  // 直接设置语言切换标记，确保在调用handleLanguageSelect前就设置
  sessionStorage.setItem('language_switching', 'true')
  handleLanguageSelect(code)
  showLanguageMenu.value = false
}

// 获取当前语言的国旗图标
const currentLanguageFlag = computed(() => getFlagIcon(currentLocale.value))

let token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
const isLoggedIn = ref(false)

// 检查登录状态
const checkLoginStatus = () => {
  token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
  isLoggedIn.value = !!token
}

const menuList = computed(() => {
  const arr = [
    {
      icon: iconHome,
      text: t('MENU.HOME'),
      href: ROUTES.HOME,
      type: MenuType.HOME
    },
    {
      icon: currentLanguageFlag.value,
      text: t('MENU.LANGUAGE'),
      key: 'language',
      type: MenuType.LANGUAGE,
      bigIcon: true
    },
    {
      icon: iconAffiliatee,
      text: t('MENU.AFFILIATE'),
      href: ROUTES.AFFILIATE,
      type: MenuType.AFFILIATE
    },
    {
      icon: iconBills,
      text: t('MENU.BILLING'),
      href: ROUTES.MY_BILLING,
      type: MenuType.BILLING
    },
    {
      icon: iconPersonal,
      text: t('MENU.PERSONAL'),
      href: ROUTES.ME_MAIN,
      type: MenuType.PERSONAL,
      bigIcon: true
    },
    {
      icon: iconLeaderboard,
      text: t('MENU.LEADERBOARD'),
      href: ROUTES.LEADERBOARD,
      type: MenuType.LEADERBOARD
    },
    {
      icon: iconFaq,
      text: t('MENU.FAQ'),
      href: ROUTES.FAQ,
      type: MenuType.FAQ
    },
    {
      icon: iconAboutUs,
      text: t('MENU.ABOUT_US'),
      href: ROUTES.ABOUT_US,
      type: MenuType.ABOUT_US
    },
    {
      icon: iconDownload,
      text: t('MENU.DOWNLOAD'),
      href: ROUTES.DOWNLOAD,
      type: MenuType.DOWNLOAD
    }
  ]

  if (isLoggedIn) {
    arr.push({
      icon: iconLogout,
      text: t('MENU.LOGOUT'),
      key: 'logout',
      type: MenuType.LOGOUT
    })
  }
  return arr
})

const showLogout = ref(false)
const logoutLoading = ref(false)
const handleMenuClick = item => {
  if (item.key === 'logout') {
    showLogout.value = true
  } else if (item.key === 'academy') {
    showToast({
      message: t('HOME.ACCOUNTSIZE.TOAST'),
      position: 'middle'
    })
  } else if (item.key === 'language') {
    showLanguageMenu.value = !showLanguageMenu.value
  } else if ([MenuType.BILLING, MenuType.PERSONAL, MenuType.AFFILIATE].includes(item.type)) {
    if (!checkIsLogin()) {
      updateShow(false)
      return
    }

    // 添加affiliate菜单埋点
    if (item.type === MenuType.AFFILIATE) {
      trackType6._trackAffiliate()
    }

    router.push({ name: item.href })
  } else {
    router.push({ name: item.href })
  }
}

const handleLogout = async () => {
  logoutLoading.value = true
  try {
    await userStore.logout()
    // 重置所有 store
    resetAllStores()
    router.push({ name: ROUTES.LOGIN })
  } finally {
    logoutLoading.value = false
    showLogout.value = false
  }
}

// 处理头像点击，也需要设置激活菜单项
const handleAvatarClick = () => {
  activeMenuItem.value = MenuType.PERSONAL
  router.push({ name: ROUTES.ME_MAIN })
}

const handleVerifyClick = () => {
  // 添加验证点位埋点
  trackType6._trackVerify()

  router.push({ name: ROUTES.PERSONAL_CENTER })
}

watch(route, () => {
  updateShow(false)
  showLanguageMenu.value = false
})

// 检查语言代码是否匹配
const isLocaleMatch = (code1, code2) => {
  return SUPPORTED_LOCALES_MAP[code1] === SUPPORTED_LOCALES_MAP[code2]
}

// 添加事件监听器来打开菜单
onMounted(async () => {
  document.addEventListener('open-page-menu', () => {
    updateShow(true)
  })
  const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
  token && (await userStore.getUserInfo())
})

// 监听菜单打开状态，当菜单打开时重新获取用户信息
watch(
  () => props.modelValue,
  async (newValue, oldValue) => {
    checkLoginStatus()
    // 只有当菜单从关闭变为打开时
    if (newValue && !oldValue) {
      if (token) {
        // 有 token，获取用户信息
        await userStore.getUserInfo()
      } else {
        userStore.$reset()
      }
    }
  }
)

onUnmounted(() => {
  document.removeEventListener('open-page-menu', () => {
    updateShow(true)
  })
})
</script>

<style lang="scss" scoped>
.icon-btn {
  width: 40px;
  cursor: pointer;

  &.small {
    width: 22px;
  }
}

.page-left-layout {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2200;
  width: 100%;
  height: 100%;
  background: rgb(0 0 0 / 70%);
  backdrop-filter: blur(16.32px);
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .layout-container {
    position: relative;
    width: 80%;
    height: 100%;
    opacity: 1;
    background-color: #0e1117;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    scroll-behavior: auto;
    padding-bottom: calc(env(safe-area-inset-bottom) + 65px);

    .layout-content {
      width: 100%;
      min-height: 100%;
      padding: 60px 0 0;

      .avatar-container {
        position: relative;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        margin-left: 30px;
        margin-bottom: 20px;
      }

      .avatar {
        width: 50px;
        height: 50px;

        // padding: 8px 8px 6px;
        // border-radius: 50%;
        // background-color: #fff;
      }

      .verify-badge {
        /* 自动布局 */
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 24px;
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
        margin-left: 10px;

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
          background-color: #ccffda;
          color: #009303;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }

      .wallet-balance-container {
        width: 250px;
        margin-top: 15px;
      }

      .wallet-balance {
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .wallet-label {
        color: #fff;
        font-size: 14px;
        font-weight: bold;
      }

      .balance-amount {
        display: flex;
        align-items: center;
        color: $primary-color;
        font-size: 14px;
        font-weight: bold;
      }

      .wallet-icon {
        width: 16px;
        height: 15px;
        margin-right: 8px;
      }

      .menu-item {
        position: relative;
        z-index: 1;
        min-height: 46px;

        &.has-submenu {
          margin-bottom: 0;
        }

        .menu-item-main {
          position: relative;
          display: flex;
          align-items: center;
          height: 46px;
          margin: 0;
          padding: 0 30px;
          color: #fff;
          font-size: 16px;
          line-height: 22px;
          cursor: pointer;

          &.active {
            background: rgb(255 255 255 / 4%);
          }

          .icon {
            width: 16px;
            margin-right: 19px;

            &.big {
              width: 18px;
            }
          }

          .arrow {
            position: absolute;
            right: 20px;
          }
        }
      }
    }

    .logo {
      position: absolute;
      bottom: 0;
      left: 25px;
      z-index: 0;
      width: 130px;
      object-fit: contain;
    }

    .fold-icon {
      position: absolute;
      top: 24px;
      right: 20px;
      width: 18px;
    }
  }
}

.language-submenu {
  padding: 8px 0;
  background: rgb(0 0 0 / 4%);

  .language-item {
    position: relative;
    display: flex;
    align-items: center;
    padding: 12px 30px;
    color: $text-white-0;

    // background: rgb(0 0 0 / 4%);
    font-size: 16px;
    cursor: pointer;
    transition: background-color 0.3s;

    &:hover {
      background: rgb(0 0 0 / 5%);
    }

    &.active {
      color: $primary-color;
    }

    .flag-icon {
      width: 18px;
      height: 18px;
      margin-right: 20px;
      border-radius: 50%;
      object-fit: cover;
    }

    .check-icon {
      position: absolute;
      right: 18px;
      color: $primary-color;
    }
  }
}
</style>
