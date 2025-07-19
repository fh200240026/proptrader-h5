<template>
  <div class="community-reviews">
    <h2 class="section-title">
      {{ t('HOME.COMMUNITY_REVIEWS.TITLE') }}
    </h2>

    <div class="trustpilot-rating">
      <span class="rating-text">
        {{ t('HOME.COMMUNITY_REVIEWS.RATING', { rating: actualRating }) }}
      </span>
      <span class="trustpilot-badge">
        <img src="@/assets/images/home/home-star-new.png" alt="star" class="trustpilot-star" />
        {{ t('HOME.COMMUNITY_REVIEWS.TRUSTPILOT') }}
      </span>
    </div>

    <div class="reviews-container">
      <div
        v-for="(review, index) in reviewsList.slice(0, 5)"
        :key="index"
        class="review-card"
        :class="{ highlighted: index === 0 }"
      >
        <div class="stars-date">
          <div class="stars">
            <img
              v-for="n in 5"
              :key="n"
              src="@/assets/images/home/home-community-card-star-green@2x.png"
              alt="star"
              class="star-img"
            />
          </div>
          <div class="review-date">{{ formatReviewDate(review.dataContent) }}</div>
        </div>

        <p class="review-text" :class="{ expanded: expandedReviews[index] }">
          {{ formatReviewContent(review.dataContent) }}
        </p>

        <div class="reviewer-info">
          <div class="avatar" v-if="review.picUrl">
            <img :src="review.picUrl" :alt="review.name" />
          </div>
          <div v-else class="avatar-placeholder">
            {{ getInitials(review.name) }}
          </div>
          <div class="reviewer-name">{{ review.name }}</div>
        </div>

        <div class="read-more" @click="toggleReview(index)">
          {{
            expandedReviews[index]
              ? t('HOME.COMMUNITY_REVIEWS.READ_LESS')
              : t('HOME.COMMUNITY_REVIEWS.READ_MORE')
          }}
        </div>
      </div>
    </div>

    <div class="button-wrapper">
      <StartChallengeButton text="Start Challenge" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useHomeDataStore } from '@/stores/home-data'
import StartChallengeButton from '@/views/home/main/components/StartChallengeButton.vue'
import { useI18n } from 'vue-i18n'

defineOptions({
  name: 'CommunityReviews'
})

const homeDataStore = useHomeDataStore()
const { t } = useI18n()

const expandedReviews = ref({})

const toggleReview = index => {
  expandedReviews.value[index] = !expandedReviews.value[index]
}

const reviewsList = ref([])

// 从store中获取productData数据
const productData = computed(() => {
  return homeDataStore.homeData?.productData || []
})

// 获取实际的评分数值
const actualRating = computed(() => {
  if (!productData.value || productData.value.length === 0) {
    return '5.0'
  }

  // 获取第一个元素作为评分数据，通常是Trustpilot评分
  const ratingItem = productData.value[0]
  if (ratingItem && ratingItem.dataContent) {
    return ratingItem.dataContent
  }

  return '5.0'
})

// 总评论数
const totalReviews = computed(() => {
  return '4,032'
})

// 格式化评论日期 - 提取||前面的部分
const formatReviewDate = dataContent => {
  if (!dataContent) return '1 day ago'

  const parts = dataContent.split('||')
  if (parts.length < 1) return '1 day ago'

  return parts[0]
}

// 格式化评论内容
const formatReviewContent = dataContent => {
  if (!dataContent) return ''

  const parts = dataContent.split('||')
  if (parts.length < 2) return dataContent

  return parts[1]
}

// 获取姓名首字母作为头像占位符
const getInitials = name => {
  if (!name) return ''

  return name
    .split(' ')
    .map(part => part.charAt(0))
    .join('')
    .toUpperCase()
}

// 监听评价数据变化
watch(
  () => homeDataStore.homeData?.evaluateData,
  newEvaluateData => {
    if (newEvaluateData && newEvaluateData.length > 0) {
      reviewsList.value = newEvaluateData
      // Reset expanded states when reviews list changes
      expandedReviews.value = {}
    }
  },
  { immediate: true, deep: true }
)
</script>

<style lang="scss" scoped>
.community-reviews {
  position: relative;
  padding: 40px 16px 0;
  color: #fff;

  .section-title {
    background: linear-gradient(91deg, #fff 0%, #93b7ff 51.88%, #fff 80.47%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-family: $font-family-sf-ui-display;
    font-size: 30px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 14px;
    line-height: 32px;
  }

  .trustpilot-rating {
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: $font-family-sf-ui-display;
    margin-bottom: 24px;

    .rating-text {
      color: $text-gray-3;
      font-size: 13px;
      font-weight: 500;
      font-weight: normal;
      line-height: 10.49px;
    }

    .trustpilot-badge {
      display: flex;
      align-items: center;
      color: $text-gray-3;
      font-size: 13px;
      font-weight: 500;
      font-weight: normal;
      margin-left: 6px;
      line-height: 10.49px;

      .trustpilot-star {
        width: 14px;
        height: 14px;
        margin-right: 4px;
      }
    }
  }

  .reviews-container {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 24px;
  }

  .review-card {
    position: relative;
    width: 100%;
    padding: 12px 16px;

    // background: $bg-dark-4;
    background: rgb(255 255 255 / 10%);
    border-radius: 4px;
    border: 1px solid rgb(255 255 255 / 10%);

    &.highlighted {
      // border: 1px solid rgba(224, 79, 26, 0.5);
    }

    .stars-date {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      margin-bottom: 8px;
    }

    .stars {
      display: flex;
      gap: 1px;
      margin-right: 8px;

      .star-img {
        width: 11px;
        height: 11px;
      }
    }

    .review-date {
      color: $text-gray-3;
      font-family: $font-family-sf-ui-display;
      font-size: 7px;
      font-weight: normal;
      line-height: 7px;
    }

    .review-text {
      display: -webkit-box;
      color: #fff;
      font-family: $font-family-sf-ui-display;
      font-size: 9px;
      font-weight: normal;
      line-height: 12px;
      margin-bottom: 8px;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      -webkit-line-clamp: 1;

      &.expanded {
        -webkit-line-clamp: unset;
        max-height: none;
      }
    }

    .reviewer-info {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 10px;

      .avatar,
      .avatar-placeholder {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        overflow: hidden;
        background-color: $bg-dark-13;
        border: 2px solid #fff;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .avatar-placeholder {
        color: #fff;
        font-size: 10px;
        font-weight: 600;
      }

      .reviewer-name {
        color: #fff;
        font-family: $font-family-sf-ui-display;
        font-size: 8px;
        font-weight: normal;
        line-height: 7px;
      }
    }

    .read-more {
      color: $primary-color;
      font-family: $font-family-sf-ui-display;
      font-size: 13px;
      font-weight: 600;
      text-align: center;
      line-height: 7px;
      cursor: pointer;
      margin-top: 10px;
    }
  }

  .button-wrapper {
    display: flex;
    justify-content: center;
    margin-top: 24px;
  }
}
</style>
