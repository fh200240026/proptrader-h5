<template>
  <div class="prop-trader-con">
    <div class="prop-trader-menu">
      <div class="logo-con" @click="handleGo(ROUTES.PC.HOME)">
        <img class="logo" src="/logo_white_height_auto.png" alt="" />
      </div>
      <div class="menu-con">
        <div
          v-for="item in menuList"
          :key="item.value"
          :class="['menu-item', { 'is-actived': currentRoute === item.value }]"
          @click="handleGo(item.value)"
        >
          {{ item.label }}
        </div>
      </div>
    </div>
    <div class="prop-trader-content">
      <div class="prop-trader-header">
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
        <div v-loading="logoutLoading">
          <el-dropdown popper-class="avatar-dropdown-popper" @command="handleCommand">
            <div class="avatar-dropdown">
              <div class="avatar-con">
                <img class="avatar" :src="avatar" alt="" />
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
                <el-dropdown-item command="logout" class="dropdown-item">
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
</template>

<script setup>
import Cookies from 'js-cookie'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { ROUTES } from '@/constants/routes'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { SwitchButton } from '@element-plus/icons-vue'
import defaultAvatar from '@images/avatar.png'
import { useLanguageSwitch } from '@/composables/useLanguageSwitch'
import { SUPPORTED_LOCALES_NAME, SUPPORTED_LOCALES_MAP } from '@/constants/enums'
import { resetAllStores } from '@/plugins/pinia-plugin-reset'

const { t, locale } = useI18n()

const menuList = ref([
  {
    value: ROUTES.PC.PROP_TRADER_HOME,
    label: t('PC.MENU.HOME')
  },
  {
    value: ROUTES.PC.ACCOUNTS_OVERVIEW,
    label: t('PC.MENU.ACCOUNT')
  },
  {
    value: ROUTES.PC.PROP_TRADER_HOME,
    label: t('PC.MENU.SETTLEMENT')
  },
  {
    value: ROUTES.PC.PROP_TRADER_HOME,
    label: t('PC.MENU.CHARGE')
  },
  {
    value: ROUTES.PC.PROP_TRADER_HOME,
    label: t('PC.MENU.LEADERBOARD')
  },
  {
    value: ROUTES.PC.PROP_TRADER_HOME,
    label: t('PC.MENU.COUPON')
  }
])

const userStore = useCurrentUserInfoStore()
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

const handleVerifyClick = () => {
  router.push({ name: ROUTES.PERSONAL_CENTER })
}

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
    router.push({ name: ROUTES.LOGIN })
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
  router.push({ name })
}

onMounted(() => {
  userStore.getUserInfo()
})
</script>

<style lang="scss" scoped>
$menu-width: 250px;
$header-height: 60px;
.prop-trader-con {
  width: 100vw;
  height: 100vh;
  display: flex;
  background-color: #f5f5f5;
  .prop-trader-menu {
    width: $menu-width;
    min-width: $menu-width;
    background: linear-gradient(180deg, #043f4a 0%, #013a44 100%);
    color: #fff;
    .logo-con {
      height: $header-height;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      .logo {
        height: 70%;
      }
    }
    .menu-con {
      padding: 15px;
      .menu-item {
        height: 48px;
        padding: 0 20px;
        display: flex;
        align-items: center;
        border-radius: 48px;
        cursor: pointer;
        transition: all 0.3s;
        font-size: 14px;
        color: #fff9;
        &:hover {
          color: #fff;
        }
        &.is-actived {
          color: #fff;
          font-weight: 700;
          background: linear-gradient(90deg, #1d4752, rgba(29, 71, 82, 0));
        }
      }
    }
  }
  .prop-trader-content {
    width: calc(100vw - $menu-width);
    flex: 1;
    .prop-trader-header {
      height: $header-height;
      border-bottom: 1px solid rgba(5, 5, 5, 0.06);
      background-color: #fff;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 15px;

      .locale-con {
        margin-right: 20px;
        outline: none;
        color: #333;
        cursor: pointer;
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
            height: 40px;
          }
          .user-info {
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
                background-color: rgba(#ccffda, 0.4);
                color: #009303;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              }
            }
          }
        }
        .avatar-icon {
          font-size: 18px;
          color: #fff;
        }
      }
    }
    .prop-trader-main {
      width: 100%;
      height: calc(100% - $header-height);
      flex: 1;
      overflow: auto;
    }
  }
}

.avatar-dropdown-popper {
  .dropdown-item {
    display: flex;
    align-items: center;
    gap: 6px;
    .flag-icon {
      margin-right: 5px;
    }
    .check-icon {
      margin-left: 15px;
    }
  }
}
</style>
