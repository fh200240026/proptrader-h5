<template>
  <div class="free-challenge-detail-page">
    <div class="banner-section">
      <div class="banner-content">
        <div class="banner-text">
          <div>Free $1000 Challenge For All</div>
          <div class="reward-amount">
            <div class="reward-label">Reward Amount:</div>
            <div class="reward-value">
              <span class="reward-icon"></span>
              <span class="reward-text">$20/Person</span>
            </div>
          </div>
        </div>
      </div>

      <div class="stats-and-ticker-section">
        <div class="stats-container">
          <div class="stat-item stat-item-1">
            <span class="label">Bonus Amount</span>
            <span class="value">{{ promPageParticipateStore.getFormattedWithdrawAmount() }}</span>
          </div>
          <div class="stat-item stat-item-2">
            <span class="label">Number of participants</span>
            <span class="value">{{
              promPageParticipateStore.getFormattedParticipatorCount()
            }}</span>
          </div>
        </div>
        <div class="ticker-container">
          <Swiper
            v-if="displayMarqueeList.length"
            class="ticker-swiper"
            :modules="[Autoplay]"
            direction="vertical"
            :slides-per-view="1"
            :loop="displayMarqueeList.length > 1"
            :autoplay="{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }"
            :speed="500"
          >
            <SwiperSlide
              v-for="(item, index) in displayMarqueeList"
              :key="`${item.userName}-${item.createTime}-${index}`"
            >
              <div class="ticker-content">
                <div class="ticker-item">
                  {{ item.displayText }}
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
          <div v-else class="ticker-placeholder">
            <div class="ticker-content">
              <div class="ticker-item">🎉 80002764 successfully registered on 2024-07-17 13:35</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 主内容区域 -->
    <div class="main-content-wrapper" :style="{ minHeight: containerHeight }">
      <!-- 侧边导航栏 -->
      <PromotionDetailSidebar @item-click="handleNavItemClick" @toggle="handleNavToggle" />

      <main class="content-area" ref="contentRef">
        <section class="sponsors-section">
          <div class="section-title">Event Sponsors</div>
          <div class="sponsor-card">
            <div class="sponsor-logo"></div>
            <div class="sponsor-description">
              <p class="sponsor-description-text">
                Fortex is a leading multi-asset trading technology company, established in 1997,
                renowned for delivering high-performance, low-latency trading solutions to a global
                clientele of brokers, banks, hedge funds, and professional traders.
              </p>
              <p class="sponsor-note">For a tutorial on how to use Fortex, please refer to:</p>
              <a href="#" class="youtube-link">
                <span>YouTube - Fortex Technologies</span>
                <span class="youtube-icon"></span>
              </a>
            </div>
          </div>
        </section>

        <section class="activity-rules-section">
          <h2 class="section-title">Activity Rules</h2>
          <div class="timeline">
            <div class="timeline-label">The Entire Activity Challenge Period</div>
          </div>
          <div class="steps-container">
            <div class="step step-1">
              <div class="step-label">STEP1</div>
              <div class="step-details">
                <div class="step-details-text">
                  <span class="step-details-text-1">4days</span>
                  <span class="step-details-text-2">10% Profit</span>
                </div>
                <div class="step-badge step-badge-1"></div>
              </div>
            </div>
            <div class="step step-2">
              <div class="step-label">STEP2</div>
              <div class="step-details">
                <div class="step-details-text">
                  <span class="step-details-text-1">4days</span>
                  <span class="step-details-text-2">5% Profit</span>
                </div>
                <div class="step-badge step-badge-2"></div>
              </div>
            </div>
            <div class="step step-funded">
              <div class="step-label">Funded Account</div>
              <div class="step-details">14 Days</div>
            </div>
          </div>
          <div class="final-challenge">
            <div class="challenge-decoration-left"></div>
            <div class="challenge-text-container">
              <div class="challenge-text">Final Challenge Profit Reached $62.5</div>
              <div class="victory-condition">Victory Condition:</div>
            </div>
            <div class="challenge-decoration-right"></div>
          </div>
          <div class="rules-text">
            <p>Each user can claim one free $1000 challenge account, sponsored by Fortex.</p>
            <p>This product is a 2-Step Challenge.</p>
            <p>
              You must complete the challenge and request a payout within 30 days of receiving the
              account.
            </p>
            <p>The maximum payout amount is $20.</p>
            <p>
              The risk management and challenge rules are the same as our real products. All
              participants must comply with KYC and Terms & Conditions (T&C).
            </p>
          </div>
          <div class="challenge-now-caontainer">
            <div class="challenge-now-content">
              <div class="challenge-now-icon banner-icon-challenge"></div>
              <span class="challenge-now-text">Challenge now !</span>
            </div>
            <button
              class="btn-start-challenge"
              :class="{ 'btn-disabled': isUserParticipated }"
              :disabled="isUserParticipated"
              @click="handleStartChallenge"
            >
              <span class="btn-text">{{ challengeButtonText }}</span>
              <span class="btn-icon" v-if="!isUserParticipated"></span>
            </button>
          </div>
        </section>

        <section class="participation-process-section">
          <h2 class="section-title">Participation Process</h2>
          <div class="process-image-container">
            <img
              src="@/assets/images/promotion/free-challenge/participation-process_icon-1.png"
              alt="Participation Process"
              class="process-image"
            />
            <!-- 步骤文案 -->
            <div class="step-descriptions">
              <div class="step-desc step-desc-1">
                <div class="step-title">Step 1</div>
                <div class="step-text">Register</div>
              </div>
              <div class="step-desc step-desc-2">
                <div class="step-title">Step 2</div>
                <div class="step-text">
                  <div>Click the banner on</div>
                  <div>the home page</div>
                </div>
              </div>
              <div class="step-desc step-desc-3">
                <div class="step-title">Step 3</div>
                <div class="step-text">
                  <div>Get a free challenge</div>
                  <div>account</div>
                </div>
              </div>
            </div>
            <!-- 底部提示文案 -->
            <div class="quick-participate-text">
              <strong>Users Who Have Not Participated Can Quickly Participate</strong>
              <br />
              <strong>By Clicking The Button Below !</strong>
            </div>
          </div>
        </section>

        <!-- 评论区域 -->
        <section class="community-reviews-section">
          <div class="reviews-container">
            <Swiper
              v-if="displayCommentList.length"
              class="reviews-swiper"
              :modules="[Autoplay, FreeMode]"
              :slides-per-view="'auto'"
              :space-between="0"
              :loop="displayCommentList.length > 1"
              :free-mode="{
                enabled: true,
                momentum: true,
                momentumRatio: 0.25,
                momentumBounce: false
              }"
              :autoplay="{
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
                reverseDirection: false
              }"
              :speed="120000"
              ref="commentSwiperRef"
              @mouseenter="handleCommentMouseEnter"
              @mouseleave="handleCommentMouseLeave"
            >
              <SwiperSlide class="reviews-grid-slide">
                <div class="reviews-grid">
                  <div
                    v-for="(comment, index) in displayCommentList"
                    :key="`comment-${index}`"
                    class="review-card"
                  >
                    <div class="card-header">
                      <div class="reviewer-info">
                        <div
                          class="avatar-placeholder"
                          :style="{
                            backgroundColor: comment.avatarColor,
                            color: comment.textColor
                          }"
                        >
                          <img
                            v-if="comment.picUrl"
                            :src="comment.picUrl"
                            :alt="getInitials(comment.name)"
                          />
                          <span v-else>{{ getInitials(comment.name) }}</span>
                        </div>
                        <div class="name-handle">
                          <div class="reviewer-name">{{ comment.name }}</div>

                          <div v-if="comment.countryCode" class="country-code">
                            {{ comment.countryCode }}
                          </div>
                        </div>
                      </div>
                      <a
                        href="#"
                        class="community-icon-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          :src="comment.socialMediaLogo || communityTwitterIcon"
                          alt="Social Media"
                        />
                      </a>
                    </div>

                    <p class="review-text">
                      {{ getProcessedContent(comment.dataContent) }}
                    </p>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide class="reviews-grid-slide">
                <div class="reviews-grid">
                  <div
                    v-for="(comment, index) in displayCommentList"
                    :key="`comment-duplicate-${index}`"
                    class="review-card"
                  >
                    <div class="card-header">
                      <div class="reviewer-info">
                        <div
                          class="avatar-placeholder"
                          :style="{
                            backgroundColor: comment.avatarColor,
                            color: comment.textColor
                          }"
                        >
                          <img
                            v-if="comment.picUrl"
                            :src="comment.picUrl"
                            :alt="getInitials(comment.name)"
                          />
                          <span v-else>{{ getInitials(comment.name) }}</span>
                        </div>
                        <div class="name-handle">
                          <div class="reviewer-name">{{ comment.name }}</div>

                          <div v-if="comment.countryCode" class="country-code">
                            {{ comment.countryCode }}
                          </div>
                        </div>
                      </div>
                      <a
                        href="#"
                        class="community-icon-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          :src="comment.socialMediaLogo || communityTwitterIcon"
                          alt="Social Media"
                        />
                      </a>
                    </div>

                    <p class="review-text">
                      {{ getProcessedContent(comment.dataContent) }}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>

            <!-- 没有评论时的占位符 -->
            <div v-else class="no-comments-placeholder">
              <p>No comments available yet.</p>
            </div>
          </div>
        </section>

        <!-- 底部按钮模块区域 -->
        <section class="bottom-button-section">
          <button
            class="btn-start-challenge-bottom"
            :class="{ 'btn-disabled': isUserParticipated }"
            :disabled="isUserParticipated"
            @click="handleStartChallenge"
          >
            {{ challengeButtonText }}
          </button>
          <button class="btn-back-bottom" @click="handleGoBack">Back</button>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, nextTick } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, FreeMode } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/free-mode'
