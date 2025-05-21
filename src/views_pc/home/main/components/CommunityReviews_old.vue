<template>
  <div class="community-reviews">
    <h2 class="section-title">{{ t('HOME.COMMUNITY_REVIEWS.TITLE') }}</h2>
    <div class="trustpilot-container">
      <div class="logo-box">
        <img src="@/assets/images/logo/vlogo.png" alt="Vebson" class="vebson-logo" />
      </div>
      <div class="rating-container">
        <div class="trustpilot-info">
          <img src="@/assets/images/home/home-star@2x.png" alt="star" class="trustpilot-star" />
          <span class="trustpilot-text">{{ t('HOME.COMMUNITY_REVIEWS.TRUSTPILOT') }}</span>
        </div>
        <div class="rating-score">
          {{
            t('HOME.COMMUNITY_REVIEWS.RATING_SCORE', { count: totalReviews, score: actualRating })
          }}
        </div>
      </div>
    </div>

    <div class="reviews-wrapper">
      <div
        class="reviews-container"
        v-optional-scroll="{
          enabled: true,
          speed: 8,
          direction: 'right',
          hover: true,
          inertia: {
            enabled: true,
            force: 0.1,
            threshold: 0.5
          },
          reset: {
            enabled: true,
            resetStartPauseTime: 1000,
            resetEndPauseTime: 1000
          }
        }"
      >
        <div v-show="reviewsList.length > 0" class="reviews-list">
          <div v-for="(review, index) in reviewsList" :key="index" class="review-card">
            <div class="quote-mark left">
              <img
                src="@/assets/images/home/home-community-card-mark@2x.png"
                alt="quote"
                class="quote-img"
              />
            </div>
            <div class="review-content">
              <div class="stars-date">
                <div class="stars">
                  <img
                    v-for="n in Math.floor(review.score || 5)"
                    :key="n"
                    src="@/assets/images/home/home-community-card-star-green@2x.png"
                    alt="star"
                    class="star-img"
                  />
                  <img
                    v-for="n in 5 - Math.floor(review.score || 5)"
                    :key="n + 5"
                    src="@/assets/images/home/home-community-card-star-grey@2x.png"
                    alt="star"
                    class="star-img"
                  />
                </div>
                <div class="review-date">{{ formatReviewDate(review.dataContent) }}</div>
              </div>

              <p class="review-text">{{ formatReviewContent(review.dataContent) }}</p>

              <div class="reviewer-info">
                <div class="avatar" v-if="review.picUrl">
                  <img :src="review.picUrl" :alt="review.name" />
                </div>
                <div v-else class="avatar-placeholder">
                  {{ getInitials(review.name) }}
                </div>
                <div class="reviewer-name">{{ review.name }}</div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="reviewsList.length === 0" class="reviews-list-empty"></div>
      </div>
    </div>

    <div class="button-wrapper">
      <StartChallengeButton />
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

// 定义默认评论数据
const reviewsList = ref([
  {
    name: 'Derrick L.',
    countryCode: 'us',
    score: 5,
    dataContent:
      "March 3, 2025||I bought a 125k challenge yesterday. I accidently bought a flash challenge instead of a 2 step. Their customer service agent Usman was very helpful. He told me that if I haven't traded yet then they would be able to switch it as it is a common..."
  },
  {
    name: 'Alex K.',
    countryCode: 'gb',
    score: 4,
    dataContent:
      'March 2, 2025||Great platform for traders! The support team is responsive and helpful.'
  },
  {
    name: 'Sara M.',
    countryCode: 'ca',
    score: 5,
    dataContent:
      'March 1, 2025||I love trading with Vebson. The platform is user-friendly and payouts are fast.'
  }
])

// 从store中获取productData数据
const productData = computed(() => {
  return homeDataStore.homeData?.productData || []
})

// 获取实际的评分数值
const actualRating = computed(() => {
  if (!productData.value || productData.value.length === 0) {
    return '4.8'
  }

  // 获取第一个元素作为评分数据，通常是Trustpilot评分
  const ratingItem = productData.value[0]
  if (ratingItem && ratingItem.dataContent) {
    return ratingItem.dataContent
  }

  return '4.8'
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
    }
  },
  { immediate: true, deep: true }
)
</script>

