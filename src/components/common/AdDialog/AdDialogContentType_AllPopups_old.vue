<template>
  <div class="all-popups-dialog">
    <div class="popups-content">
      <div class="popups-title">
        {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.PROMOTIONS_TITLE') }}
      </div>
      <div class="popups-subtitle">
        {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.PROMOTIONS_SUBTITLE') }}
      </div>

      <div class="popup-cards">
        <!-- 先用后付的待付款弹窗 -->
        <template v-if="payLaterAccountList.length > 0">
          <div
            v-for="(account, index) in payLaterAccountList"
            :key="`pay-later-${index}`"
            class="popup-card-item"
            @click="handleClick('PAY_LATER_ACCOUNT_PAY', account)"
          >
            <div class="card-content">
              <div class="card-info">
                <div class="card-title">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.PAY_LATER_ACCOUNT_PAY.TITLE') }}
                </div>
                <div class="card-desc">
                  {{
                    t('AD_DIALOG.HOME_POPUPS_DIALOG.PAY_LATER_ACCOUNT_PAY.DESC_SIMPLE', {
                      accountSize: account.accountSize
                    })
                  }}
                </div>
              </div>
              <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
            </div>
          </div>
        </template>

        <!-- 1k账户首次$6.99弹窗 -->
        <div
          v-if="hasPopUp(POPUP_NAMES.FIRST_1000)"
          class="popup-card-item"
          @click="handleClick('FIRST1000')"
        >
          <div class="card-content">
            <div class="card-info">
              <div class="card-title">
                {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FIRST_1000.TITLE') }}
              </div>
              <div class="card-desc">
                {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FIRST_1000.DESC') }}
              </div>
            </div>
            <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
          </div>
        </div>

        <!-- 先用后付领取弹窗 -->
        <div
          v-if="hasPopUp(POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE)"
          class="popup-card-item"
          @click="handleClick('PAY_LATER_ACCOUNT_GIVE')"
        >
          <div class="card-content">
            <div class="card-info">
              <div class="card-title">
                {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.PAY_LATER_ACCOUNT_GIVE.TITLE') }}
              </div>
              <div class="card-desc">
                {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.PAY_LATER_ACCOUNT_GIVE.DESC_SIMPLE') }}
              </div>
            </div>
            <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
          </div>
        </div>

        <!-- 免费500弹窗 -->
        <div
          v-if="hasPopUp(POPUP_NAMES.FREE_500)"
          class="popup-card-item"
          @click="handleClick('FREE500')"
        >
          <div class="card-content">
            <div class="card-info">
              <div class="card-title">
                {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FREE_FUNDED_ACCOUNT.TITLE') }}
              </div>
              <div class="card-desc">
                {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FREE_FUNDED_ACCOUNT.DESC') }}
              </div>
            </div>
            <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
          </div>
        </div>

        <!-- 注册组合券 -->
        <div
          v-if="hasPopUp(POPUP_NAMES.COMBINED_COUPON)"
          class="popup-card-item"
          @click="handleClick('COMBINED_COUPON')"
        >
          <div class="card-content">
            <div class="card-info">
              <div class="card-title">
                {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.COMBINED_COUPON.TITLE') }}
              </div>
              <div class="card-desc">
                {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.COMBINED_COUPON.DESC') }}
              </div>
            </div>
            <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
          </div>
        </div>

        <!-- 2k账户首次购买 -->
        <div
          v-if="hasPopUp(POPUP_NAMES.FIRST_2000)"
          class="popup-card-item"
          @click="handleClick('FIRST2000')"
        >
          <div class="card-content">
            <div class="card-info">
              <div class="card-title">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FIRST_2000.TITLE') }}</div>
              <div class="card-desc">
                {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FIRST_2000.DESC') }}
              </div>
            </div>
            <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="close-btn" @click="handleClose">
      <van-icon name="cross" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHomeNewStore } from '@/stores/home-new'
import { ROUTES } from '@/constants/routes'
import { POPUP_NAMES, POPUP_CODE, POPUP_BURIAL_POINT_TYPE } from '@/constants/enums'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { useAuthStore } from '@/stores/auth-dialog'

// 获取store、router和i18n
const homeNewStore = useHomeNewStore()
const router = useRouter()
const { t } = useI18n()

// 事件
const emit = defineEmits(['update:canClose', 'close', 'click', 'update:show'])

// 获取后付费账户列表
const payLaterAccountList = computed(() => {
  return homeNewStore.homeData?.payLaterAccountList || []
})

// 获取弹窗列表
const popUps = computed(() => {
  return homeNewStore.homeData?.popUps || []
})

// 检查特定弹窗类型是否存在
const hasPopUp = popupName => {
  return popUps.value.includes(popupName)
}

// 处理弹窗关闭
const handleClose = () => {
  emit('update:canClose', true)
  emit('close')
}

// 处理先用后付的待付款弹窗点击
const handlePayLaterAccountPay = account => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.PAY_LATER_ACCOUNT_PAY_CLICK
    })
  )

  const ftmoChallengeOrderId = account.ftmoChallengeOrderId || ''
  // 准备查询参数
  const query = {
    popupCode: POPUP_CODE.PAY_LATER_ACCOUNT_PAY
  }
  // 如果存在挑战订单ID，添加到查询参数中
  if (ftmoChallengeOrderId) {
    query.ftmoChallengeOrderId = ftmoChallengeOrderId
  }
  // 跳转到购买挑战页面
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query
  })
  emit('close')
}

// 处理1k账户首次$6.99弹窗点击
const handleFirst1000 = () => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.FIRST1000_CLICK
    })
  )

  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      popupCode: POPUP_CODE.FIRST1000,
      balance: 1000
    }
  })
  emit('close')
}