import PromotionDetailSidebar from './PromotionDetailSidebar.vue'
import { useStickyContentHeight } from '@/composables/useStickyContentHeight'
import { usePromPageParticipateStore } from '@/stores/prom-page-participate'
import { useAuthStore } from '@/stores/auth-dialog'
import { useAnchorScroll } from '@/composables/useAnchorScroll'
import { ROUTES } from '@/constants/routes'
import { trackType3 } from '@/server/api/save-event-tracking-log'
import communityTwitterIcon from '@/assets/images/home/community-twitter.png'

defineOptions({
  name: 'FreeChallengeDetail'
})

// 使用内容高度检测组合式函数
const { contentRef, containerHeight, updateHeight } = useStickyContentHeight()

// 使用认证 store
const { checkIsLogin } = useAuthStore()

// 使用锚点滚动hook
const { navigateAndScroll } = useAnchorScroll()

// 使用活动参与数据 store
const promPageParticipateStore = usePromPageParticipateStore()

// 评论区 Swiper 引用
const commentSwiperRef = ref(null)

// 处理跑马灯数据
const displayMarqueeList = computed(() => {
  const originalList = promPageParticipateStore.marqueeDataList
  if (originalList.length === 0) {
    // 如果没有数据，返回空数组让占位符显示
    return []
  }

  // 如果数据少于2条，重复数据以确保循环滚动效果
  if (originalList.length < 2) {
    const repeatedList = []
    for (let i = 0; i < 2; i++) {
      repeatedList.push(...originalList)
    }
    return repeatedList
  }

  return originalList
})

