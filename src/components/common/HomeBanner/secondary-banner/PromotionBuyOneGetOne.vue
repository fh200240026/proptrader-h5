<template>
  <div class="buy-one-get-one-container" @click="handleClick">
    <div class="banner-content">
      <img
        src="@/assets/images/banner/banner-background-1963163644926980098_mini.png"
        alt="Banner Background"
        class="background-image"
      />
      <div class="content-overlay">
        <div class="text-content">
          <div class="top-text">
            <span class="feature-text">Instant · 1-Step · 2-Step </span>
            <span class="highlight-text">/ 5K · 10K</span>
          </div>
          <div class="main-title">
            BUY 1 FREE 1
            <div class="title-star-icon"></div>
          </div>
          <div class="time-info">
            <img src="@/assets/images/banner/time-icon.png" alt="Time" class="time-icon" />
            <span class="time-text">Time: 2025.09.5-2025.10.05</span>
          </div>
        </div>
        <div class="btn-content">
          <div class="action-button">
            <span class="action-button-text">GO</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth-dialog'
import { ROUTES } from '@/constants/routes'

const props = defineProps({
  bannerData: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['handleBannerClick'])
const router = useRouter()
const { checkIsLogin } = useAuthStore()

const handleClick = () => {
  // 检查用户登录状态
  if (!checkIsLogin()) {
    return
  }

  // 直接跳转到ADD_CHALLENGE页面，与主推广banner的逻辑一致
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      challengeType: 0, // two-step
      accountType: 'basic',
      balance: 5000 // 5K
    }
  })
}

defineOptions({
  name: 'PromotionBuyOneGetOne'
})
</script>

<style lang="scss" scoped>
.buy-one-get-one-container {
  position: relative;
  width: 100%;
  cursor: pointer;
}

.banner-content {
  position: relative;
  width: 100%;
  height: 60px; // 根据设计稿设置较低的高度
  overflow: hidden;
  border-radius: 10px;
}

.background-image {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.content-overlay {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0 20px;
  color: white;
}

.text-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex: 1;
  width: 100%;
}

.top-text {
  color: #fff;
  font-size: 7px;
  font-weight: 400;
  text-align: center;
  opacity: 0.8;
  margin-bottom: 2px;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;

  .feature-text {
    color: white;
    font-weight: 300;
  }

  .highlight-text {
    opacity: 1;
    background: linear-gradient(0deg, #85aeff 24.8%, #fff 74.8%);
    color: #3b76ec;
    font-weight: 700;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.main-title {
  position: relative;
  width: 144px;
  background: linear-gradient(90deg, #fff 0%, #95b7ff 15.34%, #e1d8ff 42.2%, #95b7ff 100%);
  font-size: 24px;
  font-weight: 900;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 2px;
  font-style: italic;
  line-height: 1;
  text-transform: uppercase;
}

.title-star-icon {
  position: absolute;
  top: -28px;
  left: -18px;
  z-index: 2;
  width: 180px;
  height: 65px;
  background-image: url('@/assets/images/promotion/buy1get1/banner-background_icon-1.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.time-info {
  display: flex;
  align-items: center;
  gap: 3px;

  .time-icon {
    width: 10px;
    height: 10px;
    object-fit: contain;
  }

  .time-text {
    color: #fff;
    font-size: 9px;
    font-weight: 500;
    text-align: center;
    white-space: nowrap;
    font-style: normal;
    line-height: 1;
    text-transform: capitalize;
  }
}

.btn-content {
  position: absolute;
  top: 0;
  right: 24px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: 100%;
}

.action-button {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  background: linear-gradient(303deg, #ccceff 7.31%, #fff 93.48%);
  color: $primary-color;
  border-radius: 50%;

  .action-button-text {
    width: 100%;
    margin: 0 0 0 -5px;
    color: $primary-color;
    font-size: 22px;
    font-weight: 900;
    text-align: center;
    font-style: italic;
    line-height: normal;
    text-transform: uppercase;
  }

  &:hover {
    opacity: 0.8;
    transform: scale(0.95);
  }
}
</style>
