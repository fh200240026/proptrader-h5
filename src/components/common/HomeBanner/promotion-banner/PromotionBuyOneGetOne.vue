<template>
  <div class="promotion-buy-one-get-one-container" @click="handleBannerClick">
    <img :src="bannerBackground" alt="promotion banner" class="banner-img" />
    <div class="content-overlay">
      <div class="text-content">
        <div class="main-title">Buy 1 Free 1</div>
        <div class="subtitle">
          <span class="subtitle-normal">Instant · 1-Step · 2-Step</span>
          <span class="subtitle-highlight"> / 5K · 10K</span>
        </div>
        <button class="action-btn" @click.stop="handleBannerClick">Let's Go!</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineEmits, defineProps } from 'vue'
import { useRouter } from 'vue-router'
import bannerBackground from '@/assets/images/banner/banner-background-1963163644926980098.webp'
import { useAuthStore } from '@/stores/auth-dialog'
import { ROUTES } from '@/constants/routes'
import { trackType3 } from '@/server/api/save-event-tracking-log'

defineOptions({
  name: 'PromotionBuyOneGetOne'
})

const emit = defineEmits(['handleBannerClick'])
const props = defineProps({
  bannerData: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const { checkIsLogin } = useAuthStore()

const handleBannerClick = () => {
  // 添加轮播图点击埋点
  trackType3._trackBannerCarousel(props.bannerData.id)

  // 检查用户登录状态
  if (!checkIsLogin()) {
    return
  }

  // 直接跳转到ADD_CHALLENGE页面，与Buy1Get1Detail的底部按钮逻辑一致
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      challengeType: 0, // two-step
      accountType: 'basic',
      balance: 5000 // 5K
    }
  })
}
</script>

<style lang="scss" scoped>
.promotion-buy-one-get-one-container {
  position: relative;
  width: 100%;
  aspect-ratio: 347 / 132;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  background-color: #0d122b;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.content-overlay {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 12px 18px;
  box-sizing: border-box;
}

.text-content {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  height: 100%;
  padding: 30px 24px;
  box-sizing: border-box;
}

.main-title {
  position: relative;
  margin: 0;
  color: #fff;
  font-size: 29px;
  font-weight: 700;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
  font-style: normal;
  line-height: 1;
  text-transform: capitalize;
}

.subtitle {
  color: #fff;
  font-size: 10px;
  font-weight: 300;
  text-align: center;
  opacity: 0.9;
  font-style: normal;
  line-height: 1;
  text-transform: capitalize;

  .subtitle-normal {
    color: #fff;
  }

  .subtitle-highlight {
    background: linear-gradient(270deg, #3b76ec 0%, #abc7ff 100%);
    font-weight: 700;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.action-btn {
  position: absolute;
  bottom: 15px;
  left: 25px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  width: 81px;
  padding: 3px 10px;
  margin-top: 10px;
  background: #fff;
  border: none;
  border-radius: 37px;
  color: #3b76ec;
  font-family: Poppins;
  font-size: 10px;
  font-weight: 400;
  font-style: normal;
  line-height: normal;
  text-align: center;
  text-transform: capitalize;
  cursor: pointer;
  transition: all 0.3s ease;
  gap: 2px;

  &:hover {
    opacity: 0.9;
    transform: scale(0.95);
  }
}
</style>
