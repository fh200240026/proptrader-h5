<template>
  <div class="step-con">
    <div class="card-container">
      <div class="step-card">
        <div class="step-content">
          <img class="star-item" src="@/assets/images/newGuide/star.png" />
          <div class="step-ad">
            <div class="ad-item">30 day</div>
            <div class="ad-item">2-Step challenge</div>
          </div>
          <div class="step-ad-desc">
            <div>{{ promPageParticipateStore.participatorCount }} Challenger experienced</div>
            <div>
              ${{ formatNumber(promPageParticipateStore.withdrawAmount) }} Success Rewards Issued
            </div>
          </div>
        </div>
      </div>
      <div class="radius"></div>
    </div>
    <div class="img-con">
      <img class="img-icon" src="@/assets/images/newGuide/phone_step_2_1.png" alt="" />
      <div class="btn-item">Free Challenge</div>
      <div class="swiper-con">
        <img src="@/assets/images/newGuide/phone_step_1_free.png" alt="" />
      </div>
    </div>
    <div class="btn-group">
      <div class="btn-item primary" @click="emit('next')">Next (2/4)</div>
      <div class="btn-item" @click="emit('skip')">Skip</div>
    </div>
  </div>
</template>

<script setup>
import { usePromPageParticipateStore } from '@/stores/prom-page-participate'
const emit = defineEmits(['skip', 'next'])
// 使用活动参与数据 store
const promPageParticipateStore = usePromPageParticipateStore()

// 格式化数字为千分位
const formatNumber = num => {
  if (!num) return '0'
  return num.toLocaleString()
}

// 组件挂载
onMounted(async () => {
  // 获取活动参与数据
  await promPageParticipateStore.fetchPromPageParticipateData({ variable: '1' })
})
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
    top: 84px;
    left: 14px;
    &::before {
      content: '';
      display: block;
      position: absolute;
      z-index: -1;
      width: 1px;
      height: 81px;
      background: linear-gradient(90deg, #86afff 0%, rgba(134, 175, 255, 0) 100%);
      bottom: -32px;
      right: 49px;
    }

    .radius {
      content: '';
      display: block;
      width: 11px;
      height: 11px;
      background: rgba(#3b76ec, 0.3);
      border-radius: 50%;
      position: absolute;
      bottom: -37px;
      right: 44px;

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
      padding: 19px 20px;
      line-height: 1.5;
      position: relative;

      .star-item {
        position: absolute;
        right: 2px;
        top: -5px;
        width: 18px;
        height: 18px;
      }

      .step-ad {
        font-family: Roboto;
        font-weight: 900;
        font-style: Italic;
        font-size: 18px;
        line-height: 1.5;
        letter-spacing: 0;
        text-align: center;
        vertical-align: middle;
        text-transform: capitalize;
        display: flex;
        align-items: center;
        gap: 18px;
        margin-bottom: 17px;
        .ad-item {
          font-family: Roboto;
          background-image: linear-gradient(
            90.25deg,
            #86aeff 0.22%,
            #e8e4ff 44.02%,
            #ffffff 107.17%
          );
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      }
      .step-ad-desc {
        font-family: Poppins;
        font-weight: 400;
        font-style: Regular;
        font-size: 12px;
        line-height: 1.2;
        letter-spacing: 0%;
        text-align: center;
      }
    }
  }
  .img-con {
    position: absolute;
    right: 24px;
    top: 162px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    .img-icon {
      width: 106px;
    }
    .btn-item {
      width: 160px;
      height: 42px;
      opacity: 1;
      border-radius: 8px;
      padding: 10px;
      gap: 10px;
      background: rgba(#ffffff, 0.1);
      backdrop-filter: blur(20px);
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
      border: 1px solid #ffffff;
      margin-bottom: 29px;
      margin-top: -21px;
    }
    .swiper-con {
      width: 100vw;
      transform: translate(14px, 70px);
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
