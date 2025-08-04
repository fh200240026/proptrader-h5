<template>
  <div class="community-reviews">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      Hear It From Our Community
    </motion.h2>

    <motion.div
      class="trustpilot-rating"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
    >
      <span class="rating-text"> Rated {{ actualRating }} / 5 Based On </span>
      <span class="trustpilot-badge">
        <img src="@/assets/images/home/home-star-new.png" alt="star" class="trustpilot-star" />
        Trustpilot
      </span>
    </motion.div>

    <div class="reviews-container">
      <swiper
        class="reviews-swiper"
        :modules="[Autoplay, FreeMode]"
        :slides-per-view="'auto'"
        :space-between="0"
        :loop="true"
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
        :speed="160000"
        ref="swiperRef"
        :key="swiperKey"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
      >
        <swiper-slide class="reviews-grid-slide">
          <div class="reviews-grid">
            <motion.div
              v-for="(review, index) in reviewsList"
              :key="index"
              class="review-card"
              :initial="{ opacity: 0, y: 50 }"
              :in-view="{
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: index * 0.05 + 0.3 }
              }"
            >
              <div class="card-header">
                <div class="reviewer-info">
                  <div
                    class="avatar-placeholder"
                    :style="{ backgroundColor: review.avatarColor, color: review.textColor }"
                  >
                    <!-- {{ getInitials(review.name) }} -->
                    <img
                      v-if="review.picUrl"
                      :src="review.picUrl"
                      :alt="getInitials(review.name)"
                    />
                    <span v-else>{{ getInitials(review.name) }}</span>
                  </div>
                  <div class="name-handle">
                    <div class="reviewer-name">{{ review.name }}</div>
                    <div class="reviewer-handle">{{ getHandle(review.name) }}</div>
                  </div>
                </div>
                <a href="#" class="community-icon-link" target="_blank" rel="noopener noreferrer">
                  <img :src="review.socialMediaLogo || communityTwitterIcon" alt="Twitter" />
                </a>
              </div>

              <p class="review-text">
                {{ getProcessedContent(review.dataContent) }}
              </p>
            </motion.div>
          </div>
        </swiper-slide>

        <swiper-slide class="reviews-grid-slide">
          <div class="reviews-grid">
            <motion.div
              v-for="(review, index) in reviewsList"
              :key="index + 12"
              class="review-card"
              :initial="{ opacity: 0, y: 50 }"
              :in-view="{
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: index * 0.05 + 0.3 }
              }"
            >
              <div class="card-header">
                <div class="reviewer-info">
                  <div
                    class="avatar-placeholder"
                    :style="{ backgroundColor: review.avatarColor, color: review.textColor }"
                  >
                    <!-- {{ getInitials(review.name) }} -->
                    <img
                      v-if="review.picUrl"
                      :src="review.picUrl"
                      :alt="getInitials(review.name)"
                    />
                    <span v-else>{{ getInitials(review.name) }}</span>
                  </div>
                  <div class="name-handle">
                    <div class="reviewer-name">{{ review.name }}</div>
                    <div class="reviewer-handle">{{ getHandle(review.name) }}</div>
                  </div>
                </div>
                <a href="#" class="community-icon-link" target="_blank" rel="noopener noreferrer">
                  <img :src="review.socialMediaLogo || communityTwitterIcon" alt="Twitter" />
                </a>
              </div>

              <p class="review-text">
                {{ getProcessedContent(review.dataContent) }}
              </p>
            </motion.div>
          </div>
        </swiper-slide>
      </swiper>
    </div>

    <div class="button-wrapper">
      <ActionButton text="Start Challenge" minWidth="2.8rem" minHeight="0.56rem" />
    </div>
  </div>
</template>

<script setup>
import { motion } from 'motion-v'
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { useHomeDataStore } from '@/stores/home-data'
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, FreeMode } from 'swiper/modules'
// Import Swiper styles
import 'swiper/css'
import 'swiper/css/free-mode'
import communityTwitterIcon from '@/assets/images/home/community-twitter.png'
import ActionButton from '@/pc/components/common/ActionButton.vue'

defineOptions({
  name: 'CommunityReviews'
})

const homeDataStore = useHomeDataStore()
const reviewsList = ref([])

// 添加 Swiper 实例引用
const swiperRef = ref(null)
// 添加 key 用于强制重新渲染
const swiperKey = ref(0)

const productData = computed(() => {
  return homeDataStore.homeData?.productData || []
})

