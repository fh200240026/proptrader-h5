<template>
  <div class="step-con">
    <div class="main">
      <div class="footer-card-con">
        <div class="card-container">
          <div class="step-card">
            <div class="step-content">
              <img class="star-item" src="@/assets/images/newGuide/star.png" />
              Common platform features, leaderboards, and FAQs
            </div>
          </div>
          <div class="radius"></div>
        </div>
        <div class="card-container item-2">
          <div class="step-card">
            <div class="step-content">
              <img class="star-item" src="@/assets/images/newGuide/star.png" />
              Your challenge account information
            </div>
          </div>
          <div class="radius"></div>
        </div>
      </div>
      <div class="footer-con">
        <div class="footer-item">
          <img class="footer-img-item" :src="navigationIcon" alt="" />
          <div class="footer-text">Navigation</div>
        </div>
        <div class="footer-item">
          <img class="footer-img-item" :src="accountIcon" alt="" />
          <div class="footer-text">Account</div>
        </div>
      </div>
    </div>
    <div class="btn-group">
      <img class="img-icon" src="@/assets/images/newGuide/phone_step_3_1.png" alt="" />
      <div class="btn-item primary" @click="emit('next')">Next (3/4)</div>
      <div class="btn-item" @click="emit('skip')">Skip</div>
    </div>
  </div>
</template>

<script setup>
import navigationIcon from '@/assets/images/tabbar/navigation@2x.png'
import accountIcon from '@/assets/images/tabbar/account@2x.png'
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
  padding: 22px 0;
  .main {
    position: absolute;
    bottom: 13px;
    left: 4.5px;
    .footer-card-con {
      position: relative;
      .card-container {
        position: absolute;
        bottom: 334px;
        left: 9.5px;
        &::before {
          content: '';
          display: block;
          position: absolute;
          z-index: -1;
          width: 1px;
          height: 340px;
          background: linear-gradient(90deg, #86afff 0%, rgba(134, 175, 255, 0) 100%);
          bottom: -328px;
          left: 26px;
        }

        .radius {
          content: '';
          display: block;
          width: 11px;
          height: 11px;
          background: rgba(#3b76ec, 0.3);
          border-radius: 50%;
          position: absolute;
          bottom: -333px;
          left: 21px;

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
          width: 198px;
          padding: 14px 12px;
          line-height: 1.2;
          position: relative;
          font-size: 12px;
          text-align: center;

          .star-item {
            position: absolute;
            right: 2px;
            top: -5px;
            width: 18px;
            height: 18px;
          }
        }

        &.item-2 {
          bottom: 252px;
          left: 71px;
          &::before {
            height: 258px;
            bottom: -247px;
            left: 43px;
          }

          .radius {
            bottom: -252px;
            left: 38px;
          }
        }
      }
    }
    .footer-con {
      display: flex;
      align-items: center;
      gap: 8.5px;
      .footer-item {
        width: 71px;
        height: 71px;
        border-radius: 50%;
        border: 1px solid #8cb2ff;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        .footer-img-item {
          width: 16px;
          margin-bottom: 2px;
        }
        .footer-text {
          font-size: 12px;
          line-height: 1.5;
          color: #fff;
        }
      }
    }
  }
  .btn-group {
    width: 200px;
    color: #fff;
    position: absolute;
    bottom: 71px;
    right: 19px;
    .img-icon {
      width: 81px;
      position: relative;
      z-index: -1;
      left: 50%;
      transform: translate(-50%, 9px);
    }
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
