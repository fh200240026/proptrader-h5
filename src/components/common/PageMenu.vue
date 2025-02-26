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
            <van-image
              class="avatar"
              :src="avatar"
              @click="handleMenuClick({ href: ROUTES.ME_MAIN })"
            />
            <div v-for="item in menuList" class="menu-item" @click="handleMenuClick(item)">
              <img class="icon" :class="{ big: item.bigIcon }" :src="item.icon" alt="" />
              <span>{{ item.text }}</span>
            </div>
          </div>
          <img class="logo" src="@/assets/images/logo/logo_color.png" alt="" />
        </div>
      </div>

      <!-- 退出确认弹窗 -->
      <logout-dialog v-model="showLogout" @confirm="handleLogout" />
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
import { useRoute, useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import LogoutDialog from '@/components/common/LogoutDialog.vue'
import { watch, ref, computed } from 'vue'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()
const { t } = useI18n()

const menuShow = ref(false)

const userStore = useCurrentUserInfoStore()

// 计算头像路径
const avatar = computed(() => {
  return userStore.userInfo?.avatar || defaultAvatar
})

const menuList = [
  {
    icon: iconHome,
    text: t('MENU.HOME'),
    href: ROUTES.HOME
  },
  {
    icon: iconBills,
    text: t('MENU.BILLING'),
    href: ROUTES.MY_BILLING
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
    bigIcon: true
  },
  {
    icon: iconAcademy,
    text: t('MENU.ACADEMY'),
    key: 'academy'
  },
  {
    icon: iconLeaderboard,
    text: t('MENU.LEADERBOARD'),
    href: ROUTES.LEADERBOARD
  },
  {
    icon: iconFaq,
    text: t('MENU.FAQ'),
    href: ROUTES.FAQ_MAIN
  },
  // {
  //   icon: iconPromotions,
  //   text: t('MENU.PROMOTIONS'),
  //   href: ROUTES.PROMOTIONS
  // },
  {
    icon: iconLogout,
    text: t('MENU.LOGOUT'),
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
      message: t('HOME.ACCOUNTSIZE.TOAST'),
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

watch(route, () => {
  menuShow.value = false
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

    .layout-content {
      width: 100%;
      height: 100%;
      padding: 70px 0 0 30px;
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
      }

      .menu-item {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        font-size: 18px;
        line-height: 22px;
        margin-bottom: 26px;
        cursor: pointer;

        .icon {
          width: 16px;
          margin-right: 19px;

          &.big {
            width: 18px;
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
</style>
