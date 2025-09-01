<template>
  <div class="buy1get1-detail-page">
    <div class="banner-section">
      <div class="banner-content">
        <div class="banner-text">
          <div class="main-title">
            BUY 1 FREE 1
            <div class="title-star-icon"></div>
          </div>
          <div class="subtitle">
            <span class="subtitle-normal">instant · 1-step · 2-step</span>
            <span class="subtitle-highlight"> / 5K · 10K</span>
          </div>
          <div class="activity-time">
            <span>Time: {{ activityTimeDisplay }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 主内容区域 -->
    <div class="main-content-wrapper" :style="{ minHeight: containerHeight }">
      <!-- 侧边导航栏 -->
      <PromotionDetailSidebar @item-click="handleNavItemClick" @toggle="handleNavToggle" />

      <main class="content-area" ref="contentRef">
        <!-- Instructions 模块 -->
        <section class="instructions-section">
          <h2 class="section-title">
            <span class="title-icon-left"></span>
            <span class="section-title-text">Instructions</span>
            <span class="title-icon-right"></span>
          </h2>
          <p class="instructions-subtitle">
            After Completing The 5K/10K Challenge, You'll Receive A 10-Day Coupon For The Same
            Account In My Coupons.
          </p>

          <div class="instructions-container">
            <div class="instructions-background"></div>
          </div>
        </section>

        <!-- How To Use 模块 -->
        <section class="how-to-use-section">
          <h2 class="section-title">
            <span class="title-icon-left"></span>
            <span class="section-title-text">How To Use</span>
            <span class="title-icon-right"></span>
          </h2>

          <div class="steps-container">
            <div class="step-item">
              <div class="step-image">
                <img src="@/assets/images/promotion/buy1get1/how-to-use_icon-1.png" alt="Step 1" />
              </div>
              <div class="step-content">
                <h3 class="step-title">Step 1</h3>
                <p class="step-description">
                  Select The 5K/10K Challenge Account That Suits You And Place Your Order
                </p>
              </div>
            </div>

            <div class="step-item">
              <div class="step-image">
                <img src="@/assets/images/promotion/buy1get1/how-to-use_icon-2.png" alt="Step 2" />
              </div>
              <div class="step-content">
                <h3 class="step-title">Step 2</h3>
                <p class="step-description">Payment Completed Successfully.</p>
              </div>
            </div>

            <div class="step-item">
              <div class="step-image">
                <img src="@/assets/images/promotion/buy1get1/how-to-use_icon-3.png" alt="Step 3" />
              </div>
              <div class="step-content">
                <h3 class="step-title">Step 3</h3>
                <p class="step-description">
                  The Coupon Will Automatically Be Applied To Your Second Purchase, Allowing You To
                  Receive The Same Account For Free.
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- 底部按钮区域 -->
        <PromotionBottomButtons
          primary-button-text="Get Started Now !"
          secondary-button-text="Back"
          :disabled="isUserParticipated"
          :show-back-button="false"
          @primary-click="handleStartChallenge"
          @secondary-click="handleGoBack"
        />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, onUnmounted } from 'vue'
import PromotionDetailSidebar from './PromotionDetailSidebar.vue'
import PromotionBottomButtons from './PromotionBottomButtons.vue'
import { useStickyContentHeight } from '@/composables/useStickyContentHeight'
import { usePromPageParticipateStore } from '@/stores/prom-page-participate'
import { useAuthStore } from '@/stores/auth-dialog'
import { useAnchorScroll } from '@/composables/useAnchorScroll'
import { ROUTES } from '@/constants/routes'
import { trackType4 } from '@/server/api/save-event-tracking-log'
import { useRouter } from 'vue-router'

const router = useRouter()

defineOptions({
  name: 'Buy1Get1Detail'
})

const props = defineProps({
  activity: {
    type: Object,
    required: true
  },
  activityId: {
    type: String,
    required: true
  }
})

// 使用内容高度检测组合式函数
const { contentRef, containerHeight, updateHeight } = useStickyContentHeight()

// 使用认证 store
const { checkIsLogin } = useAuthStore()

// 使用锚点滚动hook
const { navigateAndScroll } = useAnchorScroll()

// 使用活动参与数据 store
const promPageParticipateStore = usePromPageParticipateStore()

