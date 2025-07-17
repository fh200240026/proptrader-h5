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
      <div class="reviews-grid" ref="reviewsGridRef" :class="{ scrolling: isScrolling }">
        <motion.div
          v-for="(review, index) in [...reviewsList.slice(0, 12), ...reviewsList.slice(0, 12)]"
          :key="index"
          class="review-card"
          :initial="{ opacity: 0, y: 50 }"
          :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.05 + 0.3 } }"
        >
          <div class="card-header">
            <div class="reviewer-info">
              <div class="avatar" v-if="review.picUrl">
                <img :src="review.picUrl" :alt="review.name" />
              </div>
              <div v-else class="avatar-placeholder">
                {{ getInitials(review.name) }}
              </div>
              <div class="name-handle">
                <div class="reviewer-name">{{ review.name }}</div>
                <div class="reviewer-handle">{{ getHandle(review.name) }}</div>
              </div>
            </div>
            <a href="#" class="community-icon-link" target="_blank" rel="noopener noreferrer">
              <img :src="communityTwitterIcon" alt="Twitter" />
            </a>
          </div>

          <p class="review-text">
            {{ review.dataContent }}
          </p>
        </motion.div>
      </div>
    </div>

    <div class="button-wrapper">
      <StartChallengeButton text="Start Challenge" min-width="2.8rem" min-height="0.56rem" />
    </div>
  </div>
</template>

<script setup>
import { motion } from 'motion-v'
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useHomeDataStore } from '@/stores/home-data'
import communityTwitterIcon from '@/assets/images/home/community-twitter.png'
import StartChallengeButton from './StartChallengeButton.vue'

defineOptions({
  name: 'CommunityReviews'
})

const homeDataStore = useHomeDataStore()
const reviewsList = ref([])
const reviewsGridRef = ref(null)
const isScrolling = ref(false)
let scrollInterval = null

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

  return name
    .split(' ')
    .map(part => part.charAt(0))
    .join('')
    .toUpperCase()
}

// 自动滚动功能
const startAutoScroll = () => {
  if (!reviewsGridRef.value) return

  isScrolling.value = true

  scrollInterval = setInterval(() => {
    if (reviewsGridRef.value) {
      const scrollWidth = reviewsGridRef.value.scrollWidth
      const clientWidth = reviewsGridRef.value.clientWidth
      const currentScroll = reviewsGridRef.value.scrollLeft

      // 每次滚动一个卡片的宽度（3.3rem + gap）
      const cardWidth = 3.3 * 16 + 0.32 * 16 // 转换为像素

      if (currentScroll + clientWidth >= scrollWidth - cardWidth) {
        // 滚动到末尾时，重置到开始位置
        reviewsGridRef.value.scrollLeft = 0
      } else {
        // 平滑滚动
        reviewsGridRef.value.scrollBy({
          left: cardWidth,
          behavior: 'smooth'
        })
      }
    }
  }, 3000) // 每3秒滚动一次
}

const stopAutoScroll = () => {
  if (scrollInterval) {
    clearInterval(scrollInterval)
    scrollInterval = null
  }
  isScrolling.value = false
}

// 鼠标事件处理
const handleMouseEnter = () => {
  stopAutoScroll()
}

const handleMouseLeave = () => {
  startAutoScroll()
}

onMounted(() => {
  if (reviewsGridRef.value) {
    reviewsGridRef.value.addEventListener('mouseenter', handleMouseEnter)
    reviewsGridRef.value.addEventListener('mouseleave', handleMouseLeave)
  }

  // 延迟启动自动滚动，确保数据加载完成
  setTimeout(() => {
    if (reviewsList.value.length > 0) {
      startAutoScroll()
    }
  }, 1000)
})

onUnmounted(() => {
  stopAutoScroll()
  if (reviewsGridRef.value) {
    reviewsGridRef.value.removeEventListener('mouseenter', handleMouseEnter)
    reviewsGridRef.value.removeEventListener('mouseleave', handleMouseLeave)
  }
})

watch(
  () => homeDataStore.homeData?.evaluateData,
  newEvaluateData => {
    if (newEvaluateData && newEvaluateData.length > 0) {
      reviewsList.value = newEvaluateData
      // 数据更新后重新启动自动滚动
      setTimeout(() => {
        startAutoScroll()
      }, 500)
    }
  },
  { immediate: true, deep: true }
)
</script>

<style lang="scss" scoped>
.community-reviews {
  padding: 1rem 0.16rem 1.55rem;
  background: #000;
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
    color: #8297c0;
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
      background: linear-gradient(to right, rgb(0 0 0 / 80%) 0%, transparent 100%);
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
      background: linear-gradient(to left, rgb(0 0 0 / 80%) 0%, transparent 100%);
      pointer-events: none;
    }
  }

  .reviews-grid {
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: repeat(2, auto);
    grid-auto-columns: 3.3rem;
    gap: 0.32rem;
    overflow: auto hidden;
    scroll-behavior: smooth;

    &::-webkit-scrollbar {
      display: none;
    }

    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE and Edge */
  }

  .review-card {
    width: 3.3rem;
    padding: 0.25rem;
    background: linear-gradient(180deg, rgb(255 255 255 / 3%) 35.96%, rgb(0 85 255 / 20%) 108.98%);
    box-sizing: border-box;
    border-radius: 0.24rem;
    border: 0.01rem solid rgb(167 197 255 / 20%);
    transition: transform 0.3s ease-in-out;

    &:hover {
      transform: translateY(-0.05rem);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 0.16rem;
    }

    .reviewer-info {
      display: flex;
      align-items: center;
      gap: 0.12rem;
    }

    .avatar,
    .avatar-placeholder {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 0.56rem;
      height: 0.56rem;
      border-radius: 50%;
      overflow: hidden;
      background-color: #1a5c70;
      flex-shrink: 0;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .avatar-placeholder {
      font-size: 0.18rem;
      font-weight: 600;
    }

    .name-handle {
      display: flex;
      flex-direction: column;
      gap: 0.04rem;
    }

    .reviewer-name {
      color: #fff;
      font-size: 0.16rem;
      font-weight: 800;
      line-height: 0.24rem;
    }

    .reviewer-handle {
      color: #8297c0;
      font-size: 0.14rem;
      font-weight: 400;
      line-height: 0.2rem;
    }

    .community-icon-link {
      width: 0.4rem;
      height: 0.4rem;
      transition: opacity 0.3s ease-in-out;
      border-radius: 0.12rem;
      background: linear-gradient(47deg, rgb(89 144 255 / 27%) 0%, rgb(220 232 255 / 21%) 96.4%);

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
      color: #fff;
      font-size: 0.18rem;
      font-weight: 400;
      font-style: normal;
      line-height: 0.28rem;
      white-space: pre-wrap;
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
