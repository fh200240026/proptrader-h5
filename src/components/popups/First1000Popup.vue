<template>
  <div class="first1000-popup">
    <!-- 卡片主体 -->
    <div class="panel">
      <div class="content">
        <p class="subtitle">Challenge For All</p>
        <div class="title">
          <span class="free">FREE</span>
          <span class="amount">$1000</span>
        </div>
        <p class="desc">Limited-Time Rewards Await</p>
      </div>
    </div>

    <!-- CTA按钮 -->
    <button class="cta" @click="handleStart">Free Challenge</button>

    <!-- 关闭按钮 -->
    <button class="close-btn" @click="handleClose" aria-label="close">
      <van-icon name="cross" />
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { POPUP_CODE, POPUP_BURIAL_POINT_TYPE } from '@/constants/enums'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { useAuthStore } from '@/stores/auth-dialog'

const emit = defineEmits(['close'])
const router = useRouter()
const { checkIsLogin } = useAuthStore()

const handleStart = () => {
  const isLogin = checkIsLogin()
  if (!isLogin) return

  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.FIRST1000_CLICK
    })
  )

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
    width: 260px;
    aspect-ratio: 819 / 1174; /* 按设计稿比例自适应高度 */
    background-image: url('@/assets/images/home/popups/home-popup-first1000_tiny.png');
    background-size: cover; /* 填充整个面板 */
    background-repeat: no-repeat;
    background-position: center;
    border-radius: 18px;
    box-shadow: 0 8px 24px rgb(6 12 34 / 18%);
    overflow: hidden;
  }

  .content {
    position: absolute;
    right: 0;
    bottom: 20%; /* 将文案放在卡片中下部 */
    left: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 16px;
    color: #111;
    text-align: center;
  }

  .subtitle {
    margin: 0 0 8px;
    color: #3478ff;
    font-size: 16px;
    font-weight: 700;
  }

  .title {
    display: flex;
    align-items: baseline;
    gap: 8px;
    margin: 2px 0 6px;
  }

  .free {
    color: #3478ff;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: 0.5px;
  }

  .amount {
    color: #215bff;
    font-size: 34px;
    font-weight: 900;
  }

  .desc {
    margin: 0;
    color: #6f7a8a;
    font-size: 12px;
  }

  .cta {
    width: 240px;
    height: 40px;
    background: linear-gradient(180deg, #61a0ff 0%, #3776ff 100%);
    color: #fff;
    font-size: 16px;
    font-weight: 700;
    margin-top: 14px;
    border: none;
    border-radius: 22px;
    box-shadow: 0 8px 14px rgb(55 118 255 / 35%);
    cursor: pointer;

    &:active {
      transform: translateY(1px);
      opacity: 0.95;
    }
  }

  .close-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 32px;
    height: 32px;
    background: transparent;
    margin-top: 12px;
    border-radius: 50%;
    border: 1px solid rgb(255 255 255 / 90%);
    cursor: pointer;

    :deep(.van-icon) {
      color: #fff;
      font-size: 16px;
    }
  }
}
</style>
