<template>
  <div class="free-challenge-detail">
    <nav-bar
      :title="t('PROMOTIONS.PROMOTION.DETAIL_TITLE')"
      :show-back="true"
      :callback="handleGoBack"
      bg-color="transparent"
    />
    <!-- 可滚动内容区域（包含banner和主内容） -->
    <div class="scrollable-content">
      <!-- 顶部横幅区域 -->
      <div class="banner-section">
        <div class="banner-content">
          <!-- 文案区域 -->
          <div class="banner-text-area">
            <div class="main-title">
              <span class="main-title-1">Free $1000 Challenge</span>
              <br />
              <span class="main-title-2">For All</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 统计数据和滚动通知区域（在banner外部） -->
      <div class="stats-and-ticker-section">
        <!-- 奖励信息区域 -->
        <div class="reward-info">
          <div class="reward-label">Reward Amount:</div>
          <svg
            class="reward-value-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M6.83383 2.40517C5.44412 2.48677 4.29964 3.61747 4.20622 5.00462C4.10111 6.63656 5.38572 8.00039 6.99733 8.00039C8.55054 8.00039 9.80012 6.74147 9.80012 5.20278C9.8118 3.59416 8.45712 2.31192 6.83383 2.40517Z"
              fill="#97A3BA"
            />
            <path
              d="M2.5918 10.7651C2.5918 9.28106 5.52873 8.53906 7.0018 8.53906C8.47487 8.53906 11.4118 9.28106 11.4118 10.7558V11.8781C11.4118 12.0821 11.2461 12.2491 11.0435 12.2491H2.96006C2.75752 12.2491 2.5918 12.0821 2.5918 11.8781V10.7651Z"
              fill="#97A3BA"
            />
          </svg>
          <div class="reward-value">$20/Person</div>
        </div>
        <div class="ticker-container">
          <div class="ticker-wrapper">
            <div
              class="ticker-content"
              :class="{ 'ticker-animate': displayMarqueeList.length > 0 }"
            >
              <template v-if="displayMarqueeList.length > 0">
                <!-- 第一组数据 -->
                <span
                  v-for="(item, index) in displayMarqueeList"
                  :key="`first-${item.userName || 'user'}-${item.createTime || Date.now()}-${index}`"
                  class="ticker-item"
                >
                  {{ item.displayText }}
                </span>
                <!-- 第二组数据（用于无缝循环） -->
                <span
                  v-for="(item, index) in displayMarqueeList"
                  :key="`second-${item.userName || 'user'}-${item.createTime || Date.now()}-${index}`"
                  class="ticker-item"
                >
                  {{ item.displayText }}
                </span>
              </template>
            </div>
          </div>
        </div>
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
      </div>

      <!-- Event Sponsors 部分 -->
      <!-- <section class="sponsors-section">
        <div class="section-title">Event Sponsors</div>
        <div class="sponsor-container">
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
      </section> -->

      <!-- Activity Rules 部分 -->
      <section class="activity-rules-section">
        <h2 class="section-title">Activity Rules</h2>

        <div class="activity-rules-container">
          <!-- 挑战流程图 -->
          <div class="challenge-flow">
            <div class="final-challenge-banner">
              <div class="challenge-decoration-left"></div>
              <div class="challenge-text-container">
                <div class="challenge-text">Final Challenge Profit Reached $62.5</div>
                <div class="victory-condition">Victory Condition:</div>
              </div>
              <div class="challenge-decoration-right"></div>
            </div>

            <!-- 阶梯图片 -->
            <div class="steps-diagram">
              <img
                src="@/assets/images/promotion/free-challenge/activity-rules_icon-9.png"
                alt="Challenge Steps"
                class="steps-image"
              />

              <!-- 步骤标签 -->
              <div class="step-labels">
                <div class="step-label step-1-label">
                  <div class="step-number">STEP1</div>
                  <div class="step-details">
                    <div class="step-info">
                      <div class="step-days">4days</div>
                      <div class="step-profit">10% Profit</div>
                    </div>
                    <div class="step-badge step-badge-1"></div>
                  </div>
                </div>

                <div class="step-label step-2-label">
                  <div class="step-number">STEP2</div>
                  <div class="step-details">
                    <div class="step-info">
                      <div class="step-days">4days</div>
                      <div class="step-profit">5% Profit</div>
                    </div>
                    <div class="step-badge step-badge-2"></div>
                  </div>
                </div>

                <div class="step-label funded-label">
                  <div class="step-number">Funded Account</div>
                  <div class="step-details">
                    <div class="step-info">
                      <div class="step-days">14 Days</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 时间轴 -->
            <div class="timeline"></div>
            <div class="timeline-label">The Entire Activity Challenge Period</div>
          </div>

          <!-- 规则文本 -->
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

          <!-- 挑战按钮区域 -->
          <div class="challenge-now-container">
            <div class="challenge-now-content">
              <div class="challenge-text-area">
                <div class="main-challenge-text">Start Free Challenge Now</div>
                <div class="sub-challenge-text">Challenge now !</div>
              </div>
            </div>
            <!-- v-if="!isUserParticipated && promotion?.isParticipate !== 1" -->
            <button
              v-if="!isUserParticipated && promotion?.isParticipate !== 1"
              class="btn-arrow-right"
              @click="handleStartChallenge"
            >
              <el-icon><ArrowRightBold /></el-icon>
            </button>
          </div>
        </div>
      </section>

      <!-- Participation Process 部分 -->
      <section class="participation-process-section">
        <h2 class="section-title">Participation Process</h2>
        <div class="process-container">
          <!-- 左侧装饰条 -->
          <div class="process-sidebar"></div>

          <!-- 流程内容 -->
          <div class="process-flow">
            <!-- Step 1 -->
            <div class="process-step">
              <div class="step-content">
                <div class="step-icon step-icon-1"></div>
                <div class="step-info">
                  <div class="step-title">Step 1</div>
                  <div class="step-text">Register</div>
                </div>
              </div>
            </div>

            <!-- Step 2 -->
            <div class="process-step">
              <div class="step-content">
                <div class="step-icon step-icon-2"></div>
                <div class="step-info">
                  <div class="step-title">Step 2</div>
                  <div class="step-text">Click the banner on the home page</div>
                </div>
              </div>
            </div>

            <!-- Step 3 -->
            <div class="process-step">
              <div class="step-content">
                <div class="step-icon step-icon-3"></div>
                <div class="step-info">
                  <div class="step-title">Step 3</div>
                  <div class="step-text">Get a free challenge account</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 评论区域 -->
      <section class="community-reviews-section">
        <div class="reviews-container">
          <!-- 第一排：向右滚动 -->
          <div class="review-row">
            <Swiper
              v-if="firstRowComments.length"
              class="reviews-swiper"
              :modules="[Autoplay]"
              :slides-per-view="'auto'"
              :space-between="12"
              :loop="true"
              :autoplay="{
                delay: 0,
                disableOnInteraction: false,
                reverseDirection: false
              }"
              :speed="60000"
              :allow-touch-move="true"
              ref="firstRowSwiperRef"
              @touchstart="handleFirstRowTouchStart"
              @touchend="handleFirstRowTouchEnd"
            >
              <SwiperSlide
                v-for="(comment, index) in firstRowComments"
                :key="`first-row-${index}`"
                class="review-slide"
              >
                <div class="review-card">
                  <div class="card-content">
                    <!-- 第一部分：头像 -->
                    <div
                      class="avatar-placeholder"
                      :style="{
                        backgroundColor: comment.avatarColor,
                        color: comment.textColor
                      }"
                    >
                      <img v-if="comment.picUrl" :src="comment.picUrl" :alt="comment.initials" />
                      <span v-else>{{ comment.initials }}</span>
                    </div>

                    <!-- 第二部分：名字首字母和国旗（竖直排布） -->
                    <div class="name-and-flag">
                      <div class="reviewer-name">{{ comment.initials }}</div>
                      <div
                        v-if="comment.countryCode"
                        :class="['flag-icon', `flag-icon-${comment.countryCode.toLowerCase()}`]"
                      ></div>
                    </div>

                    <!-- 第三部分：评论内容 -->
                    <div class="review-text">{{ comment.processedContent }}</div>
                  </div>
                </div>
              </SwiperSlide>

              <!-- 重复数据确保循环 -->
              <SwiperSlide
                v-for="(comment, index) in firstRowComments"
                :key="`first-row-duplicate-${index}`"
                class="review-slide"
              >
                <div class="review-card">
                  <div class="card-content">
                    <!-- 第一部分：头像 -->
                    <div
                      class="avatar-placeholder"
                      :style="{
                        backgroundColor: comment.avatarColor,
                        color: comment.textColor
                      }"
                    >
                      <img v-if="comment.picUrl" :src="comment.picUrl" :alt="comment.initials" />
                      <span v-else>{{ comment.initials }}</span>
                    </div>

                    <!-- 第二部分：名字首字母和国旗（竖直排布） -->
                    <div class="name-and-flag">
                      <div class="reviewer-name">{{ comment.initials }}</div>
                      <div
                        v-if="comment.countryCode"
                        :class="['flag-icon', `flag-icon-${comment.countryCode.toLowerCase()}`]"
                      ></div>
                    </div>

                    <!-- 第三部分：评论内容 -->
                    <div class="review-text">{{ comment.processedContent }}</div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>

          <!-- 第二排：向左滚动 -->
          <div class="review-row">
            <Swiper
              v-if="secondRowComments.length"
              class="reviews-swiper"
              :modules="[Autoplay]"
              :slides-per-view="'auto'"
              :space-between="12"
              :loop="true"
              :autoplay="{
                delay: 0,
                disableOnInteraction: false,
                reverseDirection: true
              }"
              :speed="60000"
              :allow-touch-move="true"
              ref="secondRowSwiperRef"
              @touchstart="handleSecondRowTouchStart"
              @touchend="handleSecondRowTouchEnd"
            >
              <SwiperSlide
                v-for="(comment, index) in secondRowComments"
                :key="`second-row-${index}`"
                class="review-slide"
              >
                <div class="review-card">
                  <div class="card-content">
                    <!-- 第一部分：头像 -->
                    <div
                      class="avatar-placeholder"
                      :style="{
                        backgroundColor: comment.avatarColor,
                        color: comment.textColor
                      }"
                    >
                      <img v-if="comment.picUrl" :src="comment.picUrl" :alt="comment.initials" />
                      <span v-else>{{ comment.initials }}</span>
                    </div>

                    <!-- 第二部分：名字首字母和国旗（竖直排布） -->
                    <div class="name-and-flag">
                      <div class="reviewer-name">{{ comment.initials }}</div>
                      <div
                        v-if="comment.countryCode"
                        :class="['flag-icon', `flag-icon-${comment.countryCode.toLowerCase()}`]"
                      ></div>
                    </div>

                    <!-- 第三部分：评论内容 -->
                    <div class="review-text">{{ comment.processedContent }}</div>
                  </div>
                </div>
              </SwiperSlide>

              <!-- 重复数据确保循环 -->
              <SwiperSlide
                v-for="(comment, index) in secondRowComments"
                :key="`second-row-duplicate-${index}`"
                class="review-slide"
              >
                <div class="review-card">
                  <div class="card-content">
                    <!-- 第一部分：头像 -->
                    <div
                      class="avatar-placeholder"
                      :style="{
                        backgroundColor: comment.avatarColor,
                        color: comment.textColor
                      }"
                    >
                      <img v-if="comment.picUrl" :src="comment.picUrl" :alt="comment.initials" />
                      <span v-else>{{ comment.initials }}</span>
                    </div>

                    <!-- 第二部分：名字首字母和国旗（竖直排布） -->
                    <div class="name-and-flag">
                      <div class="reviewer-name">{{ comment.initials }}</div>
                      <div
                        v-if="comment.countryCode"
                        :class="['flag-icon', `flag-icon-${comment.countryCode.toLowerCase()}`]"
                      ></div>
                    </div>

                    <!-- 第三部分：评论内容 -->
                    <div class="review-text">{{ comment.processedContent }}</div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>

          <!-- 没有评论时的占位符 -->
          <div v-if="!displayCommentList.length" class="no-comments-placeholder">
            <p>No comments available yet.</p>
          </div>
        </div>
      </section>

      <!-- 底部按钮区域 -->
      <section class="bottom-button-section">
        <van-button
          block
          class="btn-start-challenge-bottom"
          :class="{ 'btn-disabled': isUserParticipated || promotion?.isParticipate === 1 }"
          :disabled="isUserParticipated || promotion?.isParticipate === 1"
          :loading="participateLoading"
          @click="handleStartChallenge"
        >
          {{ challengeButtonText }}
        </van-button>
        <van-button block class="btn-back-bottom" @click="handleGoBack"> Back </van-button>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'
