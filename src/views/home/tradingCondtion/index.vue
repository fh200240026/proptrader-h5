<template>
  <div class="step-container">
    <sub-page-layout :title="TEXTS.HOME.ACCOUNTSIZE.TRADING_CONDITION">
      <div class="top-title">
        <div class="title">
          {{ TEXTS.TRADING_CONDITION.VEBSON_PROP_CHALLENGE }}
        </div>
        <div class="sub-title">
          {{ TEXTS.TRADING_CONDITION.TRADING_CONDITION }}
        </div>
      </div>
      <div class="content">
        <div class="info-title">
          {{ TEXTS.TRADING_CONDITION.ACCOUNT_BALANCE }}
        </div>
        <div class="radio-con">
          <div
            v-for="(option, index) in accountPriceStore.accountPriceData.options"
            :key="index"
            class="radio-item"
            :class="{ active: selectedBalance === option.value }"
            @click="selectedBalance = option.value"
          >
            <div class="radio-item-name">
              {{ option.value }} <span class="text-12">{{ TEXTS.ADD_CHALLENGE.CURRENCY.USD }}</span>
            </div>
            <div v-if="option.promotions" class="radio-item-detail">
              {{ option.promotions }}
            </div>
          </div>
        </div>
        <div class="info-title mb-16">
          {{ currentTitle }}
        </div>
        <van-swipe :loop="false" :width="stepW" @change="onChange">
          <van-swipe-item v-for="item in currentConditions" :key="item.key">
            <div class="step-item">
              <div class="step-li" v-for="li in item.items" :key="li.title">
                <span class="step-li-title">{{ li.title }}</span>
                <div class="step-li-content">
                  <div>
                    {{ li.value }}
                    <span v-if="li.originalPrice" class="original-text">{{
                      li.originalPrice
                    }}</span>
                  </div>
                  <div v-if="li.tag" class="tag-info">{{ li.tag }}</div>
                </div>
              </div>
            </div>
          </van-swipe-item>
          <template #indicator="{ active, total }"> </template>
        </van-swipe>
      </div>
      <div class="btn" @click="handleGo(ROUTES.ADD_CHALLENGE)">
        {{ TEXTS.TRADING_CONDITION.CHALLENGE }}
      </div>
    </sub-page-layout>
    <div class="bottom-container"></div>
  </div>
</template>

<script setup>
import { TEXTS } from '@/constants/texts'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { useAccountPriceStore } from '@/stores/account-price'

const router = useRouter()
const handleGo = name => {
  router.push({ name })
}

const accountPriceStore = useAccountPriceStore()
const selectedBalance = ref('')

// 获取账户价格数据
const refreshAccountPriceData = async () => {
  await accountPriceStore.refreshAccountPriceData()
  // 设置初始选中值为默认选项
  selectedBalance.value = accountPriceStore.getDefaultBalance
}

// 页面加载时获取数据
let isFirstMount = true
const stepW = ref(320)
onMounted(async () => {
  if (isFirstMount) {
    await refreshAccountPriceData()
  }
  isFirstMount = false
  stepW.value = (document.body.offsetWidth * 320) / 375
})

// step-card
const currentConditions = computed(() => {
  return accountPriceStore.accountPriceData.homeData[selectedBalance.value] || []
})

const currentIndex = ref(0)
const onChange = index => (currentIndex.value = index)

const currentTitle = computed(() => {
  return currentConditions.value[currentIndex.value]?.title
})
</script>

<style lang="scss" scoped>
.step-container {
  width: 100vw;
  height: 100%;
  background-color: $bg-dark-1;
  color: $text-white-0;
  position: relative;
  .top-title {
    width: 100%;
    height: 89px;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 0;

    &::before {
      position: absolute;
      left: -80px;
      top: -28.6px;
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
      right: -80px;
      top: -28.6px;
      display: block;
      width: 61px;
      height: 89px;
      background-image: url('@/assets/images/home_account_size_title_bac1.png');
      background-size: 100% 100%;
      content: '';
      transform: scale(5);
    }
    .title {
      font-size: 20px;
      font-weight: 900;
      line-height: 24px;
      text-align: center;
      letter-spacing: 0px;
      color: #f15b44;
      -webkit-font-smoothing: auto;
      -moz-osx-font-smoothing: auto;
      font-family: system-ui;
    }
    .sub-title {
      font-size: 15px;
      font-weight: normal;
      line-height: 22px;
      text-align: center;
      letter-spacing: 0px;
      color: #ffffff;
      opacity: 0.8;
    }
  }
  .content {
    position: relative;
    z-index: 1;
    padding: 0 20px;
    .info-title {
      font-size: 16px;
      font-weight: 600;
      line-height: 22px;
      letter-spacing: 0px;
      color: $text-yellow-0;
      position: relative;
      padding-left: 16px;
      &::before {
        content: '';
        width: 6px;
        height: 6px;
        border-radius: 50%;
        position: absolute;
        top: 50%;
        left: 0;
        transform: translateY(-50%);
        background: $text-yellow-0;
      }
    }
    .text-12 {
      font-size: 12px;
    }
    .mb-16 {
      margin-bottom: 16px;
    }
    .radio-con {
      margin: 16px 0 24px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      .radio-item {
        width: 105px;
        height: 44px;
        border-radius: 4px;
        opacity: 1;
        background: rgba(0, 0, 0, 0.1);
        border: 0.5px solid rgba(255, 255, 255, 0.4);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        white-space: nowrap;
        .radio-item-name {
          font-size: 15px;
          color: $text-white-0;
        }
        .radio-item-detail {
          font-size: 10px;
          color: $primary-color;
          transform: translateY(-3px);
        }
        &.active {
          background: $primary-color;
          font-weight: 900;
          .radio-item-detail {
            color: $text-white-0;
            font-weight: 400;
          }
        }
      }
    }
    .step-item {
      width: 303px;
      border-radius: 20px;
      opacity: 1;
      background: rgba(0, 0, 0, 0.1);
      border: 0.5px solid rgba(255, 255, 255, 0.5);
      margin-right: 16px;
      .step-li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 14px 0;
        margin: 0 12px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1043);
        font-size: 15px;
        font-weight: 500;
        &:last-child {
          border-bottom: none;
        }
        .step-li-content {
          font-size: 15px;
          font-weight: 600;
          color: $primary-color;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-end;
          .original-text {
            font-size: 12px;
            font-weight: 500;
            color: $text-white-0;
            margin-left: 3.5px;
            // 中划线
            text-decoration: line-through;
          }
          .tag-info {
            font-size: 12px;
          }
        }
      }
    }
  }
  .btn {
    margin: 25px 20px;
    height: 50px;
    border-radius: 100px;
    background: linear-gradient(168deg, #f1f002 30%, #fab101 70%);
    box-sizing: border-box;
    border: 1px solid #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 800;
    color: $text-red-0;
    position: relative;
    z-index: 1;
    -webkit-font-smoothing: auto;
    -moz-osx-font-smoothing: auto;
    font-family: system-ui;
  }
  .bottom-container {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 102px;
    overflow: hidden;
    &::after {
      content: '';
      position: absolute;
      bottom: -181px;
      left: -101px;
      width: 577.77px;
      height: 283px;
      background-image: url('@/assets/images/page_footer_bac@2x.png');
      background-size: cover;
    }
  }
}
</style>