// 活动时间
const activityTimeDisplay = ref('2025.09.01-2025.10.01')

// 用户是否已参与活动
const isUserParticipated = computed(() => {
  return promPageParticipateStore.isParticipate
})

// 买一送一的查询参数
const challengeQuery = computed(() => ({
  challengeType: 0, // 2-step challenge
  accountType: 'basic', // V Basic
  balance: props.activity?.balance || 1000 // 从activity获取balance，默认$1K
}))

// 处理导航项点击
const handleNavItemClick = (item, index) => {
  if (item.type === 'content') {
    console.log('Content navigation clicked:', item.id)
  }
}

// 处理侧边栏折叠状态
const handleNavToggle = isOpen => {
  console.log('Side nav toggled:', isOpen)
  updateHeight()
}

// 组件挂载
onMounted(async () => {
  try {
    // 获取活动参与数据
    await promPageParticipateStore.fetchPromPageParticipateData({ variable: '1' })
  } catch (error) {
    console.error('Failed to fetch promotion participate data:', error)
  }
})

// 处理开始挑战按钮点击
const handleStartChallenge = () => {
  // 如果用户已参与，则不执行任何操作
  if (isUserParticipated.value) {
    return
  }

  // 添加活动详情页participate now埋点
  trackType4._trackParticipateNow(props.activity?.promotionsId)

  // 检查用户登录状态
  if (!checkIsLogin()) {
    return
  }

  // 导航到添加挑战页面
  router.push({
    name: ROUTES.PC.ADD_CHALLENGE,
    query: challengeQuery.value
  })
}

// 处理返回按钮点击
const handleGoBack = () => {
  // 导航到promotions主页并滚动到activities模块
  navigateAndScroll(
    {
      name: ROUTES.PC.PROMOTIONS_MAIN
    },
    'activities' // 滚动到activities锚点
  )
}

// 组件销毁时清理
onUnmounted(() => {
  // 清理操作
})
</script>

<style lang="scss" scoped>
.buy1get1-detail-page {
  color: #fff;
  font-family: Poppins;
  min-height: 100vh;

  * {
    font-family: Poppins;
  }
}

.banner-section {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 7rem;
  padding: 0 0.2rem;
  text-align: left;
  background-image: url('@/assets/images/promotion/buy1get1/banner-background.webp');
  background-size: cover;
  background-position: center;
}

.banner-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 11.6rem;
  margin: 0 auto 0.5rem;
}

