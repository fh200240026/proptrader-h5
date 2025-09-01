<template>
  <div class="product-list">
    <div v-for="(product, index) in displayProducts" :key="index" class="product-card">
      <div class="product-info">
        <div class="info-left">
          <div class="product-price">
            <span class="product-price-prefix">$</span>
            <span class="product-price-integer">{{ getIntegerPart(product.price) }}</span>
            <span v-if="getDecimalPart(product.price)" class="product-price-decimal"
              >.{{ getDecimalPart(product.price) }}</span
            >
          </div>
          <div class="product-type">{{ product.type }}</div>
        </div>
        <div class="product-details">
          <div class="values">
            <span class="balance">${{ product.balance }}</span>
            <span class="profit">{{ product.profit }}</span>
          </div>
          <div class="labels">
            <span class="balance-text">Balance</span>
            <span class="profit-text">Split</span>
          </div>
        </div>
      </div>
      <div class="product-action">
        <div v-if="product.promotion" class="product-tag">
          <span ref="textRef" class="product-tag-text">{{ product.promotion }}</span>
          <svg
            class="product-tag-bg"
            xmlns="http://www.w3.org/2000/svg"
            height="17"
            viewBox="0 0 108 17"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M99.5 0.5H0.942383L10.1299 14.082C11.1528 15.5939 12.8591 16.4998 14.6846 16.5H103.5C105.433 16.5 107 14.933 107 13V8C107 3.85789 103.642 0.500018 99.5 0.5Z"
              fill="url(#paint0_linear_3521_26279)"
              stroke="#FFD8D5"
            />
            <defs>
              <linearGradient
                id="paint0_linear_3521_26279"
                x1="49.5"
                y1="57.5"
                x2="107.5"
                y2="7.49473"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.110131" stop-color="#F05AC5" />
                <stop offset="0.198711" stop-color="#FFA2E5" />
                <stop offset="0.370598" stop-color="#F05AC5" />
                <stop offset="1" stop-color="#FFB89A" />
              </linearGradient>
            </defs>
          </svg>
          <!-- <svg
            class="product-tag-bg"
            xmlns="http://www.w3.org/2000/svg"
            height="20"
            viewBox="0 0 108 20"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M107.5 8C107.5 3.58172 103.918 0 99.5 0H0L9.75903 16.5479C10.8379 18.3773 12.8034 19.5 14.9272 19.5H99.5C103.918 19.5 107.5 15.9183 107.5 11.5V8Z"
              fill="white"
              fill-opacity="0.1"
            />
            <path
              d="M107.5 8C107.5 3.58172 103.918 0 99.5 0H0L9.75903 16.5479C10.8379 18.3773 12.8034 19.5 14.9272 19.5H99.5C103.918 19.5 107.5 15.9183 107.5 11.5V8Z"
              fill="url(#paint0_linear_2779_28571)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_2779_28571"
                x1="100%"
                y1="50%"
                x2="0%"
                y2="50%"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#21A2FF" />
                <stop offset="1" stop-color="#8457FF" />
              </linearGradient>
            </defs>
          </svg> -->
        </div>
        <component
          :is="buttonComponent"
          class="get-it-btn-small"
          @click="handleGetProduct(product)"
        >
          Get It
        </component>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useDeviceType } from '@/composables/useDeviceType'
import { ROUTES } from '@/constants/routes'

const router = useRouter()
const { isPCDevice } = useDeviceType()

const props = defineProps({
  // 推荐产品列表
  recommendList: {
    type: Array,
    default: () => []
  },
  // 加载状态
  recommendLoading: {
    type: Boolean,
    default: false
  }
})

// 根据设备类型选择按钮组件
const buttonComponent = computed(() => {
  return isPCDevice.value ? 'el-button' : 'van-button'
})

// 计算推荐产品列表，转换API数据为组件所需格式
const displayProducts = computed(() => {
  if (!props.recommendList || props.recommendList.length === 0) {
    return []
  }

  return props.recommendList.map(item => ({
    price: item.price,
    balance: item.accountSize, // API中的accountSize对应界面的balance
    profit: `${Math.round(item.profitRatio * 100)}%`, // 分润比例从小数转换为百分比显示
    type: getChallengeTypeName(item.challengeType), // 挑战类型转换为名称
    promotion: item.promotion // 促销活动
  }))
})

// 挑战类型转换为显示名称
const getChallengeTypeName = type => {
  const typeMap = {
    0: '2 Step Account',
    1: '1 Step Account',
    3: 'Instant Account',
    4: 'Climber Account'
  }
  return typeMap[type] || '2 Step Account'
}

// 根据产品类型名称获取对应的挑战类型值
const getChallengeTypeValue = typeName => {
  const typeMap = {
    '2 Step Account': 0,
    '1 Step Account': 1,
    'Instant Account': 3,
    'Climber Account': 4
  }
  return typeMap[typeName] || 0
}

