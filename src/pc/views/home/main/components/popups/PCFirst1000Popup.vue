<template>
  <div class="pc-first1000-popup">
    <div class="panel">
      <div class="content">
        <p class="subtitle">{{ $t('HOME_POPUPS_DIALOG.FIRST_1000.SUBTITLE') }}</p>
        <div class="title">{{ $t('HOME_POPUPS_DIALOG.FIRST_1000.TITLE', { amount: 1000 }) }}</div>
        <p class="desc">{{ $t('HOME_POPUPS_DIALOG.FIRST_1000.DESC') }}</p>
      </div>
    </div>

    <button class="cta" @click="handleStart">Free Challenge</button>

    <button class="close-btn" @click="handleClose" aria-label="close">
      <el-icon><CloseBold /></el-icon>
    </button>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { CloseBold } from '@element-plus/icons-vue'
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

  const isLogin = checkIsLogin()
  if (!isLogin) return

  router.push({
    name: ROUTES.PC.ADD_CHALLENGE,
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
.pc-first1000-popup {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0;

  .panel {
    position: relative;
    width: 5.675rem;
    height: 5.245rem;
    background-image: url('@/assets/images/home/popups/home-popup-first1000_pc_tiny.png');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    border-radius: 0.16rem;
    box-shadow: 0 0.12rem 0.36rem rgb(6 12 34 / 22%);
    overflow: hidden;
  }

  .content {
    position: absolute;
    right: 0;
    bottom: 0.6rem;
    left: 0;
    min-width: 2.98rem;
    max-width: max-content;
    margin: 0 auto;
    padding: 0 0.5rem;
    text-align: center;
  }

  .subtitle {
    color: #3478ff;
    font-family: Poppins;
    font-size: 0.26rem;
    font-weight: 700;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
    white-space: nowrap;
  }

  .title {
    margin: 0.03rem auto 0.08rem;
    background: linear-gradient(90deg, #3b76ec 0%, #3c00be 100%);
    font-family: Poppins;
    font-size: 0.52rem;
    font-weight: 800;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-style: normal;
    line-height: 1;
    white-space: nowrap;
  }

  .desc {
    margin: 0;
    color: #000;
    font-family: Roboto;
    font-size: 0.16rem;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .cta {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 0.56rem;
    padding: 0 0.1rem;
    background: #3b76ec;
    color: #fff;
    font-size: 0.2rem;
    font-weight: 600;
    text-align: center;
    min-width: 2.4rem;
    border: none;
    box-shadow: 0 0.1rem 0.18rem rgb(55 118 255 / 35%);
    cursor: pointer;
    gap: 0.1rem;
    flex-shrink: 0;
    border-radius: 1rem;

    &:hover {
      opacity: 0.8;
    }
  }

  .close-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 0.24rem;
    height: 0.24rem;
    background: transparent;
    border-radius: 50%;
    border: 0.02rem solid #c0c0c0;
    color: #c0c0c0;
    cursor: pointer;
    margin-top: 0.3rem;

    .el-icon {
      color: inherit;
      font-size: 0.14rem;
      font-weight: bold;
    }

    &:hover {
      border-color: #fff;
      color: #fff;
    }
  }
}
</style>
