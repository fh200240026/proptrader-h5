<template>
  <div class="step-con">
    <div class="img-con">
      <img class="img-1" src="@/assets/images/newGuide/phone_step_1_1.png" alt="" />
      <img class="img-2" src="@/assets/images/newGuide/step_1_1.png" alt="" />
    </div>
    <div class="btn-group">
      <div class="btn-item primary" @click="emit('next')">Start</div>
      <div class="btn-item" @click="emit('skip')">Skip</div>
    </div>
  </div>
</template>

<script setup>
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
  padding: 22px;
  padding-top: 30.46vh;
  .img-con {
    position: relative;
    .img-1 {
      width: 100%;
    }
    .img-2 {
      height: 26px;
      position: absolute;
      top: -13px;
      left: 80px;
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
