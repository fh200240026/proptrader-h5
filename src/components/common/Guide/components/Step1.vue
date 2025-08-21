<template>
  <div class="step-con">
    <div class="card-container">
      <div class="step-card">
        <div class="step-content">
          <img class="star-item" src="@/assets/images/newGuide/star.png" />
          <div class="v-group">
            <div class="group-item">
              <div class="image-con">
                <img class="image-icon" src="@/assets/images/newGuide/v.png" alt="" />
                <div class="num-text">1</div>
              </div>
              <div class="text-con">Instant</div>
            </div>
            <div class="group-item">
              <div class="image-con">
                <img class="image-icon" src="@/assets/images/newGuide/v.png" alt="" />
                <div class="num-text">2</div>
              </div>
              <div class="text-con">1-Step</div>
            </div>
            <div class="group-item">
              <div class="image-con">
                <img class="image-icon" src="@/assets/images/newGuide/v.png" alt="" />
                <div class="num-text">3</div>
              </div>
              <div class="text-con">2-Step</div>
            </div>
            <div class="group-item">
              <div class="image-con">
                <img class="image-icon" src="@/assets/images/newGuide/v.png" alt="" />
                <div class="num-text">4</div>
              </div>
              <div class="text-con">Climber</div>
            </div>
          </div>
        </div>
      </div>
      <div class="radius"></div>
    </div>
    <div class="img-con">
      <img class="img-icon" src="@/assets/images/newGuide/phone_step_1_2.png" alt="" />
      <div class="btn-item">Buy Challenge</div>
      <div class="swiper-con">
        <img src="@/assets/images/newGuide/phone_step_2_challge.png" alt="" />
      </div>
    </div>
    <div class="btn-group">
      <div class="btn-item primary" @click="emit('next')">Next (1/4)</div>
      <div class="btn-item" @click="emit('skip')">Skip</div>
    </div>
  </div>
</template>

<script setup>
import HomeBanner from '@/components/common/HomeBanner/index.vue'
const emit = defineEmits(['skip', 'next'])
</script>

<style lang="scss" scoped>
.step-con {
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  font-size: 0.52vw;
  padding: 22px 14px;

  .card-container {
    position: absolute;
    top: 22px;
    right: 14px;
    &::before {
      content: '';
      display: block;
      position: absolute;
      z-index: -1;
      width: 1px;
      height: 81px;
      background: linear-gradient(90deg, #86afff 0%, rgba(134, 175, 255, 0) 100%);
      bottom: -74px;
      left: 54px;
    }

    .radius {
      content: '';
      display: block;
      width: 11px;
      height: 11px;
      background: rgba(#3b76ec, 0.3);
      border-radius: 50%;
      position: absolute;
      bottom: -80px;
      left: 49px;

      &::after {
        content: '';
        display: block;
        width: 6px;
        height: 6px;
        background: #8cb2ff;
        border-radius: 50%;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }
    }

    .step-card {
      border-radius: 8px;
      opacity: 1;
      background: linear-gradient(
        315.51deg,
        rgba(206, 222, 255, 0.21) 17.95%,
        rgba(76, 136, 255, 0.27) 79.99%
      );
      color: #ffffff;
      backdrop-filter: blur(26.799999237060547px);
      position: relative;
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        opacity: 1;
        border-radius: inherit;
        padding: 1px; /* 边框宽度 */
        box-sizing: border-box;
        background: linear-gradient(130.96deg, #91b6ff 14.08%, #214386 43.5%, #91b6ff 68.98%);
        -webkit-mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        -webkit-mask-composite: destination-out;
        mask-composite: exclude;
      }
    }

    .step-content {
      padding: 22px 16px 24px;
      line-height: 1.5;
      position: relative;

      .star-item {
        position: absolute;
        right: 2px;
        top: -5px;
        width: 18px;
        height: 18px;
      }

      .v-group {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 24.85px;
        position: relative;

        &::before {
          content: '';
          width: 82.78%;
          height: 2.5px;
          position: absolute;
          top: 11.56px;
          left: 50%;
          transform: translateX(-50%);
          opacity: 0.5;
          background: linear-gradient(
            90deg,
            rgba(71, 129, 244, 0) -46.7%,
            rgba(71, 129, 244, 0.65) 26.63%,
            rgba(71, 129, 244, 0) 100%
          );
        }

        .group-item {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;

          .image-con {
            position: relative;
            line-height: 0.9;

            .image-icon {
              width: 29.7px;
            }

            .num-text {
              position: absolute;
              right: -1.26px;
              bottom: 0.93px;
              width: 10.7px;
              height: 10.7px;
              opacity: 1;
              border-radius: 2.7px;
              border: 0.27px solid #004be0;
              background: linear-gradient(180deg, #b6ceff 0%, #ffffff 100%);
              font-size: 8px;
              color: #3b76ec;
              display: flex;
              align-items: center;
              justify-content: center;
            }
          }

          .text-con {
            text-align: center;
            font-family: Poppins;
            font-weight: 400;
            font-style: Regular;
            font-size: 12px;
            line-height: 1.5;
            letter-spacing: 0%;
            margin-top: 2.3px;
          }
        }
      }
    }
  }
  .img-con {
    position: absolute;
    left: 22px;
    top: 89px;
    .img-icon {
      width: 106px;
      transform: translateX(-16px);
    }
    .btn-item {
      width: 160px;
      height: 42px;
      opacity: 1;
      border-radius: 8px;
      padding: 10px;
      gap: 10px;
      background: #3b76ec;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: Poppins;
      font-weight: 400;
      font-style: Regular;
      font-size: 12px;
      line-height: 100%;
      letter-spacing: 0%;
      text-align: center;
      text-transform: capitalize;
      color: #fff;
      margin-bottom: 29px;
    }
    .swiper-con {
      width: 100vw;
      transform: translateX(-22px);
      padding: 0 14px;
      img {
        width: 100%;
      }
    }
  }

  .btn-group {
    width: 200px;
    color: #fff;
    position: absolute;
    bottom: 71px;
    left: 50%;
    transform: translateX(-50%);
    .btn-item {
      width: 100%;
      font-family: Poppins;
      font-weight: 400;
      font-style: Regular;
      font-size: 14px;
      line-height: 1.5;
      letter-spacing: 0%;
      border-radius: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      &.primary {
        height: 40px;
        background: linear-gradient(90deg, #64afff 0%, #6f00ff 100%);
        margin-bottom: 13px;
      }
    }
  }
}
</style>
