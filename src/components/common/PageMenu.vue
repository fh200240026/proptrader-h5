<template>
  <span>
    <img
      @click="menuShow = true"
      class="icon-btn small"
      src="@/assets/images/icon_menu.png"
      alt=""
    />
    <Teleport to="body">
      <div class="page-left-layout" v-show="menuShow" @click="menuShow = false">
        <div class="layout-container" @click.stop>
          <div class="layout-content">
            <van-image class="avatar" :src="avatar" @click="handleAvatarClick" />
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
                  color="#333"
                  size="14"
                />
                <van-icon
                  v-else-if="item.key === 'language'"
                  class="arrow"
                  name="arrow-up"
                  color="#333"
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
                    <van-icon name="success" color="#F15B44" size="18" />
                  </span>
                </div>
              </div>
            </div>

            <!-- 其他菜单项 -->
          </div>
          <!-- <img class="logo" src="@/assets/images/logo/logo_color.png" alt="" /> -->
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
import defaultAvatar from '@images/avatar.png'
import { useI18n } from 'vue-i18n'
import iconHome from '@assets/images/icon_home.png'
import iconAccount from '@assets/images/icon_account.png'
import iconPersonal from '@assets/images/icon_person.png'
import iconAcademy from '@assets/images/icon_academy.png'
import iconLeaderboard from '@assets/images/icon_leaderboard.png'
import iconFaq from '@assets/images/icon_faq.png'
import iconPromotions from '@assets/images/icon_promotions.png'
import iconBills from '@assets/images/icon_bills.png'
import iconLogout from '@assets/images/icon_logout.png'
// import iconLanguage from '@assets/images/icon_language.png'
import { useRoute, useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import LogoutDialog from '@/components/common/LogoutDialog.vue'
import { watch, ref, computed } from 'vue'
import { showToast } from 'vant'
import { SUPPORTED_LOCALES_NAME } from '@/constants/enums'
import { useLanguageSwitch } from '@/composables/useLanguageSwitch'
import LoadingMask from '@/components/common/LoadingMask.vue'

// 导入所有国旗图片
import flagZhCN from '@/assets/images/flags/zh-CN@2x.png'
import flagEnUK from '@/assets/images/flags/en-UK@2x.png'
import flagHiIN from '@/assets/images/flags/hi-IN@2x.png'
import flagMsMY from '@/assets/images/flags/ms-MY@2x.png'
import flagThTH from '@/assets/images/flags/th-TH@2x.png'
import flagUrPK from '@/assets/images/flags/ur-PK@2x.png'
import flagViVN from '@/assets/images/flags/vi-VN@2x.png'

// 国旗图片映射
const FLAGS = {
  en: flagEnUK,
  zh: flagZhCN,
  hi: flagHiIN,
  ms: flagMsMY,
  th: flagThTH,
  ur: flagUrPK,
  vi: flagViVN,
  'zh-CN': flagZhCN,
  'hi-IN': flagHiIN,
  'ms-MY': flagMsMY,
  'th-TH': flagThTH,
  'ur-PK': flagUrPK,
  'vi-VN': flagViVN,
  'en-US': flagEnUK
}

// 菜单类型枚举
const MenuType = {
  HOME: 'home',
  LANGUAGE: 'language',
  BILLING: 'billing',
  PERSONAL: 'personal',
  ACADEMY: 'academy',
  LEADERBOARD: 'leaderboard',
  FAQ: 'faq',
  LOGOUT: 'logout'
}

// 路由名称到MenuType的映射
const RouteToMenuType = {
  [ROUTES.HOME]: MenuType.HOME,
  [ROUTES.HOME_MAIN]: MenuType.HOME,
  [ROUTES.MY_BILLING]: MenuType.BILLING,
  [ROUTES.ME_MAIN]: MenuType.PERSONAL,
  [ROUTES.LEADERBOARD]: MenuType.LEADERBOARD,
  [ROUTES.FAQ_MAIN]: MenuType.FAQ
}

const router = useRouter()
const route = useRoute()
const { t, locale } = useI18n()

const menuShow = ref(false)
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
  return userStore.userInfo?.avatar || defaultAvatar
})