// 处理先用后付领取弹窗点击
const handlePayLaterAccountGive = () => {
  router.push({
    name: ROUTES.PAY_LATER,
    query: {
      popupCode: POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE
    }
  })
  emit('close')
}

// 处理免费500弹窗点击
const handleFree500 = () => {
  router.push({
    name: ROUTES.FREE_ACCOUNT,
    query: {
      popupCode: POPUP_CODE.FREE_500
    }
  })
  emit('close')
}

// 处理注册组合券点击
const handleCombinedCoupon = () => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.COMBINED_COUPON_CLICK
    })
  )

  // 获取组合优惠券列表
  const combineCoupons = homeNewStore.homeData?.combineCoupons || []

  if (combineCoupons.length > 0) {
    // 查找拥有最大账户规格的优惠券
    let maxBalanceCoupon = combineCoupons[0]
    let maxBalance = 0

    for (const coupon of combineCoupons) {
      if (coupon.applicableProduct) {
        // 从applicableProduct中提取所有账户规格，并找出最大值
        const balances = coupon.applicableProduct.split(',').map(size => parseInt(size))
        const currentMaxBalance = Math.max(...balances)

        // 如果当前优惠券的最大规格比已记录的大，则更新
        if (currentMaxBalance > maxBalance) {
          maxBalance = currentMaxBalance
          maxBalanceCoupon = coupon
        }
      }
    }

    // 跳转到账户购买页，传递优惠券ID
    router.push({
      name: ROUTES.ADD_CHALLENGE,
      query: {
        popupCode: POPUP_CODE.COMBINED_COUPON,
        couponId: maxBalanceCoupon.id
        // 如果最大账户规格存在，将其作为默认选择的余额传递
        // ...(maxBalance > 0 ? { balance: maxBalance } : {})
      }
    })
  } else {
    // 如果没有组合优惠券数据，则跳转到促销页面
    router.push({
      name: ROUTES.PROMOTIONS,
      query: {
        popupCode: POPUP_CODE.COMBINED_COUPON
      }
    })
  }

  emit('close')
}