// 处理评论数据
const displayCommentList = computed(() => {
  const originalList = promPageParticipateStore.commentList
  if (originalList.length === 0) {
    return []
  }

  // 为每个评论添加随机头像颜色
  return originalList.map(comment => {
    const { backgroundColor, textColor } = getRandomLightColor()
    return {
      ...comment,
      avatarColor: backgroundColor,
      textColor: textColor
    }
  })
})

// 用户是否已参与活动
const isUserParticipated = computed(() => {
  return promPageParticipateStore.isParticipate
})

// 挑战按钮文案
const challengeButtonText = computed(() => {
  return isUserParticipated.value ? 'Participated in the event' : 'Start Free Challenge Now'
})

// 免费挑战的查询参数（固定为免费挑战的参数）
const challengeQuery = computed(() => ({
  challengeType: 0, // 2-step challenge
  accountType: 'basic', // V Basic
  balance: 1000 // $1K
}))

// 生成随机浅色背景
const getRandomLightColor = () => {
  const h = Math.floor(Math.random() * 360)
  const s = Math.floor(Math.random() * 30) + 70 // Saturation between 70% and 100%
  const l = Math.floor(Math.random() * 10) + 85 // Lightness between 85% and 95%
  const textColor = l > 90 ? '#555555' : '#333333'
  return {
    backgroundColor: `hsl(${h}, ${s}%, ${l}%)`,
    textColor: textColor
  }
}

// 获取用户名缩写
const getInitials = name => {
  if (!name) return ''
  const nameParts = name.split(' ').filter(Boolean)
  if (nameParts.length === 1) {
    return nameParts[0].charAt(0).toUpperCase()
  }
  if (nameParts.length > 1) {
    return (nameParts[0].charAt(0) + nameParts[nameParts.length - 1].charAt(0)).toUpperCase()
  }
  return ''
}

