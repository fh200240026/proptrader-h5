<template>
  <section class="ratings-section">
    <header class="section-header">
      <div class="header-content">
        <div class="title-wrapper">
          <h2 class="section-title">Ratings and reviews</h2>
        </div>
      </div>
    </header>

    <div class="ratings-content">
      <!-- Device selector -->
      <div class="device-selector">
        <div class="selector-buttons">
          <button
            class="selector-btn"
            :class="{ active: selectedDevice === 'phone' }"
            @click="selectedDevice = 'phone'"
          >
            Phone
          </button>
          <button
            class="selector-btn"
            :class="{ active: selectedDevice === 'tablet' }"
            @click="selectedDevice = 'tablet'"
          >
            Tablet
          </button>
        </div>
      </div>

      <div class="ratings-verification">
        Ratings and reviews are verified and are from people who use the same type of device that
        you use
      </div>

      <!-- Rating stats -->
      <div class="rating-stats">
        <div class="rating-overview">
          <div class="rating-score">4.8</div>
          <div class="rating-stars">
            <div class="stars-container">
              <template v-for="i in 5" :key="i">
                <svg
                  class="star-icon"
                  :class="{
                    filled: i <= 4,
                    'half-filled': i === 5
                  }"
                  viewBox="0 0 24 24"
                >
                  <defs v-if="i === 5">
                    <linearGradient :id="'half-fill-gradient'" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="50%" style="stop-color: rgb(1 135 95); stop-opacity: 1" />
                      <stop offset="50%" style="stop-color: rgb(218 220 224); stop-opacity: 1" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                  />
                </svg>
              </template>
            </div>
          </div>
          <div class="total-ratings">7056 reviews</div>
        </div>

        <div class="rating-bars">
          <div v-for="n in 5" :key="n" class="rating-bar-item">
            <div class="star-label">{{ 6 - n }}</div>
            <div class="bar-container">
              <div class="bar-fill" :style="{ width: getRatingPercentage(6 - n) + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Reviews list -->
      <div class="reviews-list">
        <div v-for="review in reviews" :key="review.id" class="review-item">
          <header class="review-header">
            <div class="reviewer-info">
              <img :src="review.avatar" class="reviewer-avatar" :alt="review.name" />
              <div class="reviewer-name">{{ review.name }}</div>
            </div>
            <div class="review-meta">
              <div class="review-stars">
                <template v-for="i in 5" :key="i">
                  <svg
                    class="star-icon"
                    :class="{ filled: i <= review.rating }"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                    />
                  </svg>
                </template>
              </div>
              <span class="review-date">{{ review.date }}</span>
            </div>
          </header>
          <div class="review-content">{{ review.content }}</div>
          <div class="review-actions">
            <div class="helpful-stats">
              {{ review.helpfulCount }} people found this review helpful
            </div>
            <div class="helpful-question">
              <div class="question-text">Do you find it useful?</div>
              <div class="action-buttons">
                <button class="action-btn">Yes</button>
                <button class="action-btn">No</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- View all reviews button -->
      <div class="view-all">
        <a href="javascript:void(0)" class="view-all-link">View all reviews</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const selectedDevice = ref('phone')

const reviews = ref([
  {
    id: 1,
    name: 'Muhammad Ishaq',
    avatar: 'https://static.21game.app/share/filesfm/1648ec18122f43bf91aeb4e4f7347a2a.gif',
    rating: 5,
    date: 'September 22, 2023',
    content: 'clear and transparent, interface is easy to understand.',
    helpfulCount: 11
  },
  {
    id: 2,
    name: 'Sahida',
    avatar: 'https://static.21game.app/share/filesfm/95f1ba3cea064b938a6f0f2af18e1a68.gif',
    rating: 5,
    date: 'August 14, 2023',
    content:
      'great app , the live trading matrix is awesome addition and you can see previous trades taken on ...',
    helpfulCount: 4
  },
  {
    id: 3,
    name: 'Miguel Javier',
    avatar: 'https://static.21game.app/share/filesfm/9455a8216b8049219e4dec66d4a6c597.gif',
    rating: 5,
    date: 'August 30, 2023',
    content: 'Great app, easy to use with lots of information even when doing the free trial.',
    helpfulCount: 8
  }
])

const ratingDistribution = {
  5: 750,
  4: 113,
  3: 75,
  2: 27,
  1: 322
}

const getRatingPercentage = rating => {
  const total = Object.values(ratingDistribution).reduce((a, b) => a + b, 0)
  return (ratingDistribution[rating] / total) * 100
}
</script>