const actualRating = computed(() => {
  if (!productData.value || productData.value.length === 0) {
    return '4.8'
  }

  const ratingItem = productData.value[0]
  if (ratingItem && ratingItem.dataContent) {
    return ratingItem.dataContent
  }

  return '4.8'
})

const getHandle = name => {
  if (!name) return ''
  return `@${name.replace(/\s+/g, '_').toLowerCase()}`
}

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

const getProcessedContent = content => {
  if (!content) return ''
  // 如果包含 ||，则取后面的部分
  const parts = content.split('||')
  return parts.length > 1 ? parts[1].trim() : content
}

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

// 重新启动 autoplay 的方法
const restartAutoplay = () => {
  nextTick(() => {
    if (swiperRef.value && swiperRef.value.swiper) {
      const swiper = swiperRef.value.swiper
      swiper.autoplay.stop()
      swiper.autoplay.start()
    }
  })
}

// 鼠标事件处理
const handleMouseEnter = () => {
  if (swiperRef.value && swiperRef.value.swiper) {
    swiperRef.value.swiper.autoplay.pause()
  }
}

const handleMouseLeave = () => {
  if (swiperRef.value && swiperRef.value.swiper) {
    swiperRef.value.swiper.autoplay.resume()
  }
}

// 组件挂载时启动 autoplay
onMounted(() => {
  // 立即尝试启动
  restartAutoplay()

  // 延迟 1 秒后再次尝试，确保数据加载完成
  setTimeout(() => {
    restartAutoplay()
  }, 1000)
})

watch(
  () => homeDataStore.homeData?.evaluateData,
  newEvaluateData => {
    if (newEvaluateData && newEvaluateData.length > 0) {
      reviewsList.value = newEvaluateData.map(review => {
        const { backgroundColor, textColor } = getRandomLightColor()
        return {
          ...review,
          avatarColor: backgroundColor,
          textColor: textColor
        }
      })
      // 更新 key 强制重新渲染
      swiperKey.value++
      // 数据更新后重新启动 autoplay
      restartAutoplay()
    }
  },
  { immediate: true, deep: true }
)
</script>

<style lang="scss" scoped>
.community-reviews {
  margin: 1rem auto;
  padding: 0 0.16rem 1rem;
  color: #fff;

  .section-title {
    margin-bottom: 0.2rem;
  }

  .trustpilot-rating {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.08rem;
    margin-bottom: 0.8rem;
    color: $primary-light-blue;
    font-size: 0.2rem;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
    text-align: center;
    text-transform: capitalize;

    .trustpilot-badge {
      display: flex;
      align-items: center;
      gap: 0.06rem;

      .trustpilot-star {
        width: 0.2rem;
        height: 0.2rem;
      }
    }
  }

  .reviews-container {
    position: relative;
    margin: 0 auto 0.8rem;
    padding-bottom: 0.2rem;
    max-width: 19.2rem;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      z-index: 2;
      width: 0.4rem;
      height: 100%;
      background: linear-gradient(
        to right,
        rgb($primary-color-background, 80%) 0%,
        transparent 100%
      );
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
      background: linear-gradient(
        to left,
        rgb($primary-color-background, 80%) 0%,
        transparent 100%
      );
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
    margin: 0 0.32rem;
  }

  .reviews-grid {
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: repeat(2, auto);
    grid-auto-columns: 3.3rem;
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
    max-height: 4.5rem;

    &:hover {
      transform: translateY(-0.05rem);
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
      gap: 0.04rem;
      max-width: 1.65rem;
    }

    .reviewer-name {
      color: #fff;
      font-size: 0.16rem;
      font-weight: 800;
      line-height: 0.24rem;
    }

    .reviewer-handle {
      color: $primary-light-blue;
      font-size: 0.14rem;
      font-weight: 400;
      line-height: 0.2rem;
    }

    .community-icon-link {
      width: 0.4rem;
      height: 0.4rem;
      transition: opacity 0.3s ease-in-out;
      border-radius: 0.12rem;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      &:hover {
        opacity: 0.8;
      }
    }

    .review-text {
      display: -webkit-box;
      color: #fff;
      font-size: 0.18rem;
      font-weight: 400;
      font-style: normal;
      line-height: 0.28rem;
      overflow: hidden;
      text-overflow: ellipsis;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 8;
    }
  }

  .review-card:nth-child(odd) {
    align-self: end;
  }

  .review-card:nth-child(even) {
    align-self: start;
  }

  .button-wrapper {
    display: flex;
    justify-content: center;
  }
}
</style>