// 获取用户handle
const getHandle = name => {
  if (!name) return ''
  return `@${name.replace(/\s+/g, '_').toLowerCase()}`
}

// 处理评论内容
const getProcessedContent = content => {
  if (!content) return ''
  // 如果包含 ||，则取后面的部分
  const parts = content.split('||')
  return parts.length > 1 ? parts[1].trim() : content
}

// 评论区鼠标事件处理
const handleCommentMouseEnter = () => {
  if (commentSwiperRef.value && commentSwiperRef.value.swiper) {
    commentSwiperRef.value.swiper.autoplay.pause()
  }
}

const handleCommentMouseLeave = () => {
  if (commentSwiperRef.value && commentSwiperRef.value.swiper) {
    commentSwiperRef.value.swiper.autoplay.resume()
  }
}

// 重新启动评论区 autoplay
const restartCommentAutoplay = () => {
  nextTick(() => {
    if (commentSwiperRef.value && commentSwiperRef.value.swiper) {
      const swiper = commentSwiperRef.value.swiper
      swiper.autoplay.stop()
      swiper.autoplay.start()
    }
  })
}

// 处理导航项点击
const handleNavItemClick = (item, index) => {
  // 对于Key Takeaways类型的导航项，可以在这里处理页面内滚动等逻辑
  if (item.type === 'content') {
    console.log('Content navigation clicked:', item.id)
    // TODO: 添加滚动到对应内容区域的逻辑
  }
}

// 处理侧边栏折叠状态
const handleNavToggle = isOpen => {
  console.log('Side nav toggled:', isOpen)
  // 侧边栏状态变化时重新检测内容高度
  updateHeight()
}