<style lang="scss" scoped>
.ratings-section {
  padding: 24px 0;
  color: rgb(32 33 36);
  max-width: 860px;

  .section-header {
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .section-title {
        margin: 0;
        font-size: 1.125rem;
        font-weight: 500;
        line-height: 1.5rem;
      }

      .more-info-btn {
        width: 48px;
        height: 48px;
        padding: 12px;
        border: none;
        border-radius: 50%;
        background: none;
        cursor: pointer;

        &:hover {
          background-color: rgb(32 33 36 / 4%);
        }
      }
    }
  }

  .device-selector {
    margin-bottom: 24px;

    .selector-buttons {
      display: flex;
      gap: 8px;
    }

    .selector-btn {
      padding: 8px 16px;
      border: none;
      border-radius: 20px;
      background: none;
      color: rgb(95 99 104);
      cursor: pointer;

      &.active {
        color: rgb(1 135 95);
        background-color: rgb(1 135 95 / 8%);
      }
    }
  }

  .ratings-verification {
    color: rgb(95 99 104);
    font-size: 0.875rem;
    margin-bottom: 24px;
    line-height: 1.25rem;
  }

  .rating-stats {
    display: flex;
    margin-bottom: 32px;

    .rating-overview {
      text-align: center;

      .rating-score {
        font-size: 3.5rem;
        font-weight: 400;
        line-height: 1;
      }

      .rating-stars {
        margin: 8px 0;

        .stars-container {
          display: flex;
          justify-content: center;
          gap: 4px;
        }

        .star-icon {
          width: 16px;
          height: 16px;
          fill: rgb(218 220 224);

          &.filled {
            fill: rgb(1 135 95);
          }

          &.half-filled {
            fill: url('#half-fill-gradient');
          }
        }
      }

      .total-ratings {
        color: rgb(95 99 104);
        font-size: 12px;
      }
    }

    .rating-bars {
      flex: 1;

      .rating-bar-item {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 16px;

        .star-label {
          margin: 0 8px 0 20px;
          color: rgb(95 99 104);
          font-size: 12px;
          text-align: right;
        }

        .bar-container {
          flex: 1;
          height: 10px;
          background-color: rgb(232 234 237);
          border-radius: 4px;
          overflow: hidden;
        }

        .bar-fill {
          height: 100%;
          background-color: rgb(1 135 95);
          border-radius: 4px;
        }
      }
    }
  }

  .reviews-list {
    .review-item {
      padding: 16px 0;

      //   border-bottom: 1px solid rgb(218 220 224);

      .review-header {
        margin-bottom: 12px;

        .reviewer-info {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 8px;

          .reviewer-avatar {
            width: 32px;
            height: 32px;
            border-radius: 50%;
          }

          .reviewer-name {
            font-size: 0.875rem;
            font-weight: 500;
          }
        }

        .review-meta {
          display: flex;
          align-items: center;
          gap: 8px;

          .review-stars {
            display: flex;
            gap: 4px;

            .star-icon {
              width: 12px;
              height: 12px;
              fill: rgb(218 220 224);

              &.filled {
                fill: rgb(1 135 95);
              }
            }
          }

          .review-date {
            color: rgb(95 99 104);
            font-size: 0.75rem;
          }
        }
      }

      .review-actions {
        display: flex;
        flex-direction: column;
        margin-top: 12px;

        .helpful-stats {
          color: rgb(95 99 104);
          font-size: 0.75rem;
          letter-spacing: 0.0143em;
          margin-bottom: 8px;
        }

        .helpful-question {
          display: flex;
          align-items: center;

          .question-text {
            color: rgb(95 99 104);
            font-size: 0.75rem;
            letter-spacing: 0.0143em;
            margin-right: 16px;
          }

          .action-buttons {
            display: flex;
            gap: 8px;

            .action-btn {
              position: relative;
              display: flex;
              align-items: center;
              height: 22px;
              padding: 0 16px;
              background: none;
              color: rgb(95 99 104);
              font-size: 0.75rem;
              border: 1px solid rgb(218 220 224);
              border-radius: 18px;
              letter-spacing: 0.0143em;
              cursor: pointer;
              -webkit-font-smoothing: antialiased;
              text-rendering: optimizelegibility;

              &::before {
                content: '';
                position: absolute;
                inset: 0;
                background-color: currentcolor;
                border-radius: inherit;
                opacity: 0;
                transition: opacity 0.2s;
              }

              &:hover::before {
                opacity: 0.3;
              }

              &:active::before {
                opacity: 0.3;
              }
            }
          }
        }
      }

      .review-content {
        color: rgb(95 99 104);
        font-size: 0.875rem;
        line-height: 1.25rem;
        margin-bottom: 4px;
        -webkit-font-smoothing: antialiased;
        text-rendering: optimizelegibility;
      }
    }
  }

  .view-all {
    margin-top: 12px;

    // text-align: center;

    .view-all-link {
      display: inline-block;
      color: rgb(1 135 95);
      font-size: 0.875rem;
      font-weight: 500;
      text-decoration: none;
      letter-spacing: 0.0107em;
      text-transform: none;
      -webkit-tap-highlight-color: transparent;
      -webkit-font-smoothing: antialiased;
      text-size-adjust: 100%;
      user-select: none;
      cursor: pointer;

      &:hover {
        text-decoration: underline;
      }
    }
  }
}
</style>
