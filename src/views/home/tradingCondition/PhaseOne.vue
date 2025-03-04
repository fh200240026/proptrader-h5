<template>
  <div class="step-container">
    <sub-page-layout :title="t('HOME.ACCOUNTSIZE.TRADING_CONDITION')">
      <div class="top-title">
        <div class="title">
          {{ t('TRADING_CONDITION.VEBSON_PROP_CHALLENGE') }}
        </div>
        <div class="sub-title">
          {{ t('TRADING_CONDITION.TRADING_CONDITION') }}
        </div>
      </div>
      <div class="content">
        <div class="info-title">
          {{ t('TRADING_CONDITION.ACCOUNT_BALANCE') }}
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
              {{ option.value }} <span class="text-12">{{ t('ADD_CHALLENGE.CURRENCY.USD') }}</span>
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
        {{ t('TRADING_CONDITION.CHALLENGE') }}
      </div>
    </sub-page-layout>
    <div class="bottom-container"></div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { useAccountPriceStore } from '@/stores/account-price'

const { t } = useI18n()
const router = useRouter()
const handleGo = name => {
  router.push({
    name,
    query: {
      challengeType: 1
    }
  })
}

const accountPriceStore = useAccountPriceStore()
const selectedBalance = ref('')

// 获取账户价格数据
const refreshAccountPriceData = async () => {
  await accountPriceStore.refreshAccountPriceData({ challengeType: 1 })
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
    width: 100%;
    height: 89px;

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
      color: #f15b44;
      font-family: system-ui;
      font-size: 20px;
      font-weight: 900;
      text-align: center;
      line-height: 24px;
      letter-spacing: 0;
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

  .content {
    position: relative;
    z-index: 1;
    padding: 0 20px;

    .info-title {
      position: relative;
      color: $text-yellow-0;
      font-size: 16px;
      font-weight: 600;
      line-height: 22px;
      letter-spacing: 0;
      padding-left: 16px;

      &::before {
        position: absolute;
        top: 50%;
        left: 0;
        width: 6px;
        height: 6px;
        background: $text-yellow-0;
        content: '';
        border-radius: 50%;
        transform: translateY(-50%);
      }
    }

    .text-12 {
      font-size: 12px;
    }

    .mb-16 {
      margin-bottom: 16px;
    }

    .radio-con {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 16px 0 24px;
      flex-wrap: wrap;
      gap: 8px;

      .radio-item {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 105px;
        height: 44px;
        background: rgb(0 0 0 / 10%);
        border-radius: 4px;
        opacity: 1;
        border: 0.5px solid rgb(255 255 255 / 40%);
        cursor: pointer;
        white-space: nowrap;

        .radio-item-name {
          color: $text-white-0;
          font-size: 15px;
        }

        .radio-item-detail {
          color: $primary-color;
          font-size: 10px;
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
      background: rgb(0 0 0 / 10%);
      border: 0.5px solid rgb(255 255 255 / 50%);
      margin-right: 16px;

      .step-li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 0 12px;
        padding: 14px 0;
        font-size: 15px;
        font-weight: 500;
        border-bottom: 1px solid rgb(255 255 255 / 10.4%);

        &:last-child {
          border-bottom: none;
        }

        .step-li-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-end;
          color: $primary-color;
          font-size: 15px;
          font-weight: 600;

          .original-text {
            color: $text-white-0;
            font-size: 12px;
            font-weight: 500;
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
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    margin: 25px 20px;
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
    user-select: none;

    &:active {
      opacity: 0.9;
    }
  }

  .bottom-container {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 102px;
    overflow: hidden;
    pointer-events: none; // 防止底部装饰元素阻挡点击

    &::after {
      content: '';
      position: absolute;
      bottom: -181px;
      left: -101px;
      width: 577.77px;
      height: 283px;
      background-image: url('@/assets/images/page_footer_bac@2x.png');
      background-size: cover;
      pointer-events: none; // 防止背景图片阻挡点击
    }
  }
}
</style>