import { _formatDateStr } from '@/utils'
import { joinPromotionsApi } from '@/server/api/join-promotions'
import { checkJoinPromotionsApi } from '@/server/api/check-join-promotions'
import { showToast, showLoadingToast, closeToast } from 'vant'
import Cookies from 'js-cookie'
import { useAuthStore } from '@/stores/auth-dialog'
import { trackType4 } from '@/server/api/save-event-tracking-log'
import NavBar from '@/components/common/NavBar.vue'
import { usePromPageParticipateStore } from '@/stores/prom-page-participate'
import { ArrowRightBold } from '@element-plus/icons-vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

const props = defineProps({
  promotion: {
    type: Object,
    required: true
  }
})

const { checkIsLogin } = useAuthStore()
const { t } = useI18n()
const route = useRoute()
const router = useRouter()

// 使用活动参与数据 store
const promPageParticipateStore = usePromPageParticipateStore()

const participateLoading = ref(false)
const receiveLoading = ref(false)
const canReceive = ref(false)
const countdownTimer = ref(null)

// 评论区 Swiper 引用
const firstRowSwiperRef = ref(null)
const secondRowSwiperRef = ref(null)

// 处理跑马灯数据
const displayMarqueeList = computed(() => {
  const originalList = promPageParticipateStore.marqueeDataList
  if (originalList.length === 0) {
    // 如果没有数据，返回占位符数据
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

  // 使用API转换后的数据，不需要本地处理
  return originalList.map(comment => ({
    ...comment,
    avatarColor: comment.avatarColor?.backgroundColor || '#f0f0f0',
    textColor: comment.avatarColor?.textColor || '#333333'
  }))
})

// 第一排评论数据（向右滚动）
const firstRowComments = computed(() => {
  if (displayCommentList.value.length === 0) return []
  // 奇数索引的评论放在第一排
  return displayCommentList.value.filter((_, index) => index % 2 === 0)
})

// 第二排评论数据（向左滚动）
const secondRowComments = computed(() => {
  if (displayCommentList.value.length === 0) return []
  // 偶数索引的评论放在第二排
  return displayCommentList.value.filter((_, index) => index % 2 === 1)
})

// 用户是否已参与活动
const isUserParticipated = computed(() => {
  return promPageParticipateStore.isParticipate
})

// 清理倒计时和toast
const clearCountdownAndToast = () => {
  if (countdownTimer.value) {
    clearInterval(countdownTimer.value)
    countdownTimer.value = null
    closeToast()
  }
}

// 检查是否可以参加领取优惠券
const checkCanReceive = async () => {
  try {
    const res = await checkJoinPromotionsApi({
      ftmoPromotionsLogId: props.promotion?.promotionsId
    })
    canReceive.value = res.code === '0000'
  } catch (error) {
    console.error('Failed to check promotion status:', error)
    canReceive.value = false
  }
}

// 参与活动
const handleParticipate = async () => {
  if (participateLoading.value) return
  try {
    // 添加活动详情页participate now埋点
    trackType4._trackParticipateNow(props.promotion?.promotionsId)

    if (!checkIsLogin()) return

    participateLoading.value = true
    // 跳转到add-challenge页面，并传递当前活动的价格
    await router.push({
      name: ROUTES.ADD_CHALLENGE,
      query: {
        balance: String(props.promotion?.balance)
      }
    })
  } finally {
    participateLoading.value = false
  }
}

// 领取活动优惠券
const handleReceive = async () => {
  if (receiveLoading.value) return
  try {
    if (!checkIsLogin()) return
    receiveLoading.value = true
    await joinPromotionsApi({
      ftmoPromotionsLogId: props.promotion?.promotionsId
    })
    await checkCanReceive()

    // 清除可能存在的旧定时器
    clearCountdownAndToast()

    // 显示倒计时 Toast
    const countdownSeconds = 8
    const toast = showLoadingToast({
      duration: 0,
      forbidClick: false,
      message: t('PROMOTIONS.DETAIL.RECEIVE_SUCCESS_WITH_COUNTDOWN', { seconds: countdownSeconds })
    })

    let second = countdownSeconds
    countdownTimer.value = setInterval(() => {
      second--
      if (second) {
        toast.message = t('PROMOTIONS.DETAIL.RECEIVE_SUCCESS_WITH_COUNTDOWN', { seconds: second })
      } else {
        clearCountdownAndToast()
        // 倒计时结束后跳转
        router.push({
          name: ROUTES.ADD_CHALLENGE,
          query: {
            couponId: props.promotion?.ftmoCouponsTypeConfigId
          }
        })
      }
    }, 1000)
  } catch (error) {
    console.error('Failed to receive promotion:', error)
    showToast(t('PROMOTIONS.DETAIL.RECEIVE_FAILED'))
  } finally {
    receiveLoading.value = false
  }
}

// 挑战按钮文案
const challengeButtonText = computed(() => {
  return isUserParticipated.value || props.promotion?.isParticipate === 1
    ? 'Participated in the event'
    : 'Start Free Challenge'
})

// 处理开始挑战按钮点击
const handleStartChallenge = async () => {
  if (isUserParticipated.value || props.promotion?.isParticipate === 1) return

  if (participateLoading.value) return
  try {
    // 添加活动详情页participate now埋点
    trackType4._trackParticipateNow(props.promotion?.promotionsId)

    if (!checkIsLogin()) return

    participateLoading.value = true
    // 跳转到add-challenge页面，并传递当前活动的价格
    await router.push({
      name: ROUTES.ADD_CHALLENGE,
      query: {
        balance: String(props.promotion?.balance || 1000)
      }
    })
  } finally {
    participateLoading.value = false
  }
}

// 处理返回按钮点击
const handleGoBack = () => {
  router.go(-1)
}

// 第一排触摸事件处理
const handleFirstRowTouchStart = () => {
  if (firstRowSwiperRef.value && firstRowSwiperRef.value.swiper) {
    firstRowSwiperRef.value.swiper.autoplay.pause()
  }
}

const handleFirstRowTouchEnd = () => {
  if (firstRowSwiperRef.value && firstRowSwiperRef.value.swiper) {
    firstRowSwiperRef.value.swiper.autoplay.resume()
  }
}

// 第二排触摸事件处理
const handleSecondRowTouchStart = () => {
  if (secondRowSwiperRef.value && secondRowSwiperRef.value.swiper) {
    secondRowSwiperRef.value.swiper.autoplay.pause()
  }
}

const handleSecondRowTouchEnd = () => {
  if (secondRowSwiperRef.value && secondRowSwiperRef.value.swiper) {
    secondRowSwiperRef.value.swiper.autoplay.resume()
  }
}

// 重新启动评论区 autoplay
const restartCommentAutoplay = () => {
  nextTick(() => {
    if (firstRowSwiperRef.value && firstRowSwiperRef.value.swiper) {
      const swiper = firstRowSwiperRef.value.swiper
      swiper.autoplay.stop()
      swiper.autoplay.start()
    }
    if (secondRowSwiperRef.value && secondRowSwiperRef.value.swiper) {
      const swiper = secondRowSwiperRef.value.swiper
      swiper.autoplay.stop()
      swiper.autoplay.start()
    }
  })
}

onMounted(async () => {
  try {
    // 获取活动参与数据
    await promPageParticipateStore.fetchPromPageParticipateData({ variable: '1' })

    // 检查是否可以参加活动
    if (props.promotion?.promotionType === 1) {
      checkCanReceive()
    }

    // 延迟启动评论区 autoplay
    setTimeout(() => {
      restartCommentAutoplay()
    }, 1000)
  } catch (error) {
    console.error('Failed to fetch promotion participate data:', error)
  }
})

// 组件卸载前清理定时器和toast
onBeforeUnmount(() => {
  clearCountdownAndToast()
})
</script>

<style lang="scss" scoped>
.free-challenge-detail {
  position: relative;
  width: 100%;
  height: 100%;

  // // display: flex;
  // // flex-direction: column;

  // width: 100%;
  // overflow: hidden;
  // touch-action: none;
  // overscroll-behavior: none;
  // height: calc(100% - var(--van-nav-bar-height) + 20px);
  // overflow-y: auto;

  padding-top: env(safe-area-inset-top);
  padding-top: constant(safe-area-inset-top);
  overflow: hidden auto;
  padding-bottom: env(safe-area-inset-bottom);
  padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
}

// 可滚动内容区域
.scrollable-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  overflow: 0 auto;
  background: #0d0e0f;
}

