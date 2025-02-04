<template>
  <div class="page-header-bar">
    <img
      @click="menuShow = true"
      class="icon-btn small"
      src="@/assets/images/icon_menu.png"
      alt=""
    />
    <span>
      <img class="icon-btn" src="@/assets/images/icon_chat.png" alt="" @click="handleChat" />
      <!-- <img class="icon-btn" src="@/assets/images/icon_notice.png" alt="" /> -->
    </span>
  </div>
  <div class="page-left-layout" v-show="menuShow" @click="menuShow = false">
    <div class="layout-container" @click.stop>
      <div class="layout-content">
        <van-image class="avatar" :src="avatar" />
        <div v-for="item in menuList" class="menu-item" @click="handleMenuClick(item)">
          <img class="icon" :src="item.icon" alt="" />
          <span>{{ item.text }}</span>
        </div>
      </div>
      <img class="logo" src="@/assets/images/logo_new2.png" alt="" />
    </div>
  </div>

  <!-- 退出确认弹窗 -->
  <logout-dialog v-model="showLogout" @confirm="handleLogout" />
</template>

<script setup>
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import defaultAvatar from '@images/avatar.png'
import { TEXTS } from '@constants/texts'
import iconAccount from '@assets/images/icon_account.png'
import iconPersonal from '@assets/images/icon_person.png'
import iconAcademy from '@assets/images/icon_academy.png'
import iconLeaderboard from '@assets/images/icon_leaderboard.png'
import iconFaq from '@assets/images/icon_faq.png'
import iconPromotions from '@assets/images/icon_promotions.png'
import iconLogout from '@assets/images/icon_logout.png'
import { useRoute, useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import LogoutDialog from '@/components/common/LogoutDialog.vue'
import { watch } from 'vue'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()

const menuShow = ref(false)

const userStore = useCurrentUserInfoStore()

// 计算头像路径
const avatar = computed(() => {
  return userStore.userInfo?.avatar || defaultAvatar
})

const menuList = [
  {
    icon: iconAccount,
    text: TEXTS.MENU.ACCOUNT,
    href: ROUTES.ACCOUNT_MAIN
  },
  {
    icon: iconPersonal,
    text: TEXTS.MENU.PERSONAL,
    href: ROUTES.ME_MAIN
  },
  {
    icon: iconAcademy,
    text: TEXTS.MENU.ACADEMY,
    key: 'academy'
  },
  {
    icon: iconLeaderboard,
    text: TEXTS.MENU.LEADERBOARD,
    href: ROUTES.LEADERBOARD
  },
  {
    icon: iconFaq,
    text: TEXTS.MENU.FAQ,
    href: ROUTES.FAQ_MAIN
  },
  {
    icon: iconPromotions,
    text: TEXTS.MENU.PROMOTIONS,
    href: ROUTES.PROMOTIONS
  },
  {
    icon: iconLogout,
    text: TEXTS.MENU.LOGOUT,
    key: 'logout'
  }
]

const showLogout = ref(false)
const logoutLoading = ref(false)
const handleMenuClick = item => {
  if (item.key === 'logout') {
    showLogout.value = true
  } else if (item.key === 'academy') {
    showToast({
      message: TEXTS.HOME.ACCOUNTSIZE.TOAST,
      position: 'middle'
    })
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

const handleChat = async () => {
  router.push({ name: ROUTES.CHAT })
}

watch(route, () => {
  menuShow.value = false
})
</script>

<style lang="scss" scoped>
.page-header-bar {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 20px 0;

  .mr-20 {
    margin-right: 20px;
  }

  .icon-btn {
    width: 40px;
    cursor: pointer;

    &.small {
      width: 22px;
    }
  }
}

.page-left-layout {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  width: 100%;
  height: 100%;
  background: rgb(0 0 0 / 70%);
  backdrop-filter: blur(16.32px);

  .layout-container {
    width: 80%;
    height: 100%;
    opacity: 1;
    background-color: #fff;

    .layout-content {
      width: 100%;
      height: 100%;
      padding: 70px 0 0 32px;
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
        margin-bottom: 36px;
      }

      .menu-item {
        display: flex;
        align-items: center;
        line-height: 22px;
        margin-bottom: 32px;
        font-size: 18px;
        cursor: pointer;

        .icon {
          width: 16px;
          margin-right: 19px;
        }
      }
    }

    .logo {
      position: absolute;
      bottom: 53px;
      left: 35px;
      width: 130px;
      object-fit: contain;
    }
  }
}
</style>