// 处理2k账户首次购买点击
const handleFirst2000 = () => {
  // 非阻塞埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.FIRST2000_CLICK
    })
  )
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      popupCode: POPUP_CODE.FIRST2000,
      balance: 2000
    }
  })
  emit('close')
}

const eventType = {
  PAY_LATER_ACCOUNT_PAY: handlePayLaterAccountPay,
  FIRST1000: handleFirst1000,
  PAY_LATER_ACCOUNT_GIVE: handlePayLaterAccountGive,
  FREE500: handleFree500,
  COMBINED_COUPON: handleCombinedCoupon,
  FIRST2000: handleFirst2000
}
const { checkIsLogin } = useAuthStore()
const handleClick = (type, params) => {
  const isLogin = checkIsLogin()
  if (!isLogin) return
  eventType[type](params)
}

// 缩小状态下的点击处理方法 - 这是给HomePopupsDialog调用的
const handleMinimizedClick = () => {}

// 监听 homeNewStore 中的 popUps 数据变化
watch(
  () => homeNewStore.homeData,
  newData => {
    if (
      newData?.popUps?.length ||
      (newData?.payLaterAccountList && newData.payLaterAccountList.length > 0)
    ) {
      emit('update:show', true)
    }
  },
  { immediate: true }
)

// 暴露方法给父组件
defineExpose({
  handleMinimizedClick
})
</script>

<style lang="scss" scoped>
.all-popups-dialog {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  transform-origin: 0% 0%;
}

.popups-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 375px;
  height: 584px;
  padding: 24px 16px;
  border-radius: 12px;

  // max-height: 80vh;
  // overflow-y: auto;
  background-color: transparent;
  font-family: $font-family-sf-pro-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display;
  }

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    content: '';
    border-radius: 12px;
  }

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    content: '';
    background-image: url('@/assets/images/ad-dialog/home-popups-dialog_background@2x_high.png');

    // background-size: contain;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border-radius: 12px;
  }
}

.popups-title {
  width: 280px;
  background: #ffbb32;
  color: #692700;
  font-size: 18px;
  font-weight: bold;
  line-height: 20px;
  text-align: center;
  margin-top: 120px;
  margin-bottom: 8px;

  // -webkit-text-stroke: 0.5px #ffbb32;
  -webkit-text-stroke: 1px transparent;
  background-clip: text;
}

.popups-subtitle {
  display: -webkit-box;
  width: 252px;
  color: #692700;
  font-size: 13px;
  font-weight: 500;
  text-align: left;
  margin-bottom: 16px;
  line-height: 16px;
  min-height: 28px;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
}

.popup-cards {
  height: 257px;
  overflow: hidden auto;
}

.popup-card-item {
  position: relative;
  z-index: 1;
  width: 252px;
  height: 79px;
  padding: 16px 8px;
  cursor: pointer;
  transition: transform 0.2s;
  background-color: transparent;
  overflow: hidden;

  &:not(:last-child) {
    margin-bottom: 10px;
  }

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    content: '';
    background-image: url('@/assets/images/ad-dialog/popup-item_background@2x.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border-radius: 8px;
  }

  &:active {
    transform: scale(0.98);
  }
}

.card-content {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
}

.card-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 12px;
}

.card-title {
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  line-height: 16px;
  margin-bottom: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 230px;
}

.card-desc {
  display: -webkit-box;
  width: 168px;
  color: #fff;
  font-size: 11px;
  font-weight: normal;
  margin-right: 8px;
  line-height: 14px;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.get-btn {
  position: absolute;
  right: 3px;
  bottom: -3px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 52px;
  padding: 0 2px;
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  min-height: 24px;
  flex-shrink: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 14px;
  background-color: transparent;
  border-radius: 12px;
  border: 0.5px solid #fff;
}

.close-btn {
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 30px;
  height: 30px;
  margin: -20px 0 0;
  background: transparent;
  border-radius: 50%;
  border: 1px solid #fff;
  cursor: pointer;

  :deep(.van-icon) {
    color: #fff;
  }

  &:active {
    opacity: 0.8;
  }
}
</style>
