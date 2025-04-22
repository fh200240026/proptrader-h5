<template>
  <div class="step-01-view">
    <img class="logo" src="@/assets/images/logo/logo_white_new.png" alt="" />
    <div class="container">
      <div class="title">{{ TEXTS.GUIDE.STEP01.TITLE }}</div>
      <div class="desc">{{ TEXTS.GUIDE.STEP01.LI01 }}</div>
      <div class="desc">{{ TEXTS.GUIDE.STEP01.LI02 }}</div>
      <div class="desc">{{ TEXTS.GUIDE.STEP01.LI03 }}</div>
      <div class="desc">{{ TEXTS.GUIDE.STEP01.LI04 }}</div>
      <div class="btn" @click="handleNext">{{ TEXTS.GUIDE.STEP01.NEXT_BTN }}</div>
    </div>
  </div>
</template>

<script setup>
import { defineEmits } from 'vue'
import { TEXTS } from '@constants/texts'
const emit = defineEmits(['next'])

const handleNext = () => {
  emit('next')
}
</script>

<style lang="scss" scoped>
.step-01-view {
  position: relative;
  z-index: 1;
  padding: 0 13px;
  color: #fff;

  .logo {
    width: 171.64px;
    height: 45.53px;
    margin-top: 116px;
    margin-bottom: 75.47px;
    object-fit: contain;
  }

  .container {
    padding: 0 11px;

    .title {
      font-size: 28px;
      font-weight: 900;
      line-height: 24px;
      letter-spacing: 0;
      margin-bottom: 24px;
    }

    .desc {
      position: relative;
      font-size: 20px;
      margin-bottom: 8px;
      padding-left: 21px;
      line-height: 28px;
      opacity: 0.8;

      &:last-child {
        margin-bottom: 0;
      }

      &::before {
        position: absolute;
        top: 50%;
        left: 0;
        display: block;
        width: 6px;
        height: 6px;
        content: '';
        border-radius: 50%;
        background-color: #fff;
        transform: translateY(-50%);
      }
    }

    .btn {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 50px;
      margin: 94px 0 0;
      font-size: 18px;
      font-weight: 500;
      background-color: #f15b44;
      border-radius: 614px;
      cursor: pointer;
    }
  }
}
</style>
