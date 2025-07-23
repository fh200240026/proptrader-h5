<template>
  <div class="me-main" ref="keepScrollWrapper">
    <!-- 顶部用户信息 -->
    <div class="header">
      <page-menu class="mr-8" v-model="menuShow" />
      <div class="user-info" @click="handleUserInfo">
        <van-image class="avatar" :src="avatar" />
        <span class="username">{{ userStore.userInfo?.username }}</span>
      </div>
      <van-button
        size="small"
        class="check-btn"
        :loading="checkLoading"
        @click="handleCheck"
        v-if="isSupportedCheckLanguage"
      >
        {{ t('ME.BUTTONS.MY_INFORMATION') }}
      </van-button>
      <!-- <van-button
        size="small"
        class="logout-btn"
        :loading="logoutLoading"
        @click="showLogoutDialog"
      >
        {{ t('ME.BUTTONS.LOGOUT') }}
      </van-button> -->
    </div>

    <!-- 钱包卡片 -->
    <wallet-card />

    <!-- 快捷操作 -->
    <quick-actions />

    <!-- 提现区域 -->
    <payout-section />

    <!-- 提现通知 -->
    <!-- <notice-bar :messages="payoutMessages" class="notice-bar" /> -->

    <!-- 交易记录列表 -->
    <transaction-list :transactions="transactions" />

    <!-- Details 按钮 -->
    <van-button class="details-btn" @click="handleDetails">{{
      t('ME.BUTTONS.DETAILS')
    }}</van-button>

    <!-- 退出确认弹窗 -->
    <logout-dialog v-model="showLogout" @confirm="handleLogout" />
  </div>
</template>

<script setup name="MeMain">
import { ref, onMounted, computed, onActivated, onDeactivated } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { useInfoStore } from '@/stores/get-info'
// import { usePayoutAmountListStore } from '@/stores/get-payout-amount-list'
import { ROUTES } from '@/constants/routes'
import { SUPPORTED_LOCALES_MAP } from '@/constants/enums'
import PageMenu from '@/components/common/PageMenu.vue'
import NoticeBar from '@/components/common/NoticeBar.vue'
import LogoutDialog from '@/components/common/LogoutDialog.vue'
import WalletCard from './components/WalletCard.vue'
import QuickActions from './components/QuickActions.vue'
import PayoutSection from './components/PayoutSection.vue'
import TransactionList from './components/TransactionList.vue'
import defaultAvatar from '@images/logo/logo-blue.png'
import { useKeepScroll } from '@/composables/useKeepScroll'

const router = useRouter()
const userStore = useCurrentUserInfoStore()
const infoStore = useInfoStore()
// const payoutAmountStore = usePayoutAmountListStore()
const { t, locale } = useI18n()
const { keepScrollWrapper } = useKeepScroll()
const checkLoading = ref(false)
const logoutLoading = ref(false)
const showLogout = ref(false)
let isFirstMount = true
const menuShow = ref(false)

const transactions = ref([
  {
    login: '729184',
    type: 'Award',
    amount: 450,
    state: 'Success',
    createTime: '2024-10-22 08:52:27'
  }
])

// 判断当前语言是否支持Check按钮功能
const isSupportedCheckLanguage = computed(() => {
  // const currentLocale = SUPPORTED_LOCALES_MAP[locale.value] || locale.value
  // // 扩展支持的语言列表
  // return ['en-US', 'zh-CN' /* 其他支持的语言 */].includes(currentLocale)

  return true
})

// 计算头像路径
const avatar = computed(() => {
  // return userStore.userInfo?.avatar || defaultAvatar
  return defaultAvatar
})

// 计算提现通知消息
const payoutMessages = computed(() => {
  return payoutAmountStore.formatPayoutMessages()
})

// 获取用户数据
const fetchUserData = async () => {
  try {
    await Promise.all([
      userStore.getUserInfo(),
      infoStore.getInfo()
      // payoutAmountStore.fetchPayoutAmountList()
    ])
  } catch (error) {
    console.error('Failed to fetch user data:', error)
  }
}

// 初始化
const initializeComponent = async () => {
  if (isFirstMount) {
    await fetchUserData()
    isFirstMount = false
  }
}

onMounted(() => {
  console.log('MeMain onMounted - isFirstMount:', isFirstMount)
  initializeComponent()
})

onActivated(() => {
  console.log('MeMain onActivated - isFirstMount:', isFirstMount)
  // 只有非首次加载时才重新获取数据
  if (!isFirstMount) {
    fetchUserData()
  }
})

onDeactivated(() => {
  console.log('MeMain onDeactivated')
  // 重置 loading 状态
  checkLoading.value = false
  logoutLoading.value = false
})

const handleCheck = async () => {
  checkLoading.value = true
  try {
    handleUserInfo()
    // TODO: 实现check逻辑
  } finally {
    checkLoading.value = false
  }
}

const showLogoutDialog = () => {
  showLogout.value = true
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

const handleDetails = () => {
  router.push({ name: ROUTES.PAYOUT_DETAIL })
}

const handleUserInfo = () => {
  router.push({ name: ROUTES.PERSONAL_CENTER })
}
</script>

<style lang="scss" scoped>
.me-main {
  height: 100%;
  padding: 20px;
  padding-top: calc(env(safe-area-inset-top) + 20px);
  background: $bg-dark-1;

  // background: linear-gradient(180deg, #003640 37%, #074854 100%);
  overflow: hidden auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .mr-8 {
    margin-right: 8px;
  }

  .header {
    position: relative;
    display: flex;
    align-items: center;
    width: 100vw;
    height: 48px;
    margin: -20px -20px 25px;
    padding: 12px 20px;

    // background: #003640;
    background: $bg-dark-1;

    .user-info {
      display: flex;
      align-items: center;
      gap: 8px;

      &:active {
        opacity: 0.9;

        .username {
          color: $primary-color;
        }
      }

      .avatar {
        width: 35px;
        height: 35px;

        // padding: 6px 6px 4px;
        // border-radius: 50%;
        // background-color: #fff;
      }

      .username {
        min-width: 110px;
        max-width: 180px;
        color: $text-gray-2;
        font-size: 14px;
        line-height: 16px;
      }
    }

    .check-btn {
      position: absolute;
      right: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 24px;
      padding: 0 10px;
      background: transparent;
      color: $primary-color;
      font-size: 12px;
      min-width: 56px;
      margin-left: 8px;
      line-height: 14px;
      border: 1px solid $primary-color;
      border-radius: 6px;

      &:active {
        opacity: 0.9;
      }
    }

    .logout-btn {
      position: absolute;
      right: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 24px;
      padding: 0 17px;
      background: $bg-white-0;
      color: $primary-color;
      font-size: 12px;
      min-width: 56px;
      margin-left: 8px;
      line-height: 14px;
      border: 0.5px solid $primary-color;
      border-radius: 6px;
    }
  }

  .notice-bar {
    margin: 25px 0;
  }

  .details-btn {
    display: block;
    width: 200px;
    height: 44px;
    margin: 20px auto;
    background: $primary-color;
    color: $text-white-0;
    font-size: $font-size-medium;
    border: none;
    border-radius: 10px;
  }
}
</style>
