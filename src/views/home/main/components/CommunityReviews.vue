<template>
  <div class="community-reviews">
    <h2 class="section-title">Hear it from our community</h2>
    <div class="trustpilot-info">
      <!-- <img src="@/assets/images/trustpilot-logo.svg" class="trustpilot-logo" /> -->
      <div class="rating">
        <div class="stars">
          <i v-for="n in 5" :key="n" class="star-icon"></i>
        </div>
        <span class="score">4.6/5</span>
      </div>
      <div class="reviews-count">4,022 reviews</div>
    </div>
    <div class="reviews-slider">
      <div class="review-card">
        <div class="stars">
          <i v-for="n in 5" :key="n" class="star-icon"></i>
        </div>
        <p class="review-text">
          Great platform for traders who want to prove their skills and get funded. The support team
          is very responsive and helpful.
        </p>
        <div class="reviewer-info">
          <!-- <img src="@/assets/images/avatar-placeholder.svg" class="avatar" /> -->
          <div class="info">
            <span class="name">David M.</span>
            <span class="date">2 days ago</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineOptions({
  name: 'CommunityReviews'
})
</script>

<style lang="scss" scoped>
.community-reviews {
  padding: 24px 16px;

  .section-title {
    color: #fff;
    font-family: $font-family-semibold;
    font-size: 20px;
    margin-bottom: 16px;
  }

  .trustpilot-info {
    text-align: center;
    margin-bottom: 24px;

    .trustpilot-logo {
      height: 24px;
      margin-bottom: 8px;
    }

    .rating {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;

      .stars {
        display: flex;
        gap: 2px;

        .star-icon {
          width: 16px;
          height: 16px;
          background: #00b67a;
        }
      }

      .score {
        color: #fff;
        font-family: $font-family-semibold;
        font-size: 16px;
      }
    }

    .reviews-count {
      color: rgb(255 255 255 / 60%);
      font-size: 14px;
    }
  }

  .reviews-slider {
    // overflow-x: auto;
    margin: 0 -16px;
    padding: 0 16px;

    &::-webkit-scrollbar {
      display: none;
    }

    .review-card {
      width: 280px;
      padding: 16px;
      background: rgb(255 255 255 / 10%);
      border-radius: 12px;

      .stars {
        display: flex;
        gap: 2px;
        margin-bottom: 12px;

        .star-icon {
          width: 16px;
          height: 16px;
          background: #00b67a;
        }
      }

      .review-text {
        color: #fff;
        font-size: 14px;
        line-height: 1.4;
        margin-bottom: 16px;
      }

      .reviewer-info {
        display: flex;
        align-items: center;
        gap: 12px;

        .avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
        }

        .info {
          .name {
            display: block;
            color: #fff;
            font-size: 14px;
            margin-bottom: 2px;
          }

          .date {
            color: rgb(255 255 255 / 60%);
            font-size: 12px;
          }
        }
      }
    }
  }
}
</style>
