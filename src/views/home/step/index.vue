<template>
  <div class="step-container">
    <sub-page-layout :title="TEXTS.HOME.ACCOUNTSIZE.STEP">
      <div class="top-title">
        <div class="title">
          {{ TEXTS.STEP.TITLE }}
        </div>
        <div class="sub-title">
          {{ TEXTS.STEP.DESC }}
        </div>
      </div>
      <van-swipe
        :loop="false"
        :width="stepW"
        class="step-swipe"
        :class="{ 'is-last': currentIndex === list.length - 1 }"
        @change="onChange"
      >
        <van-swipe-item v-for="(item, index) in list" :key="item.key">
          <div
            class="step-item"
            :class="{ last: index < currentIndex, next: index > currentIndex }"
            :style="{ borderColor: item.color }"
          >
            <div class="head-container" :style="`background: url(${item.bg}) no-repeat;`">
              <div class="mb-4">{{ TEXTS.STEP.STEP }}{{ item.key }}</div>
              <div>{{ item.title }}</div>
            </div>
            <div class="content" :class="item.contentBg">
              <div class="desc">{{ item.desc }}</div>
              <div v-for="li in item.list" class="card-li" :style="{ color: item.color }">
                <div class="icon" :style="{ backgroundColor: item.color }">
                  <van-icon name="success" />
                </div>
                {{ li }}
              </div>
            </div>
          </div>
        </van-swipe-item>
        <template #indicator="{ active, total }"> </template>
      </van-swipe>
      <div class="btn" @click="handleGo(ROUTES.ADD_CHALLENGE)">{{ TEXTS.STEP.CHALLENGE }}</div>
    </sub-page-layout>
    <div class="bottom-container"></div>
  </div>
</template>

<script setup>
import { TEXTS } from '@/constants/texts'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import home_step_bg1 from '@/assets/images/home_step_bg1.png'
import home_step_bg2 from '@/assets/images/home_step_bg2.png'
import home_step_bg3 from '@/assets/images/home_step_bg3.png'

const router = useRouter()
const handleGo = name => {
  router.push({ name })
}
const stepW = ref(354)
onMounted(async () => {
  stepW.value = (document.body.offsetWidth * 354) / 375
})

const currentIndex = ref(0)
const onChange = index => (currentIndex.value = index)

const list = [
  {
    key: 1,
    title: TEXTS.STEP.CHALLENGE_PHASE,
    color: '#00A4C3',
    bg: home_step_bg1,
    contentBg: 'blue',
    desc: TEXTS.STEP.CHALLENGE_PHASE_DESC,
    list: [
      TEXTS.GUIDE.STEP02.CARD_STEP_LI_01,
      TEXTS.GUIDE.STEP02.CARD_STEP_LI_02,
      TEXTS.GUIDE.STEP02.CARD_STEP_LI_03,
      TEXTS.GUIDE.STEP02.CARD_STEP_LI_04
    ]
  },
  {
    key: 2,
    title: TEXTS.STEP.EVALUATION_PHASE,
    color: '#00AC68',
    bg: home_step_bg2,
    contentBg: 'green',
    desc: TEXTS.STEP.EVALUATION_PHASE_DESC,
    list: [
      TEXTS.GUIDE.STEP02.CARD_STEP_02_LI_01,
      TEXTS.GUIDE.STEP02.CARD_STEP_LI_02,
      TEXTS.GUIDE.STEP02.CARD_STEP_LI_03,
      TEXTS.GUIDE.STEP02.CARD_STEP_LI_04
    ]
  },
  {
    key: 3,
    title: TEXTS.STEP.BECOME_PROP_TRADER,
    color: '#F15B44',
    bg: home_step_bg3,
    contentBg: 'red',
    desc: TEXTS.STEP.BECOME_PROP_TRADER_DESC,
    list: [
      TEXTS.GUIDE.STEP03.CARD_LI_01,
      TEXTS.GUIDE.STEP03.CARD_LI_02,
      TEXTS.GUIDE.STEP03.CARD_LI_03,
      TEXTS.GUIDE.STEP03.CARD_LI_04
    ]
  }
]
</script>

