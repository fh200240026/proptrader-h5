<template>
  <div class="step-02-view">
    <div class="title">{{ TEXTS.GUIDE.STEP02.TITLE }}</div>
    <div class="desc">{{ TEXTS.GUIDE.STEP02.DESC }}</div>
    <div class="desc mb-24">{{ TEXTS.GUIDE.STEP02.DESC1 }}</div>
    <div class="card-item mb-16">
      <div class="card-header">
        <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_01 }}</div>
        <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_01_TITLE }}</div>
      </div>
      <div class="card-body">
        <div class="card-li">
          <div class="icon">
            <van-icon name="success" />
          </div>
          <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_LI_01 }}</div>
        </div>
        <div class="card-li">
          <div class="icon">
            <van-icon name="success" />
          </div>
          <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_LI_02 }}</div>
        </div>
        <div class="card-li">
          <div class="icon">
            <van-icon name="success" />
          </div>
          <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_LI_03 }}</div>
        </div>
        <div class="card-li">
          <div class="icon">
            <van-icon name="success" />
          </div>
          <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_LI_04 }}</div>
        </div>
      </div>
    </div>
    <div class="card-item green-theme">
      <div class="card-header">
        <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_02 }}</div>
        <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_02_TITLE }}</div>
      </div>
      <div class="card-body">
        <div class="card-li">
          <div class="icon">
            <van-icon name="success" />
          </div>
          <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_02_LI_01 }}</div>
        </div>
        <div class="card-li">
          <div class="icon">
            <van-icon name="success" />
          </div>
          <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_LI_02 }}</div>
        </div>
        <div class="card-li">
          <div class="icon">
            <van-icon name="success" />
          </div>
          <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_LI_03 }}</div>
        </div>
        <div class="card-li">
          <div class="icon">
            <van-icon name="success" />
          </div>
          <div>{{ TEXTS.GUIDE.STEP02.CARD_STEP_LI_04 }}</div>
        </div>
      </div>
    </div>
    <div class="btn" @click="handleNext">{{ TEXTS.GUIDE.STEP01.NEXT_BTN }}</div>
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
.step-02-view {
  position: relative;
  z-index: 1;
  padding: 40px 30px 0;
  color: #fff;

  .mb-24 {
    margin-bottom: 24px;
  }

  .mb-16 {
    margin-bottom: 16px;
  }

  .title {
    font-size: 24px;
    font-weight: 900;
    line-height: 24px;
    margin-bottom: 7px;
  }

  .desc {
    font-size: 15px;
    line-height: 22px;
    opacity: 0.8;
  }

  .card-item {
    border-radius: 12px;
    border: 0.88px solid #00a4c3;
    overflow: hidden;

    .card-header {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 70px;
      font-size: 15.79px;
      font-weight: bold;
      background-image: url('@/assets/images/guide_step_02_bac.png');
      background-size: cover;
    }

    .card-body {
      padding: 20px 0 20px 77px;
      background-color: #fff;

      .card-li {
        display: flex;
        align-items: center;
        color: #00a4c3;
        font-size: 13px;
        font-weight: 600;
        margin-bottom: 10px;

        &:last-child {
          margin-bottom: 0;
        }

        .icon {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 14px;
          height: 14px;
          color: #fff;
          font-size: 10px;
          border-radius: 3px;
          background-color: #00a4c3;
          margin-right: 8px;
        }
      }
    }

    &.green-theme {
      border-color: #00ac68;

      .card-header {
        background-image: url('@/assets/images/guide_step_02_bac2.png');
      }

      .card-body {
        .card-li {
          color: #00ac68;

          .icon {
            background-color: #00ac68;
          }
        }
      }
    }
  }

  .btn {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    margin: 32px 0 0;
    font-size: 18px;
    font-weight: 500;
    background-color: #f15b44;
    border-radius: 614px;
    cursor: pointer;
  }
}
</style>
