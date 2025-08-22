<template>
  <div class="prop-trader-con">
    <div class="prop-trader-menu">
      <div class="logo-con" @click="handleGo(ROUTES.PC.HOME)">
        <img class="logo" src="@/assets/images/logo/logo-text-gradient.png" alt="" />
      </div>
      <div class="menu-con">
        <el-menu
          class="el-menu-vertical-demo"
          backgroundColor="transparent"
          textColor="#fff"
          activeTextColor="#3b76ec"
          :popper-offset="0"
          style="border-right: none"
          :default-active="currentRoute"
          @select="handleGo"
        >
          <template v-for="item in menuList" :key="item.value">
            <el-menu-item v-if="!item.children?.length" :index="item.value">
              <img v-if="item.isImg" :src="item.icon" class="menu-img-icon" />
              <el-icon v-else><component :is="item.icon" /></el-icon>
              <template #title>{{ item.label }}</template>
            </el-menu-item>

            <el-sub-menu v-else :index="item.value">
              <template #title>
                <img v-if="item.isImg" :src="item.icon" class="menu-img-icon" />
                <el-icon v-else><component :is="item.icon" /></el-icon>
                <span>{{ item.label }}</span>
              </template>
              <el-menu-item v-for="child in item.children" :key="child.value" :index="child.value">
                <template #title>{{ child.label }}</template>
              </el-menu-item>
            </el-sub-menu>
          </template>
        </el-menu>
      </div>
    </div>
    <div class="prop-trader-content">
      <div class="prop-trader-header">
        <div class="wallet-item">
          <div>${{ walletBalance ?? 0 }}</div>
          <div class="label-item">{{ t('COMMON.WALLET_BALANCE') }}</div>
        </div>
        <TheLanguage />
        <div
          v-el-loading="{
            show: logoutLoading,
            background: 'rgba(0, 0, 0, 0.7)'
          }"
          style="min-height: unset !important"
        >
          <el-dropdown popper-class="avatar-dropdown-popper-2" @command="handleCommand">
            <div class="avatar-dropdown">
              <div class="avatar-con">
                <!-- <img class="avatar" :src="avatar" alt="" /> -->
                <img class="avatar" src="@/assets/images/logo/logo-blue.png" alt="" />
                <div class="user-info">
                  <div>{{ userStore.userInfo?.username || '--' }}</div>
                  <div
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
                      isUserVerified ? $t('COMMON.VERIFIED') : $t('COMMON.VERIFY')
                    }}</span>
                  </div>
                </div>
              </div>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="verify" class="language-dropdown-item">
                  <el-icon><UserFilled /></el-icon>{{ $t('PC.VERIFY.VERIFY') }}
                </el-dropdown-item>
                <el-dropdown-item command="logout" divided class="language-dropdown-item">
                  <el-icon><SwitchButton /></el-icon>{{ $t('MENU.LOGOUT') }}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
      <div class="prop-trader-main">
        <router-view />
      </div>
    </div>
  </div>
  <UserVerify />
  <AuthForm />
  <!-- 新手指引 -->
  <GuideItem />
</template>

<script setup>
import Cookies from 'js-cookie'
import { useInfoStore } from '@/stores/get-info'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { ROUTES } from '@/constants/routes'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { SwitchButton } from '@element-plus/icons-vue'
import defaultAvatar from '@images/avatar.png'
import { useLanguageSwitch } from '@/composables/useLanguageSwitch'
import { SUPPORTED_LOCALES_NAME, SUPPORTED_LOCALES_MAP } from '@/constants/enums'
import { resetAllStores } from '@/plugins/pinia-plugin-reset'
import {
  House,
  Menu,
  Coin,
  Shop,
  Histogram,
  Wallet,
  UserFilled,
  CollectionTag,
  WalletFilled,
  Share
} from '@element-plus/icons-vue'
import UserVerify from './components/UserVerify/index.vue'
import AuthForm from './components/UserVerify/AuthForm/index.vue'
import { useUserVerifyStore } from '@/stores/user-verify'
import TheLanguage from '@/components/layout/TheLanguage.vue'
import { trackType6 } from '@/server/api/save-event-tracking-log'
import GuideItem from './components/Guide/index.vue'

const { t, locale } = useI18n()