// 处理开始挑战按钮点击
const handleStartChallenge = () => {
  // 如果用户已参与，则不执行任何操作
  if (isUserParticipated.value) {
    return
  }

  // 检查用户登录状态
  if (!checkIsLogin()) {
    return
  }

  // 添加购买挑战埋点
  // trackType3._trackBuyChallenge()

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
// 组件挂载
onMounted(async () => {
  try {
    // 获取活动参与数据
    await promPageParticipateStore.fetchPromPageParticipateData({ variable: '1' })

    // 延迟启动评论区 autoplay
    setTimeout(() => {
      restartCommentAutoplay()
    }, 1000)
  } catch (error) {
    console.error('Failed to fetch promotion participate data:', error)
  }
})
</script>

<style lang="scss" scoped>
.free-challenge-detail-page {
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
  background-image: url('@/assets/images/promotion/free-challenge/banner-background.png');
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
  width: 7rem;
  background: linear-gradient(91deg, #fff 34.23%, #93b7ff 51.88%, #fff 66.89%);
  font-size: 0.6rem;
  font-weight: 600;
  font-style: normal;
  line-height: 1.2;
  text-transform: capitalize;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.reward-amount {
  display: inline-flex;
  align-items: center;
  width: 4.7rem;
  height: 0.6rem;
  margin-top: 0.3rem;
  padding: 0.12rem 0.24rem;
  background: linear-gradient(90deg, #3b76ec 27.09%, rgb(33 67 134 / 0%) 100%);
  color: #fff;
  gap: 0.08rem;
  -webkit-text-fill-color: currentcolor;
  font-size: 0.26rem;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: 1;
  text-transform: capitalize;

  .reward-label {
  }

  .reward-value {
    display: inline-flex;
    align-items: center;
    gap: 0.08rem;
  }

  .reward-icon {
    display: inline-block;
    content: '';
    width: 0.4rem;
    height: 0.4rem;
    background-image: url('@/assets/images/promotion/free-challenge/banner-background_icon-3.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .reward-text {
  }
}

.banner-image img {
  width: 4rem;
}

.stats-and-ticker-section {
  position: absolute;
  bottom: 0;
  left: 50%;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 11.6rem;
  height: 1.34rem;
  transform: translateX(-50%);
  gap: 2rem;
}

.stats-container {
  display: flex;
  gap: 0.3rem;
}

.stat-item {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 2.12rem;
  height: 1rem;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;

  .label {
    margin: 0 0 0 0.3rem;
    color: #fff;
    font-size: 0.13rem;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
  }

  .value {
    margin: 0 0 0 0.3rem;
    color: #fff;
    font-size: 0.28rem;
    font-weight: 700;
    text-align: center;
    font-style: normal;
    line-height: normal;
  }
}

.stat-item-1 {
  background-image: url('@/assets/images/promotion/free-challenge/banner-background_icon-1.png');
}

.stat-item-2 {
  background-image: url('@/assets/images/promotion/free-challenge/banner-background_icon-2.png');
}

.ticker-container {
  width: 5.33rem;
  height: 0.5rem;
  background: linear-gradient(180deg, rgb(71 129 244 / 68%) 0%, rgb(71 129 244 / 0%) 100%);
  border-radius: 0.25rem;
  border: 1px solid #fff;
  flex-shrink: 0;
  overflow: hidden;
}

.ticker-swiper {
  width: 100%;
  height: 100%;
}

:deep(.swiper-slide) {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.ticker-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0.12rem 0.2rem;
}

.ticker-item {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 0.28rem;
  margin: 0;
  color: #fff;
  font-family: Roboto;
  font-size: 0.16rem;
  font-weight: 400;
  font-style: normal;
  line-height: 0.28rem;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ticker-placeholder {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}

.main-content-wrapper {
  position: relative;
  display: flex;
  padding-top: 1rem;

  .side-nav {
    // position: absolute;
  }
}

.content-area {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;

  // max-width: 11.6rem;
  margin: 0 auto;
  padding: 1rem 0 1.5rem;
  flex-grow: 1;
}

.section-title {
  margin-bottom: 0.32rem;
  color: #f4f4f4;
  font-size: 0.36rem;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.sponsors-section {
  width: 100%;
  max-width: 11.6rem;
}

.sponsor-card {
  display: flex;
  align-items: center;
  gap: 1.18rem;
  background-size: cover;
  background-position: center;
}

.sponsor-logo {
  flex-shrink: 0;
  width: 5.52rem;
  height: 3.3rem;
  background-image: url('@/assets/images/promotion/free-challenge/event-sponsors-card.webp');
  background-size: cover;
  background-position: center;
}

.sponsor-description {
  flex-grow: 1;
}

.sponsor-description-text {
  color: #ececec;
  font-size: 0.18rem;
  font-weight: 400;
  margin-bottom: 0.3rem;
  font-style: normal;
  line-height: normal;
}

.sponsor-note {
  color: #ececec;
  font-size: 0.14rem;
  font-weight: 400;
  margin-top: 0.12rem;
  margin-bottom: 0.16rem;
  font-style: normal;
  line-height: normal;
}

.youtube-link {
  display: inline-flex;
  align-items: center;
  padding: 0.1rem 0.2rem;
  background: $primary-color;
  gap: 0.1rem;
  text-decoration: none;
  border-radius: 8px;
  color: #ececec;
  font-size: 0.18rem;
  font-style: normal;
  font-weight: 400;
  line-height: normal;

  &:hover {
    opacity: 0.8;
  }

  .youtube-icon {
    width: 0.32rem;
    height: 0.32rem;
    background-image: url('@/assets/images/promotion/free-challenge/event-sponsors-card_icon-1.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    flex-shrink: 0;
  }
}

.activity-rules-section {
  width: 100%;
  max-width: 11.6rem;
  margin-top: 1.4rem;
  text-align: center;
}

.timeline {
  position: relative;
  width: 100%;
  max-width: 11.6rem;
  height: 0.23rem;
  margin: 0.5rem auto;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-1.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.timeline-label {
  position: absolute;
  bottom: -0.6rem;
  left: 50%;
  color: #fff;
  font-size: 0.18rem;
  font-weight: 400;
  text-align: center;
  transform: translateX(-50%);
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.steps-container {
  display: flex;
  width: 100%;
  max-width: 11.6rem;
  height: 1.4rem;
  margin-top: 1rem;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-2.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  font-size: 0.18rem;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  text-transform: capitalize;
}

.step {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 2.9rem;
  height: 1rem;
  padding: 0.04rem 0;
  color: #fff;
}

.step-label {
}

.step-details {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  gap: 0.1rem;

  .step-details-text {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 0.18rem;
    font-weight: 400;
    line-height: 1.2;
    text-transform: capitalize;

    .step-details-text-1 {
      color: var(---, #97a3ba);
      font-family: Poppins;
      font-size: 16px;
      font-weight: 400;
      text-align: center;
      font-style: normal;
      line-height: 1.2;
      text-transform: capitalize;
    }

    .step-details-text-2 {
      color: #fff;
      font-size: 0.2rem;
      font-style: normal;
      font-weight: 600;
      line-height: 1.2;
      text-transform: capitalize;
    }
  }
}

.step-badge {
  width: 0.44rem;
  height: 0.44rem;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.step-badge-1 {
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-3.png');
}

.step-badge-2 {
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-4.png');
}

.step-1 {
}

.step-2 {
  margin-top: 0.35rem;
}

.step-funded {
  margin-top: 0.7rem;
  width: 5.8rem;
  height: 0.7rem;

  .step-label {
    margin-left: -2.9rem;
  }
}

.final-challenge {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background: url('@/assets/images/promotion/free-challenge/final-challenge-bg.png') no-repeat
    center/contain;
  margin-top: 0.44rem;
  gap: 0.24rem;
}

.challenge-decoration-left {
  width: 1.1rem;
  height: 1.03rem;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-5.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.challenge-decoration-right {
  right: -1rem;
  width: 1.1rem;
  height: 1.03rem;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-6.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.challenge-text-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 1.03rem;
}

.challenge-text {
  color: #fff;
  font-size: 0.24rem;
  font-weight: 400;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.victory-condition {
  color: $primary-light-blue;
  font-size: 0.18rem;
  font-weight: 400;
  text-align: center;
  margin-top: 0.1rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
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
}

.challenge-now-caontainer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 8.67rem;
  height: 1.1rem;
  margin: 0 auto;
  padding: 0.22rem 0.29rem;
  background: rgb(255 255 255 / 10%);
  border-radius: 10px;
  border: 2px solid $primary-color;
}

.challenge-now-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.2rem;
}

.challenge-now-icon {
  width: 0.65rem;
  height: 0.65rem;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-7.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.challenge-now-text {
  color: #f4f4f4;
  font-size: 0.24rem;
  font-weight: 700;
  text-align: center;
  text-transform: capitalize;
  font-style: normal;
  line-height: normal;
}

.btn-start-challenge {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 2.47rem;
  height: 0.48rem;
  padding: 0 0.2rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  gap: 0.08rem;
  border-radius: 1.5rem;
  background: linear-gradient(90deg, #5890ff 0%, #05f 100%);

  &:hover {
    opacity: 0.8;
  }

  &.btn-disabled {
    background: linear-gradient(90deg, #666 0%, #999 100%);
    cursor: not-allowed;
    opacity: 0.6;

    &:hover {
      opacity: 0.6;
    }
  }
}

.btn-text {
  color: #fff;
  font-size: 0.14rem;
  font-weight: 600;
  text-transform: capitalize;
  white-space: nowrap;
  flex-shrink: 0;
  font-style: normal;
  line-height: normal;
}

.btn-icon {
  width: 0.18rem;
  height: 0.18rem;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-8.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  flex-shrink: 0;
}

.participation-process-section {
  margin-top: 1.4rem;
  text-align: center;
}

.process-image-container {
  position: relative;
  display: inline-block;
  width: 100%;
  margin: 0.32rem auto 0;
}

.process-image {
  display: block;
  width: 100%;
  max-width: 11.6rem;
  height: auto;
}

.step-descriptions {
  position: absolute;
  top: 1.6rem;
  left: 0;
  display: flex;
  align-items: space-between;
  width: 100%;
  max-width: 11.6rem;
  gap: 2rem;
}

.step-desc {
  display: flex;
  flex-direction: column;
  flex: 1;
  text-align: center;
}

.step-desc-2 {
  flex: 1.5;
  margin-left: -0.2rem;
}

.step-title {
  color: #f4f4f4;
  font-size: 0.24rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 0.1rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.step-text {
  color: #f4f4f4;
  font-size: 0.16rem;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: 120%; /* 19.2px */

  div {
    margin-bottom: 0.02rem;
  }

  div:last-child {
    margin-bottom: 0;
  }
}

.quick-participate-text {
  width: 100%;
  margin: 0.5rem auto 0;
  color: $primary-color;
  font-size: 0.22rem;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: 120%; /* 26.4px */
  text-transform: capitalize;

  strong {
    font-weight: 600;
  }
}

// 评论区域样式
.community-reviews-section {
  width: 100%;
  padding: 1.4rem 0.5rem 0;
  text-align: center;

  .reviews-container {
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      z-index: 2;
      width: 0.4rem;
      height: 100%;
      background: linear-gradient(to right, $primary-color-background 0%, transparent 100%);
      pointer-events: none;
    }

    &::after {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      z-index: 2;
      width: 0.4rem;
      height: 100%;
      background: linear-gradient(to left, $primary-color-background 0%, transparent 100%);
      pointer-events: none;
    }
  }

  .reviews-swiper {
    width: 100%;
    height: auto;
    overflow: visible;

    .swiper-wrapper {
      transition-timing-function: linear;
    }
  }

  .reviews-grid-slide {
    width: auto;
    height: auto;
    margin: 0 0.16rem;
  }

  .reviews-grid {
    display: flex;
    gap: 0.32rem;
    width: max-content;
  }

  .review-card {
    display: flex;
    flex-direction: column;
    width: 3.3rem;
    padding: 0.25rem;
    background: linear-gradient(180deg, rgb(255 255 255 / 3%) 35.96%, rgb(0 85 255 / 20%) 108.98%);
    box-sizing: border-box;
    border-radius: 0.24rem;
    border: 0.01rem solid rgb(167 197 255 / 20%);
    transition: transform 0.3s ease-in-out;
    max-height: 5rem;

    &:hover {
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 0.16rem;
      flex-shrink: 0;
    }

    .reviewer-info {
      display: flex;
      align-items: center;
      gap: 0.12rem;
      flex: 1;
    }

    .community-icon-link {
      width: 0.4rem;
      height: 0.4rem;
      transition: opacity 0.3s ease-in-out;
      border-radius: 0.12rem;
      flex-shrink: 0;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      &:hover {
        opacity: 0.8;
      }
    }

    .avatar-placeholder {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 0.56rem;
      height: 0.56rem;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
      font-size: 0.18rem;
      font-weight: 600;
      text-transform: uppercase;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .name-handle {
      display: flex;
      flex-direction: column;
      gap: 0.02rem;
      max-width: 1.4rem;
    }

    .reviewer-name {
      color: #fff;
      font-size: 0.14rem;
      font-weight: 700;
      line-height: 0.2rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .country-code {
      color: $primary-light-blue;
      font-size: 0.11rem;
      font-weight: 400;
      line-height: 0.14rem;
    }

    .review-text {
      display: -webkit-box;
      color: #fff;
      font-size: 0.16rem;
      font-weight: 400;
      font-style: normal;
      line-height: 0.24rem;
      overflow: hidden;
      text-overflow: ellipsis;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 6;
      margin-bottom: 0.12rem;
      text-align: left;
    }
  }

  .no-comments-placeholder {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 2rem;
    color: #999;
    font-size: 0.18rem;
  }
}

@media (width <= 768px) {
  .banner-section {
    height: 5rem;
    padding: 0 0.5rem;
  }

  .banner-content {
    flex-direction: column;
    width: 100%;
    max-width: 8rem;
    gap: 0.3rem;
  }

  .banner-text {
    width: 100%;
    font-size: 0.4rem;
  }

  .reward-amount {
    display: flex;
    justify-content: center;
    width: 3.5rem;
    height: 0.45rem;
    font-size: 0.2rem;
  }

  .stats-and-ticker-section {
    display: flex;
    width: 100%;
    max-width: 8rem;
    height: 0.9rem;
    padding: 0.3rem;
    gap: 0.5rem;
  }

  .stats-container {
    justify-content: center;
  }

  .stat-item {
    width: 1.8rem;
    height: 0.8rem;

    .label {
      font-size: 0.11rem;
    }

    .value {
      font-size: 0.22rem;
    }
  }

  .ticker-container {
    width: 100%;
    max-width: 7rem;
    height: 0.4rem;
  }

  .ticker-content {
    padding: 0.1rem 0.15rem;
  }

  .ticker-item {
    height: 0.24rem;
    font-size: 0.14rem;
    line-height: 0.24rem;
  }

  .content-area {
    // max-width: 8rem;
    padding: 1rem 0.5rem;
  }

  .section-title {
    font-size: 0.3rem;
    margin-bottom: 0.25rem;
  }

  .sponsor-card {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }

  .sponsor-logo {
    width: 4rem;
    height: 2.4rem;
    margin: 0 auto;
  }

  .sponsor-description-text {
    font-size: 0.16rem;
    margin-bottom: 0.25rem;
  }

  .sponsor-note {
    font-size: 0.12rem;
    margin-bottom: 0.12rem;
  }

  .youtube-link {
    padding: 0.08rem 0.15rem;
    font-size: 0.16rem;

    .youtube-icon {
      width: 0.28rem;
      height: 0.28rem;
    }
  }

  .timeline {
    width: 100%;
    max-width: 8rem;
    height: 0.18rem;
  }

  .timeline-label {
    bottom: -0.5rem;
    font-size: 0.16rem;
  }

  .steps-container {
    width: 100%;
    max-width: 8rem;
    height: 1.2rem;
    font-size: 0.16rem;
  }

  .step {
    width: 2.5rem;
    height: 0.8rem;
  }

  .step-details {
    .step-details-text {
      font-size: 0.16rem;

      .step-details-text-1 {
        font-size: 14px;
      }

      .step-details-text-2 {
        font-size: 0.18rem;
      }
    }
  }

  .step-badge {
    width: 0.38rem;
    height: 0.38rem;
  }

  .step-2 {
    margin-top: 0.33rem;
  }

  .step-funded {
    margin-top: 0.58rem;
    width: 5rem;
    height: 0.6rem;

    .step-label {
      margin-left: -2.5rem;
    }
  }

  .challenge-text {
    font-size: 0.2rem;
  }

  .victory-condition {
    font-size: 0.16rem;
  }

  .rules-text {
    font-size: 0.16rem;
    max-width: 8rem;
  }

  .challenge-now-caontainer {
    width: 100%;
    max-width: 7rem;
    height: 0.9rem;
    padding: 0.18rem 0.25rem;
  }

  .challenge-now-icon {
    width: 0.55rem;
    height: 0.55rem;
  }

  .challenge-now-text {
    font-size: 0.2rem;
  }

  .btn-start-challenge {
    width: 2.2rem;
    height: 0.42rem;
    font-size: 0.12rem;
  }

  .btn-text {
    font-size: 0.12rem;
  }

  .btn-icon {
    width: 0.16rem;
    height: 0.16rem;
  }

  .participation-process-section {
    margin-top: 1.2rem;
  }

  .process-image-container {
    margin: 0.25rem auto 0;
  }

  .process-image {
    width: 100%;
    max-width: 8rem;
  }

  .step-descriptions {
    top: 0.8rem;
    width: 100%;
    max-width: 8rem;
    gap: 1.2rem;
  }

  .step-desc-2 {
    flex: 1.3;
    margin-left: -0.15rem;
  }

  .step-title {
    font-size: 0.2rem;
    margin-bottom: 0.08rem;
  }

  .step-text {
    font-size: 0.14rem;
  }

  .quick-participate-text {
    margin: 1rem auto 0;
    font-size: 0.18rem;
  }

  // 移动端评论区域样式
  .community-reviews-section {
    padding: 1rem 0 0;

    .reviews-container {
      max-width: 8rem;
    }

    .reviews-grid {
      gap: 0.24rem;
    }

    .review-card {
      width: 2.8rem;
      padding: 0.2rem;
      max-height: 4rem;

      .reviewer-name {
        font-size: 0.12rem;
        line-height: 0.18rem;
      }

      .country-code {
        font-size: 0.09rem;
        line-height: 0.12rem;
      }

      .community-icon-link {
        width: 0.32rem;
        height: 0.32rem;
      }

      .review-text {
        font-size: 0.14rem;
        line-height: 0.2rem;
        -webkit-line-clamp: 5;
      }
    }
  }
}

// 底部按钮模块样式
.bottom-button-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.24rem;
  width: 100%;
  max-width: 4.5rem;
  margin: 1.4rem auto 1rem;

  // padding: 1.4rem 0;
}

.btn-start-challenge-bottom,
.btn-back-bottom {
  width: 4.54rem;
  height: 0.48rem;
  color: $primary-color;
  font-family: Poppins;
  font-size: 0.14rem;
  font-weight: 600;
  border-radius: 0.04rem;
  border: 1px solid transparent;
  cursor: pointer;
  text-transform: capitalize;
  font-style: normal;
  line-height: normal;
}

.btn-start-challenge-bottom {
  background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
  color: #fff;

  &:hover {
    opacity: 0.8;
  }

  &.btn-disabled {
    background: linear-gradient(90deg, #666 0%, #999 100%);
    cursor: not-allowed;
    opacity: 0.6;

    &:hover {
      opacity: 0.6;
    }
  }
}

.btn-back-bottom {
  background: #fff;
  color: $primary-color;
  border: 1px solid #eee;

  &:hover {
    opacity: 0.8;
  }
}

// 移动端底部按钮模块样式
@media (width <= 768px) {
  .bottom-button-section {
    max-width: 80%;
  }

  .btn-start-challenge-bottom,
  .btn-back-bottom {
    height: 0.5rem;
    font-size: 0.16rem;
  }
}
</style>