.banner-text {
  display: flex;
  flex-direction: column;
  gap: 0.34rem;

  .main-title {
    position: relative;
    display: inline-block;
    width: 3.6rem;
    background: linear-gradient(90deg, #fff 0%, #95b7ff 15.34%, #e1d8ff 42.2%, #95b7ff 100%);
    font-size: 0.6rem;
    font-weight: 900;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-style: italic;
    line-height: 1;
    text-transform: uppercase;
  }

  .title-star-icon {
    position: absolute;
    top: -0.52rem;
    left: -0.48rem;
    z-index: 2;
    width: 4.5rem;
    height: 1.27rem;
    background-image: url('@/assets/images/promotion/buy1get1/banner-background_icon-1.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .subtitle {
    color: #fff;
    font-size: 0.18rem;
    font-weight: 300;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
    text-align: left;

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
}

.activity-time {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-left: 0.2rem;
  width: 3.1rem;
  height: 0.31rem;
  color: #000;
  font-family: Poppins;
  font-size: 0.18rem;
  font-weight: 500;
  text-align: center;
  background-image: url('@/assets/images/promotion/buy1get1/banner-background_icon-2.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.main-content-wrapper {
  position: relative;
  display: flex;
  padding-top: 1rem;
}

.content-area {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin: 0 auto;
  padding: 1rem 0 1.5rem;
  flex-grow: 1;
}

.section-title {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #f4f4f4;
  font-size: 0.3rem;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
  gap: 0.3rem;

  .title-icon-left {
    width: 0.69rem;
    height: 0.23rem;
    background-image: url('@/assets/images/promotion/buy1get1/section-title-icon-2.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .title-icon-right {
    width: 0.69rem;
    height: 0.23rem;
    background-image: url('@/assets/images/promotion/buy1get1/section-title-icon-3.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .section-title-text {
    background: linear-gradient(90deg, #ffe6fc 0.79%, #76a4ff 99.9%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

// Instructions 模块样式
.instructions-section {
  width: 100%;
  max-width: 11.6rem;
  text-align: center;
  margin-bottom: 2rem;
}

.instructions-subtitle {
  color: $primary-light-blue;
  font-size: 0.14rem;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.instructions-container {
  position: relative;
  width: 100%;
  max-width: 11.6rem;
  margin: 0 auto;
}

.instructions-background {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 5.13rem;
  margin: 0.6rem 0 0 1.25rem;
  background-image: url('@/assets/images/promotion/buy1get1/instructions-icon-1.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

// How To Use 模块样式
.how-to-use-section {
  width: 100%;
  max-width: 11.6rem;
  text-align: center;
}

.steps-container {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin: 0.6rem 0 0;
  padding: 0.38rem 0.55rem;
  border-radius: 0.2rem;
  background: rgb(45 49 61 / 30%);
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  gap: 0.24rem;
}

.step-image {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 2.2rem;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.step-content {
  text-align: center;
}

.step-title {
  color: #f4f4f4;
  font-size: 0.3rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.step-description {
  margin: 0;
  max-width: 2.78rem;
  color: $primary-light-blue;
  font-size: 0.14rem;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.activity-rules-section {
  width: 100%;
  max-width: 11.6rem;
  text-align: center;
}

.rules-text {
  width: 100%;
  margin: 0.5rem auto;
  color: #ececec;
  font-size: 0.18rem;
  font-weight: 400;
  text-align: left;
  margin-top: 0.5rem;
  max-width: 11.6rem;
  font-style: normal;
  line-height: normal;

  p {
    margin-bottom: 0.3rem;
  }
}

// 移动端响应式样式
@media (width <= 768px) {
  .banner-section {
    height: 4.5rem;
    padding: 0 0.5rem;
  }

  .banner-content {
    flex-direction: column;
    width: 100%;
    max-width: 8rem;
    gap: 0.25rem;
  }

  .banner-text {
    width: 100%;
    text-align: center;
    gap: 0.2rem;

    .main-title {
      width: 2.8rem;
      font-size: 0.45rem;
      line-height: 1;
    }

    .title-star-icon {
      top: -0.5rem;
      left: -0.25rem;
      width: 3.5rem;
      height: 1.15rem;
    }

    .subtitle {
      font-size: 0.16rem;

      .subtitle-normal {
        color: #fff;
      }

      .subtitle-highlight {
        color: #5890ff;
        font-weight: 600;
      }
    }
  }

  .activity-time {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    max-width: 2.8rem;
    height: 0.28rem;
    padding-left: 0.15rem;
    font-size: 0.15rem;
    background-image: url('@/assets/images/promotion/buy1get1/banner-background_icon-2.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .content-area {
    padding: 1rem 0.5rem;
  }

  .section-title {
    font-size: 0.3rem;
    margin-bottom: 0.25rem;
    gap: 0.2rem;
  }

  // Instructions 移动端样式
  .instructions-section {
    max-width: 8rem;
    margin-bottom: 1rem;
  }

  .instructions-subtitle {
    font-size: 0.16rem;
  }

  .instructions-container {
    max-width: 8rem;
  }

  .instructions-background {
    height: 4.5rem;
    margin: 0.3rem 0 0;
  }

  // How To Use 移动端样式
  .how-to-use-section {
    max-width: 8rem;
  }

  .steps-container {
    flex-direction: column;
    margin: 0.4rem 0 0;
    padding: 0.3rem 0.4rem;
    border-radius: 0.15rem;
    background: rgb(45 49 61 / 30%);
  }

  .step-item {
    flex-direction: row;
    align-items: center;
    text-align: left;
    gap: 0.2rem;
    margin-bottom: 0.3rem;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .step-image {
    width: 2rem;
    height: 1.5rem;
    margin-bottom: 0;
    flex-shrink: 0;
  }

  .step-content {
    flex: 1;
    text-align: left;
  }

  .step-title {
    font-size: 0.22rem;
    margin-bottom: 0.15rem;
  }

  .step-description {
    font-size: 0.12rem;
    line-height: 1.4;
    text-align: left;
  }

  .rules-text {
    font-size: 0.16rem;
    max-width: 8rem;
  }
}
</style>
