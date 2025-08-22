<template>
  <div class="first1000-popup">
    <!-- 卡片主体 -->
    <div class="panel">
      <div class="content">
        <p class="subtitle">{{ $t('HOME_POPUPS_DIALOG.FIRST_1000.SUBTITLE') }}</p>
        <div class="title">{{ $t('HOME_POPUPS_DIALOG.FIRST_1000.TITLE', { amount: 1000 }) }}</div>
        <p class="desc">{{ $t('HOME_POPUPS_DIALOG.FIRST_1000.DESC') }}</p>
      </div>
    </div>

    <!-- CTA按钮 -->
    <button class="cta" @click="handleStart">
      {{ $t('HOME_POPUPS_DIALOG.FIRST_1000.BUTTON') }}
    </button>

    <!-- 关闭按钮 -->
    <button class="close-btn" @click="handleClose" aria-label="close">
      <van-icon name="cross" />
    </button>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { POPUP_CODE } from '@/constants/enums'
import { useAuthStore } from '@/stores/auth-dialog'
import { trackType4 } from '@/server/api/save-event-tracking-log'

const emit = defineEmits(['close'])
const router = useRouter()
const { checkIsLogin } = useAuthStore()

// 弹窗弹起埋点
onMounted(() => {
  trackType4._trackFreeChallengePopup()
})

const handleStart = () => {
  // 点击免费挑战按钮埋点
  trackType4._trackFreeChallengeClick()

  const isLogin = checkIsLogin({ showDialog: false })

  if (!isLogin) return

  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      popupCode: POPUP_CODE.FIRST1000,
      balance: 1000
    }
  })
  emit('close')
}

const handleClose = () => {
  // 关闭免费挑战弹窗埋点
  trackType4._trackFreeChallengeClose()
  emit('close')
}
</script>

<style lang="scss" scoped>
.first1000-popup {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 8px 0 0;

  .panel {
    position: relative;
    width: 336px;
    height: 346px;
    background-image: url('@/assets/images/home/popups/home-popup-first1000_mobile_tiny.png');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    border-radius: 18px;
    box-shadow: 0 8px 24px rgb(6 12 34 / 18%);
    overflow: hidden;
  }

  .content {
    position: absolute;
    right: 0;
    bottom: 45px;
    left: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 212px;
    margin: 0 auto;
    text-align: center;
  }

  .subtitle {
    color: #3478ff;
    font-family: Poppins;
    font-size: 20px;
    font-weight: 700;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
    white-space: nowrap;
  }

  .title {
    margin: 3px 0 5px;
    background: linear-gradient(90deg, #3b76ec 0%, #3c00be 100%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-family: Poppins;
    font-size: 37px;
    font-style: normal;
    font-weight: 800;
    line-height: 1;
    white-space: nowrap;
  }

  .desc {
    margin: 0;
    color: #000;
    font-family: Poppins;
    font-size: 12px;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .cta {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 40px;
    padding: 0 10px;
    background: #3b76ec;
    color: #fff;
    font-size: 16px;
    font-weight: 600;
    text-align: center;
    min-width: 172px;
    border: none;
    box-shadow: 0 8px 14px rgb(55 118 255 / 35%);
    cursor: pointer;
    gap: 10px;
    font-style: normal;
    line-height: 20px;
    letter-spacing: -0.08px;
    border-radius: 100px;

    &:hover,
    &:active {
      transform: scale(0.95);
      opacity: 0.8;
    }
  }

  .close-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 24px;
    height: 24px;
    background: transparent;
    margin-top: 20px;
    border-radius: 50%;
    border: 2.5px solid #c0c0c0;
    cursor: pointer;

    :deep(.van-icon) {
      margin: 0 0 0 1px;
      color: #c0c0c0;
      font-size: 12px;
      font-weight: 800;

      &:hover,
      &:active {
        color: #fff;
      }
    }

    &:hover,
    &:active {
      border-color: #fff;
      color: #fff;
    }
  }
}
</style>