const menuList = ref([
  {
    icon: House,
    value: ROUTES.PC.PROP_TRADER_HOME,
    label: t('PC.MENU.HOME')
  },
  {
    icon: Menu,
    value: ROUTES.PC.ACCOUNTS_OVERVIEW,
    label: t('PC.MENU.ACCOUNT')
  },
  {
    icon: Coin,
    value: ROUTES.PC.PROP_TRADER_PAY_OUT,
    label: t('PC.MENU.PAY_OUT')
  },
  {
    icon: Shop,
    value: ROUTES.PC.PROP_TRADER_BILLING,
    label: t('PC.MENU.BILLING')
  },
  {
    icon: Histogram,
    value: ROUTES.PC.PROP_TRADER_LEADERBOARD,
    label: t('PC.MENU.LEADERBOARD')
  },
  {
    icon: Wallet,
    value: ROUTES.PC.COUPON,
    label: t('PC.MENU.COUPON')
  },
  {
    icon: WalletFilled,
    value: ROUTES.PC.FUND,
    label: t('PC.MENU.FUND'),
    children: [
      {
        value: ROUTES.PC.FUND_DEPOSIT,
        label: t('PC.MENU.FUND_DEPOSIT')
      },
      {
        value: ROUTES.PC.FUND_WITHDRAW,
        label: t('PC.MENU.FUND_WITHDRAW')
      },
      {
        value: ROUTES.PC.FUND_TRANSACTION,
        label: t('PC.MENU.FUND_TRANSACTION')
      }
    ]
  },
  {
    icon: Share,
    // icon: iconAffiliatee,
    // isImg: true,
    value: ROUTES.PC.PROP_TRADER_AFFILIATE,
    label: t('PC.MENU.AFFILIATE')
  },
  {
    icon: UserFilled,
    value: ROUTES.PC.PROP_TRADER_INFO_PC,
    label: t('PC.MENU.INFO')
  },
  {
    icon: CollectionTag,
    value: ROUTES.PC.PROP_TRADER_SUPPORT_PC,
    label: t('PC.MENU.SUPPORT'),
    children: [
      {
        value: ROUTES.PC.CONTACT_US,
        label: t('PC.MENU.CONTACT_US')
      },
      {
        value: ROUTES.PC.MY_TICKETS,
        label: t('PC.MENU.MY_TICKETS')
      }
    ]
  }
])

const infoStore = useInfoStore()
const userStore = useCurrentUserInfoStore()
const userVerifyStore = useUserVerifyStore()
const { handleLanguageSelect, FLAGS } = useLanguageSwitch()

// 计算头像路径
const avatar = computed(() => {
  return userStore.userInfo?.avatar || defaultAvatar
})

// 计算用户是否已认证
const isUserVerified = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === 3
})

// 语言
const currentLocale = computed(() => locale.value)
const currentLocaleName = computed(
  () => SUPPORTED_LOCALES_NAME[SUPPORTED_LOCALES_MAP[currentLocale.value]]
)

// 检查语言代码是否匹配
const isLocaleMatch = (code1, code2) => {
  return SUPPORTED_LOCALES_MAP[code1] === SUPPORTED_LOCALES_MAP[code2]
}

// 获取国旗图标
const getFlagIcon = code => {
  const mappedCode = SUPPORTED_LOCALES_MAP[code] || 'en-US'
  return FLAGS[mappedCode] || FLAGS['en-US']
}

const handleVerifyClick = () => {
  router.push({ name: ROUTES.PERSONAL_CENTER })
}

// 计算钱包余额
const walletBalance = computed(() => {
  return userStore.userInfo?.walletBalance || 0
})

const router = useRouter()
const route = useRoute()

const currentRoute = computed(() => route.name)

const logoutLoading = ref(false)
const handleLogout = async () => {
  logoutLoading.value = true
  try {
    await userStore.logout()
    // 重置所有 store
    resetAllStores()
    Cookies.remove('VEBSON_PROP_TRADER_TOKEN')
    router.push({ name: ROUTES.PC.HOME })
  } finally {
    logoutLoading.value = false
  }
}

const handleCommand = command => {
  switch (command) {
    case 'verify':
      // 添加验证点位埋点
      trackType6._trackVerify()
      userVerifyStore.open = true
      break
    case 'logout':
      handleLogout()
      break
    case 'propTrader':
      router.push({ name: ROUTES.PC.ACCOUNTS_OVERVIEW })
      break
  }
}

const handleLanguageCommand = code => {
  // 直接设置语言切换标记，确保在调用handleLanguageSelect前就设置
  sessionStorage.setItem('language_switching', 'true')
  handleLanguageSelect(code)
}

