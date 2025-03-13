<template>
  <div class="trader-testimonials">
    <h2 class="section-title">What our Traders are saying</h2>
    <div class="testimonials-slider">
      <div class="testimonial-card">
        <div class="video-preview">
          <!-- <img src="@/assets/images/play-icon.svg" class="play-icon" /> -->
        </div>
        <div class="trader-info">
          <span class="name">Rafael</span>
          <span class="payout">Payout $18,000</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineOptions({
  name: 'TraderTestimonials'
})
</script>

<style lang="scss" scoped>
.trader-testimonials {
  padding: 24px 16px;

  .section-title {
    color: #fff;
    font-family: $font-family-semibold;
    font-size: 20px;
    margin-bottom: 16px;
  }

  .testimonials-slider {
    margin: 0 -16px;
    padding: 4px;
    padding: 0 16px;
    overflow: hidden;

    // overflow-x: auto;

    &::-webkit-scrollbar {
      display: none;
    }

    .testimonial-card {
      width: 200px;
      border-radius: 12px;
      overflow: hidden;
      background: rgb(255 255 255 / 10%);

      .video-preview {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 120px;
        background: rgb(0 0 0 / 20%);

        .play-icon {
          width: 40px;
          height: 40px;
        }
      }

      .trader-info {
        padding: 12px;

        .name {
          display: block;
          color: #fff;
          font-size: 16px;
          margin-bottom: 4px;
        }

        .payout {
          color: $primary-color;
          font-size: 14px;
        }
      }
    }
  }
}
</style>