// 获取国旗图标
const getFlagIcon = code => {
  const mappedCode = LOCALE_MAPPING[code] || 'zh-CN'
  return FLAGS[mappedCode] || FLAGS['zh-CN']
}

const { showLanguageLoadingMask, handleLanguageSelect } = useLanguageSwitch()

// 切换语言
const changeLanguage = code => {
  handleLanguageSelect(code)
  showLanguageMenu.value = false
}

// 获取当前语言的国旗图标
const currentLanguageFlag = computed(() => getFlagIcon(currentLocale.value))

const menuList = computed(() => [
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
    icon: iconBills,
    text: t('MENU.BILLING'),
    href: ROUTES.MY_BILLING,
    type: MenuType.BILLING
  },
  // {
  //   icon: iconAccount,
  //   text: t('MENU.ACCOUNT'),
  //   href: ROUTES.ACCOUNT_MAIN,
  //   bigIcon: true
  // },
  {
    icon: iconPersonal,
    text: t('MENU.PERSONAL'),
    href: ROUTES.ME_MAIN,
    type: MenuType.PERSONAL,
    bigIcon: true
  },
  {
    icon: iconAcademy,
    text: t('MENU.ACADEMY'),
    key: 'academy',
    type: MenuType.ACADEMY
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
    href: ROUTES.FAQ_MAIN,
    type: MenuType.FAQ
  },
  // {
  //   icon: iconPromotions,
  //   text: t('MENU.PROMOTIONS'),
  //   href: ROUTES.PROMOTIONS
  // },
  {
    icon: iconLogout,
    text: t('MENU.LOGOUT'),
    key: 'logout',
    type: MenuType.LOGOUT
  }
])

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
  } else {
    router.push({ name: item.href })
  }
}

const handleLogout = async () => {
  logoutLoading.value = true
  try {
    await userStore.logout()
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

watch(route, () => {
  menuShow.value = false
  showLanguageMenu.value = false
})

// 语言代码映射关系
const LOCALE_MAPPING = {
  en: 'en-US',
  'en-US': 'en-US',
  zh: 'zh-CN',
  'zh-CN': 'zh-CN',
  hi: 'hi-IN',
  'hi-IN': 'hi-IN',
  ms: 'ms-MY',
  'ms-MY': 'ms-MY',
  th: 'th-TH',
  'th-TH': 'th-TH',
  ur: 'ur-PK',
  'ur-PK': 'ur-PK',
  vi: 'vi-VN',
  'vi-VN': 'vi-VN'
}

// 检查语言代码是否匹配
const isLocaleMatch = (code1, code2) => {
  return LOCALE_MAPPING[code1] === LOCALE_MAPPING[code2]
}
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
  z-index: 999;
  width: 100%;
  height: 100%;
  background: rgb(0 0 0 / 70%);
  backdrop-filter: blur(16.32px);

  .layout-container {
    width: 80%;
    height: 100%;
    opacity: 1;
    background-color: #fff;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    scroll-behavior: auto;
    padding-bottom: calc(env(safe-area-inset-bottom) + 65px);

    .layout-content {
      width: 100%;
      min-height: 100%;
      padding: 70px 0 0;
      background: linear-gradient(
        212deg,
        rgb(227 245 129 / 30%) -2%,
        rgb(170 249 253 / 30%) 25%,
        rgb(255 255 255 / 30%) 81%
      );

      .avatar {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        margin-bottom: 32px;
        margin-left: 30px;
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
          font-size: 16px;
          line-height: 22px;
          cursor: pointer;

          &.active {
            background: rgb(0 0 0 / 4%);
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

    // background: rgb(0 0 0 / 4%);
    font-size: 16px;
    cursor: pointer;
    transition: background-color 0.3s;

    &:hover {
      background: rgb(0 0 0 / 5%);
    }

    &.active {
      color: var(--primary-color);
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
      color: var(--primary-color);
    }
  }
}
</style>