const handleGo = name => {
  // 路由与埋点方法的映射表
  const routeTrackingMap = {
    [ROUTES.PC.PROP_TRADER_HOME]: trackType6._trackHome,
    [ROUTES.PC.ACCOUNTS_OVERVIEW]: trackType6._trackAccounts,
    [ROUTES.PC.PROP_TRADER_PAY_OUT]: trackType6._trackPayout,
    [ROUTES.PC.PROP_TRADER_BILLING]: trackType6._trackBilling,
    [ROUTES.PC.PROP_TRADER_LEADERBOARD]: trackType6._trackLeaderboard,
    [ROUTES.PC.COUPON]: trackType6._trackCoupons,
    [ROUTES.PC.FUND_DEPOSIT]: trackType6._trackFundDeposit,
    [ROUTES.PC.PROP_TRADER_AFFILIATE]: trackType6._trackAffiliate
  }
  // 根据路由名称调用对应的埋点方法
  const trackingMethod = routeTrackingMap[name]
  if (trackingMethod) {
    trackingMethod()
  }

  router.push({ name })
}

onMounted(() => {
  userStore.getUserInfo()
  infoStore.getInfo()
})
</script>

<style lang="scss" scoped>
$menu-width: 250px;
$header-height: 60px;

.prop-trader-con {
  display: flex;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  color: #fff;

  .prop-trader-menu {
    width: $menu-width;
    min-width: $menu-width;

    // background: linear-gradient(180deg, #043f4a 0%, #013a44 100%);
    background: $bg-dark-12;
    color: #fff;

    .logo-con {
      display: flex;
      justify-content: center;
      align-items: center;
      height: $header-height;
      cursor: pointer;

      .logo {
        height: 36px;
      }
    }

    .menu-con {
      padding: 15px;

      .menu-item {
        display: flex;
        align-items: center;
        height: 48px;
        padding: 0 20px;
        color: #fff9;
        font-size: 14px;
        border-radius: 48px;
        cursor: pointer;
        transition: all 0.3s;

        &:hover {
          color: #fff;
        }

        &.is-actived {
          background: linear-gradient(90deg, #1d4752, rgb(29 71 82 / 0%));
          color: #fff;
          font-weight: 700;
        }
      }

      .menu-img-icon {
        width: 16px;
        height: 16px;
        margin-right: 10px;
      }
    }
  }

  .prop-trader-content {
    flex: 1;
    width: calc(100vw - $menu-width);

    .prop-trader-header {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      height: $header-height;
      padding: 0 15px;
      border-bottom: 1px solid rgb(5 5 5 / 6%);
      background-color: $bg-dark-12;

      .wallet-item {
        font-size: 12px;
        margin-right: 20px;
        text-align: center;

        .label-item {
          color: #97a3ba;
        }
      }

      .locale-con {
        margin-right: 20px;
        outline: none;
        color: #fff;
        cursor: pointer;
      }

      .avatar-dropdown {
        display: flex;
        align-items: flex-end;
        gap: 12px;
        outline: none;

        .avatar-con {
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          padding: 10px;

          .avatar {
            width: 35px;
            height: 35px;
            object-fit: contain;
          }

          .user-info {
            color: #fff;
            font-size: 12px;
            padding-left: 5px;

            .verify-badge {
              /* 自动布局 */
              display: flex;
              justify-content: center;
              align-items: center;
              width: 100%;
              padding: 0 12px;
              background: #ffdcdd;
              color: #f90000;
              font-size: 12px;
              font-weight: 600;
              text-align: center;
              min-width: 60px;
              min-height: 24px;
              background-color: #ffdcdd;
              border-radius: 4px;
              opacity: 1;
              box-sizing: border-box;
              border: 1px solid rgb(255 0 0 / 37%);
              line-height: 1;
              letter-spacing: 0.35px;
              transform: scale(0.8) translate(-10%, 10%);

              .verify-text {
                height: 100%;
                line-height: 1;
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
          }
        }

        .avatar-icon {
          color: #fff;
          font-size: 18px;
        }
      }
    }

    .prop-trader-main {
      flex: 1;
      width: 100%;
      height: calc(100% - $header-height);
      overflow: auto;

      .auth-con {
        padding: 20px 20px 0;
      }
    }
  }
}
</style>

<style lang="scss">
.avatar-dropdown-popper-2 {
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
</style>