// 顶部横幅区域
.banner-section {
  position: relative;
  z-index: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 304px;
  padding: 40px 14px 20px;
  background: url('@/assets/images/promotion/free-challenge/banner-background_mobile.png') no-repeat
    center;
  text-align: center;
  background-size: cover;
}

.banner-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin-bottom: 15px;
}

.banner-icon-area {
  width: 160px;
  height: 160px;
  margin-bottom: 20px;

  // 3D图标已经包含在背景图中，这里预留空间用于精确定位
}

.banner-text-area {
  position: absolute;
  bottom: -30px;
  z-index: 100;
  text-align: center;

  .main-title {
    background: linear-gradient(91deg, #fff 34.23%, #93b7ff 51.88%, #fff 66.89%);
    color: #fff;
    font-size: 26px;
    font-weight: 700;
    margin-bottom: 10px;
    text-shadow:
      0 2px 8px rgb(0 0 0 / 30%),
      0 0 16px rgb(147 183 255 / 60%),
      0 0 32px rgb(147 183 255 / 30%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-style: normal;
    line-height: 1.2;
    text-transform: capitalize;

    .main-title-1 {
    }

    .main-title-2 {
      background: linear-gradient(91deg, #fff 34.23%, #93b7ff 51.88%, #fff 66.89%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .sub-title {
    color: #fff;
    font-size: 28px;
    font-weight: 700;
    line-height: 1.2;
    text-shadow: 0 2px 8px rgb(0 0 0 / 30%);
  }
}

// 奖励信息区域
.reward-info {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 0 20px;
  color: $primary-light-blue;
  font-size: 12px;
  font-weight: 400;
  text-align: center;
  gap: 4px;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
  text-shadow:
    0 0 8px rgb(151 163 186 / 60%),
    0 0 16px rgb(151 163 186 / 30%);

  .reward-label {
  }

  .reward-value {
  }

  .reward-value-icon {
    width: 14px;
    height: 14px;
    margin-bottom: 1px;
    filter: drop-shadow(0 0 4px rgb(151 163 186 / 50%));
  }
}

// 统计数据和滚动通知区域（在banner下方）
.stats-and-ticker-section {
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 30px 0 20px;
  gap: 15px;
}

.stats-container {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.stat-item {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  width: 120px;
  height: 57px;
  padding: 4px 0;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;

  .label {
    margin: 0 0 0 15px;
    color: #fff;
    font-size: 12px;
    font-weight: 400;
    text-align: center;
    margin-bottom: 4px;
    font-style: normal;
    line-height: 1;
    text-shadow:
      0 0 8px rgb(255 255 255 / 60%),
      0 0 16px rgb(255 255 255 / 30%);
  }

  .value {
    margin: 0 0 0 15px;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    font-style: normal;
    line-height: normal;
    text-shadow:
      0 0 6px rgb(255 255 255 / 80%),
      0 0 12px rgb(255 255 255 / 40%);
  }
}

.stat-item-1 {
  background-image: url('@/assets/images/promotion/free-challenge/banner-background_icon-1.png');
}

.stat-item-2 {
  background-image: url('@/assets/images/promotion/free-challenge/banner-background_icon-2.png');
}

.ticker-container {
  position: relative;
  width: 100%;
  height: 30px;
  background: #243047;
  overflow: hidden;
}

.ticker-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.ticker-content {
  position: relative;
  display: flex;
  align-items: center;
  height: 100%;
  white-space: nowrap;

  &.ticker-animate {
    animation: scroll-left 30s linear infinite;
  }
}

@keyframes scroll-left {
  0% {
    transform: translateX(100%);
  }

  100% {
    transform: translateX(-50%);
  }
}

.ticker-item {
  color: #fff;
  font-family: Roboto;
  font-size: 12px;
  font-weight: 400;
  white-space: nowrap;
  margin-right: 50px;
  font-style: normal;
  line-height: normal;

  &:last-child {
    margin-right: 50px; // 保持最后一个元素的间距
  }
}

// 章节标题
.section-title {
  color: #f4f4f4;
  font-size: 20px;
  font-weight: 600;
  text-align: left;
  margin-bottom: 20px;
  text-transform: capitalize;

  // text-shadow:
  //   0 0 10px rgb(244 244 244 / 60%),
  //   0 0 20px rgb(244 244 244 / 30%);
}

// Event Sponsors 部分
.sponsors-section {
  margin: 40px 14px;
}

.sponsor-container {
  padding: 20px 13px;
  background: linear-gradient(180deg, rgb(71 129 244 / 15%) 0%, rgb(71 129 244 / 5%) 101.59%);
  text-align: center;
  border-radius: 10px;
}

.sponsor-logo {
  width: 100%;
  height: 207px;
  background: url('@/assets/images/promotion/free-challenge/event-sponsors-card.webp') no-repeat
    center;
  margin-bottom: 20px;
  background-size: contain;
}

.sponsor-description {
  text-align: left;

  .sponsor-description-text {
    color: #ececec;
    font-size: 12px;
    font-weight: 400;
    margin-bottom: 15px;
    font-style: normal;
    line-height: normal;
  }

  .sponsor-note {
    color: #ececec;
    font-size: 12px;
    font-weight: 400;
    margin-bottom: 15px;
    font-style: normal;
    line-height: normal;
  }

  .youtube-link {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 293px;
    margin: 0 auto;
    padding: 10px 16px;
    background: $primary-color;
    color: #ececec;
    font-size: 14px;
    font-weight: 400;
    border-radius: 8px;
    text-decoration: none;
    gap: 10px;
    font-style: normal;
    line-height: normal;

    &:hover,
    &:focus {
      opacity: 0.8;
    }

    .youtube-icon {
      width: 24px;
      height: 24px;
      background: url('@/assets/images/promotion/free-challenge/event-sponsors-card_icon-1.png')
        no-repeat center;
      background-size: contain;

      // filter: drop-shadow(0 0 4px rgb(255 255 255 / 30%));
    }
  }
}

// Activity Rules 部分
.activity-rules-section {
  margin: 40px 14px;
  border-radius: 10px;

  .activity-rules-container {
    padding: 30px 13px;
    background: linear-gradient(180deg, rgb(71 129 244 / 15%) 0%, rgb(71 129 244 / 5%) 101.59%);
    text-align: center;
    border-radius: 10px;
  }
}

.challenge-flow {
  margin-bottom: 20px;
}

.final-challenge-banner {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 26px;
}

.challenge-decoration-left,
.challenge-decoration-right {
  width: 60px;
  height: 56px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  filter: drop-shadow(0 0 8px rgb(88 144 255 / 40%));
}

.challenge-decoration-left {
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-5.png');
}

.challenge-decoration-right {
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-6.png');
}

.challenge-text-container {
  flex: 1;
  text-align: center;

  .challenge-text {
    color: #fff;
    font-size: 16px;
    font-weight: 400;
    text-align: center;
    margin-bottom: 5px;
    font-style: normal;
    line-height: 120%; /* 19.2px */
    text-transform: capitalize;
  }

  .victory-condition {
    color: $primary-light-blue;
    font-size: 12px;
    font-weight: 400;
    text-align: center;
    text-shadow: 0 0 8px rgb(151 163 186 / 50%);
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }
}

.steps-diagram {
  position: relative;
  margin: 20px 0;
}

.steps-image {
  display: block;
  width: 100%;
  height: 132px;
  margin: 0 auto;
}

.step-labels {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;

  // justify-content: space-between;
  justify-content: flex-start;
  align-items: flex-start;
  width: 321px;
  height: 132px;
}

.step-label {
  width: 80px;
  margin-left: -2px;
  color: #fff;
  text-align: center;

  .step-number {
    height: 33px;
    color: #fff;
    font-size: 12px;
    font-weight: 400;
    margin-bottom: 5px;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .step-details {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 4px;
    margin-top: -10px;
  }

  .step-info {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 33px;

    .step-days {
      color: $primary-light-blue;
      font-size: 8px;
      font-weight: 400;
      text-align: center;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
    }

    .step-profit {
      color: #fff;
      font-size: 7.046px;
      font-weight: 600;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
    }
  }
}

.step-badge {
  width: 15px;
  height: 15px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  filter: drop-shadow(0 0 4px rgb(255 255 255 / 40%));
  flex-shrink: 0;
}

.step-badge-1 {
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-3.png');
}

.step-badge-2 {
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-4.png');
}

.step-1-label {
  margin-top: 8px;
}

.step-2-label {
  width: 80px;
  margin-top: 42px;
}

.funded-label {
  width: 160px;
  margin-top: 72px;
  margin-left: 0;

  .step-number {
    width: 80px;
    font-size: 11px;
    line-height: 1;
  }

  .step-info .step-days {
    color: #fff;
    font-size: 11px;
    font-weight: 500;
  }
}

.timeline {
  position: relative;
  width: 100%;
  height: 11px;
  margin: 30px 0 5px;
  background: url('@/assets/images/promotion/free-challenge/activity-rules_icon-10.png') no-repeat
    center;
  background-size: contain;
}

.timeline-label {
  color: #fff;
  font-size: 12px;
  font-weight: 400;
  text-transform: capitalize;
}

.rules-text {
  margin: 30px 0 20px;
  color: $primary-light-blue;
  font-size: 12px;
  font-weight: 400;
  text-align: left;
  font-style: normal;
  line-height: normal;

  p {
    &:last-child {
      margin-bottom: 0;
    }
  }
}

.challenge-now-container {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 92px;
  background: url('@/assets/images/promotion/free-challenge/activity-rules_icon-11.png') no-repeat
    center;
  background-size: contain;
  border-radius: 10px;
  overflow: hidden;
}

.challenge-now-content {
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
}

.challenge-text-area {
  position: absolute;
  top: 30px;
  left: 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 4px;
  width: 154px;

  .main-challenge-text {
    color: #fff;
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 4px;
    font-style: normal;
    line-height: 1;
  }

  .sub-challenge-text {
    color: $primary-light-blue;
    font-size: 12px;
    font-weight: 400;
    font-style: normal;
    line-height: 1;
  }
}

.btn-arrow-right {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 18px;
  height: 18px;
  margin: -20px 35px 0 0;
  background: $primary-color;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgb(88 144 255 / 30%);

  &:hover {
    opacity: 0.8;
  }

  .el-icon {
    color: #fff;
    font-size: 12px;
  }
}

// Participation Process 部分
.participation-process-section {
  margin: 40px 14px;
}

.process-container {
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: 16px;
  margin-top: 20px;
  padding: 24px 13px;
  background: linear-gradient(180deg, rgb(71 129 244 / 15%) 0%, rgb(71 129 244 / 5%) 101.59%);
  border-radius: 10px;
}

.process-sidebar {
  width: 12px;
  height: 226px;
  background: url('@/assets/images/promotion/free-challenge/participation-process_icon-2.png')
    no-repeat center;
  background-size: contain;
  flex-shrink: 0;
}

.process-flow {
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 226px;
  gap: 8px;
}

.step-content {
  display: flex;
  align-items: flex-start;
  align-items: center;
  flex: 1;
  height: 70px;
  padding: 6px 14px;
  gap: 20px;
  align-self: stretch;
  border-radius: 6px;
  background: rgb(255 255 255 / 6%);
}

.step-icon {
  width: 48px;
  height: 48px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  flex-shrink: 0;
}

.step-icon-1 {
  background-image: url('@/assets/images/promotion/free-challenge/participation-process_icon-3.png');
}

.step-icon-2 {
  background-image: url('@/assets/images/promotion/free-challenge/participation-process_icon-4.png');
}

.step-icon-3 {
  background-image: url('@/assets/images/promotion/free-challenge/participation-process_icon-5.png');
}

.step-info {
  flex: 1;
}

.step-title {
  color: #f4f4f4;
  font-size: 16px;
  font-weight: 500;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.step-text {
  color: $primary-light-blue;
  font-size: 12px;
  font-weight: 400;
  font-style: normal;
  line-height: 120%; /* 14.4px */
}

// 评论区域样式
.community-reviews-section {
  margin: 40px 0 30px;
  overflow: hidden;
}

.reviews-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.review-row {
  width: 100%;
  overflow: hidden;
}

.reviews-swiper {
  width: 100%;
  height: auto;
  overflow: visible;

  :deep(.swiper-wrapper) {
    transition-timing-function: linear;
  }
}

.review-slide {
  width: auto;
  height: auto;
}

.review-card {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 205px;
  height: 44px;
  padding: 5px 16px 5px 8px;
  background: linear-gradient(180deg, rgb(255 255 255 / 3%) 35.96%, rgb(0 85 255 / 20%) 108.98%);
  border-radius: 10px;
  border: 1px solid rgb(167 197 255 / 20%);
}

.card-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}

.avatar-placeholder {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.name-and-flag {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  min-width: 40px;
}

.reviewer-name {
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  text-align: center;
  font-style: normal;
  line-height: 1;
}

.flag-icon {
  width: 11px;
  height: 8px;
  border-radius: 2px;
  overflow: hidden;
}

.review-text {
  display: -webkit-box;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  color: #ececec;
  font-size: 12px;
  font-weight: 300;
  font-style: normal;
  line-height: 1.3;
  text-overflow: ellipsis;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.no-comments-placeholder {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 120px;
  color: #999;
  font-size: 14px;
}

// 底部按钮区域
.bottom-button-section {
  display: flex;
  flex-direction: column;
  margin: 20px 0 60px;
  padding: 30px 20px 20px;
  gap: 10px;

  .btn-start-challenge-bottom,
  .btn-back-bottom {
    height: 44px;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    border-radius: 4px;
    border: none;
    font-style: normal;
    line-height: normal;

    &:active {
      opacity: 0.8;
    }
  }

  .btn-start-challenge-bottom {
    background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
    color: #fff;

    // text-shadow:
    //   0 0 8px rgb(255 255 255 / 60%),
    //   0 0 16px rgb(255 255 255 / 30%);

    &.btn-disabled {
      background: linear-gradient(90deg, #666 0%, #999 100%);
      opacity: 0.6;
    }
  }

  .btn-back-bottom {
    background: #fff;
    color: $primary-color;
    text-shadow:
      0 0 6px rgb(88 144 255 / 40%),
      0 0 12px rgb(88 144 255 / 20%);
  }
}
</style>
