<template>
  <div class="banner-container">
    <div class="banner-content">
      <div class="banner-text">
        <h1>{{ t('PC.HOME.BANNER.TITLE') }}</h1>
      </div>
      <button class="join-btn" type="primary" @click="handleJoinClick">
        {{ t('PC.HOME.BANNER.BTN') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth-dialog'
import { ROUTES } from '@/constants/routes'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'

defineOptions({
  name: 'BannerPC'
})

const router = useRouter()
const { checkIsLogin } = useAuthStore()
const { t } = useI18n()

// 处理"加入我们"按钮点击
const handleJoinClick = () => {
  if (!checkIsLogin()) return

  // 记录埋点
  Promise.resolve(
    saveProBurialPointLogApi({
      pointType: BURIAL_POINT_TYPE.CLICK_START_CHALLENGE,
      type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.CLICK_START_CHALLENGE]
    })
  )

  // 跳转到PC端PROP_TRADER_HOME页面
  router.push({ name: ROUTES.PC.PROP_TRADER_HOME })
}
</script>

<style lang="scss" scoped>
.banner-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 1080px;
  background: url('@/pc/assets/images/home/pc-home-banner@2x.jpg') no-repeat center center;
  background-size: cover;
  overflow: visible;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  &::after {
    position: absolute;
    bottom: -35px;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 70px;
    content: '';
    background: linear-gradient(180deg, #001936 0%, #00353f 100%);
  }
}

.banner-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1920px;
}

.banner-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-top: -50px;

  h1 {
    color: #fff;
    font-size: 120px;
    font-weight: 800;
    line-height: 132px;
    max-width: 1396px;
  }
}

.join-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 234px;
  height: 64px;
  padding: 0 35px;
  color: #fff;
  font-size: 20px;
  font-weight: 500;
  background-color: $primary-color;
  border: none;
  border-radius: 10px;
  transition: all 0.3s ease;
  line-height: 18px;
  cursor: pointer;

  &:hover,
  &:active {
    transform: scale(0.98);
    opacity: 0.8;
  }
}

// @media (width >= 1920px) {
//   .banner-container {
//   }

//   .banner-text {
//     h1 {
//       font-size: 120px;
//     }
//   }
// }

// // 响应式样式适配
// @media (width <= 1600px) {
//   .banner-container {
//   }

//   .banner-text {
//     h1 {
//       font-size: 80px;
//     }
//   }
// }

// @media (width <= 1200px) {
//   .banner-container {
//   }

//   .banner-text {
//     h1 {
//       font-size: 64px;
//     }
//   }
// }

// @media (width <= 960px) {
//   .banner-container {
//   }

//   .banner-text {
//     h1 {
//       font-size: 52px;
//     }
//   }
// }
</style>