// 获取价格的整数部分
const getIntegerPart = price => {
  return Math.floor(parseFloat(price) || 0).toString()
}

// 获取价格的小数部分
const getDecimalPart = price => {
  const num = parseFloat(price) || 0
  const decimal = (num % 1).toFixed(2).substring(2)
  return decimal !== '00' ? decimal : null
}

// 处理点击推荐产品
const handleGetProduct = product => {
  // 根据设备类型选择路由
  const routeName = isPCDevice.value ? ROUTES.PC.ADD_CHALLENGE : ROUTES.ADD_CHALLENGE

  // 构建路由参数
  const routeParams = {
    challengeType: getChallengeTypeValue(product.type), // 根据产品类型获取挑战类型值
    balance: product.balance, // 账户余额
    accountType: 'basic' // 默认基础账户类型，可根据需要调整
  }

  console.log('跳转到添加挑战页面:', { routeName, routeParams, product })

  // 跳转到对应的添加挑战页面
  router.push({
    name: routeName,
    query: routeParams
  })
}
</script>

<style lang="scss" scoped>
.product-list {
  position: absolute;
  inset: 4rem 0.38rem 0.4rem;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.06rem;
  overflow: hidden auto;

  .product-card {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 3rem;
    height: 0.83rem;
    border-radius: 0.12rem;
    background: url('@/assets/images/account/reset-account-dialog-image-1.png') no-repeat center
      center;
    background-size: cover;
    backdrop-filter: blur(0.1rem);

    .product-info {
      display: flex;
      align-items: center;
      padding: 0.15rem 0;
      gap: 0.18rem;

      .info-left {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 0.96rem;

        .product-type {
          width: 100%;
          color: $primary-light-blue;
          font-size: 0.1rem;
          font-weight: 400;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;
          text-align: center;
        }

        .product-price {
          display: flex;
          justify-content: center;
          align-items: baseline;
          gap: 0.02rem;
          width: 100%;

          .product-price-prefix {
            font-size: 0.12rem;
            font-weight: 500;
            text-align: center;
            font-style: normal;
            line-height: 1;
            text-transform: capitalize;
          }

          .product-price-integer {
            color: #fff;
            font-size: 0.32rem;
            font-weight: 700;
            text-align: center;
            font-style: normal;
            line-height: 1;
            text-transform: capitalize;
          }

          .product-price-decimal {
            color: #fff;
            font-size: 0.12rem;
            font-size: 12px;
            font-weight: 400;
            text-align: center;
            font-style: normal;
            line-height: 1;
            text-transform: capitalize;
          }
        }
      }

      .product-details {
        .values {
          line-height: 1.2;

          .balance,
          .profit {
            color: #fff;
            font-size: 0.14rem;
            font-weight: 600;
            font-style: normal;
            text-transform: capitalize;
          }

          .balance {
            margin-right: 0.1rem;
          }
        }

        .labels {
          color: $primary-light-blue;
          font-size: 0.12rem;
          font-weight: 400;
          text-align: center;
          font-style: normal;
          line-height: 1.2;
          text-transform: capitalize;

          .balance-text {
            margin-right: 0.1rem;
          }
        }
      }
    }

    .product-action {
      position: absolute;
      top: 0;
      right: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-end;
      height: 0.83rem;

      // background: #fff;
      text-align: right;

      .product-tag {
        position: absolute;
        top: 0;
        right: 0;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        align-self: center;
        margin-bottom: 0.1rem;
        min-width: 1.08rem; // 设置最小宽度防止过小
        height: 0.17rem;

        .product-tag-text {
          position: relative;
          z-index: 2;
          color: #fff;
          font-size: 0.1rem;
          font-weight: 700;
          text-align: center;
          white-space: nowrap;
          font-style: italic;
          line-height: 1;
          text-transform: capitalize;
        }

        .product-tag-bg {
          position: absolute;
          top: 0;
          left: 0;
          z-index: 1;
          width: 100%;
          height: 100%;
        }
      }

      .get-it-btn-small {
        display: flex;
        justify-content: center;
        align-items: center;
        min-width: 0.73rem;
        max-width: 0.85rem;
        height: 0.36rem;
        margin: 0 0.13rem 0 0;
        background: $primary-color;
        color: #fff;
        font-size: 0.14rem;
        font-weight: 600;
        text-align: center;
        border: none;
        border-radius: 0.55rem;
        cursor: pointer;
        gap: 0.1rem;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;
        transition: opacity 0.3s ease;

        &:hover,
        &:focus {
          opacity: 0.8;
          transform: scale(0.98);
        }
      }
    }
  }
}
</style>