<style lang="scss" scoped>
.step-container {
  position: relative;
  width: 100vw;
  height: 100%;
  color: $text-white-0;
  background-color: $bg-dark-1;

  .top-title {
    position: relative;
    z-index: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin: 31px 0 34px;
    padding: 0 10px;

    &::before {
      position: absolute;
      top: -28.6px;
      left: -80px;
      display: block;
      width: 61px;
      height: 89px;
      background-image: url('@/assets/images/home_account_size_title_bac2.png');
      background-size: 100% 100%;
      content: '';
      transform: scale(5);
    }

    &::after {
      position: absolute;
      top: -28.6px;
      right: -80px;
      display: block;
      width: 61px;
      height: 89px;
      background-image: url('@/assets/images/home_account_size_title_bac1.png');
      background-size: 100% 100%;
      content: '';
      transform: scale(5);
    }

    .title {
      color: $primary-color;
      font-family: system-ui;
      font-size: 21px;
      font-weight: 900;
      text-align: center;
      line-height: 24px;
      letter-spacing: 0;
      margin-bottom: 8px;
      -webkit-font-smoothing: auto;
      -moz-osx-font-smoothing: auto;
    }

    .sub-title {
      color: #fff;
      font-size: 15px;
      font-weight: normal;
      text-align: center;
      line-height: 22px;
      letter-spacing: 0;
      opacity: 0.8;
    }
  }

  .step-swipe {
    position: relative;
    z-index: 1;

    .step-item {
      width: 300px;
      height: 409px;
      margin-left: 38px;
      margin-right: 16px;
      border-radius: 20px;
      border: 1px solid;
      transition: all 0.3s;
      overflow: hidden;
      background-color: #fff;

      &.last {
        transform: scale(0.8772) translateX(21%);
      }

      &.next {
        transform: scale(0.8772) translateX(-7%);
        margin-left: 0;
      }

      .head-container {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 99px;
        font-size: 18px;
        font-weight: bold;
        background-size: cover !important;

        .mb-4 {
          margin-bottom: 4px;
        }
      }

      .content {
        height: 287px;

        &.blue {
          background: linear-gradient(180deg, rgba(#44f1de, 0.2) 0%, #fff 37%);
        }

        &.green {
          background: linear-gradient(180deg, rgba(#00ac68, 0.2) 0%, #fff 37%);
        }

        &.red {
          background: linear-gradient(180deg, rgba(#f15b44, 0.2) 0%, #fff 37%);
        }

        .desc {
          padding: 15px 16px 11px;
          color: $text-black-1;
          font-size: 14px;
          font-weight: normal;
          line-height: 19px;
        }

        .card-li {
          display: flex;
          align-items: center;
          padding: 0 16px;
          color: #00a4c3;
          font-size: 15px;
          line-height: 18px;
          margin-bottom: 8px;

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
    }

    &.is-last {
      transform: translateX(-6%);
    }
  }

  .btn {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    margin: 56px 20px 50px;
    background: linear-gradient(168deg, #f1f002 30%, #fab101 70%);
    color: $text-red-0;
    font-family: system-ui;
    font-size: 20px;
    font-weight: 800;
    border-radius: 100px;
    box-sizing: border-box;
    border: 1px solid #fff;
    -webkit-font-smoothing: auto;
    -moz-osx-font-smoothing: auto;
    cursor: pointer;

    &:active {
      opacity: 0.9;
    }
  }

  .bottom-container {
    position: fixed;
    bottom: 0;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 143px;
    overflow: hidden;
    pointer-events: none;

    &::after {
      content: '';
      position: absolute;
      bottom: -140px;
      left: -101px;
      width: 577.77px;
      height: 283px;
      background-image: url('@/assets/images/page_footer_bac@2x.png');
      background-size: cover;
      pointer-events: none;
    }
  }
}
</style>
