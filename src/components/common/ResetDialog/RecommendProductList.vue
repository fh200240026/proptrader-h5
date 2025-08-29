<template>
  <div class="product-list">
    <div v-for="(product, index) in displayProducts" :key="index" class="product-card">
      <div class="product-info">
        <div class="product-price">
          <span class="product-price-prefix">$</span>
          <span class="product-price-value">{{ product.price }}</span>
        </div>
        <div class="product-details">
          <div class="values">
            <span class="balance">${{ product.balance }}</span>
            <span class="profit">{{ product.profit }}</span>
          </div>
          <div class="labels">
            <span class="balance-text">Balance</span>
            <span class="profit-text">Profit</span>
          </div>
        </div>
      </div>
      <div class="product-action">
        <div class="product-type">
          <span ref="textRef" class="product-type-text">{{ product.type }}</span>
          <svg
            class="product-type-bg"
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
          </svg>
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
      padding: 0.15rem;
      gap: 0.3rem;

      .product-price {
        display: flex;
        align-items: baseline;
        gap: 0.04rem;
        width: 0.7rem;

        .product-price-prefix {
          font-size: 0.14rem;
          font-weight: 500;
          text-align: center;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;
        }

        .product-price-value {
          color: white;
          font-size: 0.26rem;
          font-weight: 700;
          text-align: center;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;
        }
      }

      .product-details {
        .values {
          line-height: 1.2;

          .balance,
          .profit {
            color: white;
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
      align-items: flex-end;
      text-align: right;

      .product-type {
        position: relative;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        align-self: center;
        height: 0.2rem;
        margin-bottom: 0.1rem;
        min-width: 1.08rem; // 设置最小宽度防止过小

        .product-type-text {
          position: relative;
          z-index: 2;
          margin: -0.01rem 0 0 0.1rem;
          padding: 0 0.08rem; // 左右内边距确保文字不贴边
          color: white;
          font-size: 0.12rem;
          font-weight: 400;
          white-space: nowrap;
          font-style: normal;
          line-height: 0.11rem;
          text-transform: capitalize;
        }

        .product-type-bg {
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
        width: 0.73rem;
        height: 0.36rem;
        margin: -0.05rem 0.13rem 0 0;
        background: $primary-color;
        color: white;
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