<style lang="scss" scoped>
.community-reviews {
  position: relative;
  padding: 50px 0 25px;
  margin-top: 20px;
  overflow: hidden;

  &::before {
    position: absolute;
    top: 35px;
    right: 0%;
    z-index: -1;
    width: 167px;
    height: 173px;
    content: '';
    background-image: url('@/assets/images/home/home-background-community@2x.png');
    background-size: 100% 100%;
    background-position: top center;
    background-repeat: no-repeat;
  }

  .section-title {
    position: relative;
    z-index: 1;
    width: 180px;
    height: 48px;
    margin: 0 24px 20px;
    color: #fff;
    font-family: $font-family-sf-ui-display;
    font-size: 30px;
    font-weight: 800;
    font-weight: bold;
    text-align: left;
    line-height: 32px;

    &::before {
      position: absolute;
      top: -15px;
      left: -10px;
      z-index: -1;
      width: 30px;
      height: 24px;
      content: '';
      background-image: url('@/assets/images/home/home-background-community-title-left@2x.png');
      background-size: 100% 100%;
      background-position: center;
      background-repeat: no-repeat;
    }

    &::after {
      position: absolute;
      right: -10px;
      bottom: -0;
      z-index: -1;
      width: 30px;
      height: 24px;
      content: '';
      background-image: url('@/assets/images/home/home-background-community-title-right@2x.png');
      background-size: 100% 100%;
      background-position: center;
      background-repeat: no-repeat;
    }
  }

  .trustpilot-container {
    display: flex;
    margin: -10px 0 0 15px;

    .logo-box {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 80px;
      height: 100px;
      padding: 0;

      .vebson-logo {
        margin-top: 5px;
        width: 60px;
        height: 60px;
        object-fit: contain;
      }
    }

    .rating-container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin-left: -10px;

      .trustpilot-info {
        display: flex;
        align-items: center;
        margin-bottom: 2px;

        .trustpilot-star {
          width: 10px;
          height: 10px;
          margin-right: 4px;
        }

        .trustpilot-text {
          color: #fff;
          font-size: 12px;
          font-weight: 500;
        }
      }

      .rating-score {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-wrap: nowrap;
        width: auto;
        min-height: 20px;
        border-radius: 2px;
        padding: 6px;
        background: #103146;
        color: #fff;
        font-family: $font-family-sf-ui-display;
        font-size: 10px;
        font-weight: 500;
        text-align: center;
      }
    }
  }

  .reviews-wrapper {
    position: relative;
    overflow: hidden;

    // margin-top: 2px;
  }

  .reviews-container {
    position: relative;
    width: 100%;
    overflow: hidden;
  }

  .reviews-list {
    display: flex;
    gap: 8px;
    padding: 0 8px;
  }

  .reviews-list-empty {
    display: flex;
    width: 100%;
    height: 200px;
    min-width: 200px;
  }

  .review-card {
    position: relative;
    flex: 0 0 auto;
    width: 150px;
    height: 90px;
    padding: 8px;
    border-radius: 4px;
    background: linear-gradient(146deg, #243f4f 17%, #0e1823 90%);
    box-sizing: border-box;
    border: 0.5px solid #435976;

    .quote-mark {
      position: absolute;
      top: 0;
      z-index: 1;

      .quote-img {
        margin-top: 8px;
        width: 14px;
        height: 12px;
        object-fit: contain;
      }
    }

    .review-content {
      display: flex;
      flex-direction: column;
      height: 100%;
      margin-top: 15px;
    }

    .stars-date {
      display: flex;
      align-items: center;
      margin-bottom: 5px;
      font-size: 5px;
      gap: 4px;
    }

    .stars {
      display: flex;
      gap: 2px;

      .star-img {
        width: 8px;
        height: 8px;
        object-fit: contain;
      }
    }

    .review-date {
      color: rgb(255 255 255 / 60%);
      font-size: 5px;
      font-weight: 400;
    }

    .review-text {
      // flex: 1;
      display: -webkit-box;
      color: #fff;
      font-size: 5px;
      margin-bottom: 7px;
      line-height: 7px;
      -webkit-line-clamp: 4;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .reviewer-info {
      position: absolute;
      bottom: 8px;
      left: 8px;
      display: flex;
      align-items: center;
      gap: 4px;

      .avatar,
      .avatar-placeholder {
        position: relative;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        overflow: hidden;

        img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .avatar-placeholder {
        display: flex;
        justify-content: center;
        align-items: center;
        color: #fff;
        font-size: 6px;
        font-weight: 600;
        background-color: #13293b;
      }

      .reviewer-name {
        color: #fff;
        font-size: 6px;
        font-weight: 500;
        line-height: 1;
      }
    }
  }

  .button-wrapper {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    margin-top: 30px;
    padding: 0 16px;
  }
}
</style>
