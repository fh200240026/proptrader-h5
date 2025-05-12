<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="false"
    class-name="retention-dialog"
  >
    <div class="retention-content">
      <div class="popups-content">
        <div class="popups-title">
          {{ t('AD_DIALOG.RETENTION_DIALOG.TITLE') }}
        </div>
        <div class="popups-subtitle">
          {{ t('AD_DIALOG.RETENTION_DIALOG.SUBTITLE') }}
        </div>

        <div class="popup-cards">
          <template v-if="payLaterAccountList.length > 0">
            <div
              v-for="(account, index) in payLaterAccountList"
              :key="`pay-later-${index}`"
              class="popup-card-item"
              @click="handlePayLaterAccountPay(account)"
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

          <div
            v-if="hasPopUp(POPUP_NAMES.FIRST_1000)"
            class="popup-card-item"
            @click="handleFirst1000"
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

          <div
            v-if="hasPopUp(POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE)"
            class="popup-card-item"
            @click="handlePayLaterAccountGive"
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

          <div v-if="hasPopUp(POPUP_NAMES.FREE_500)" class="popup-card-item" @click="handleFree500">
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

          <div
            v-if="hasPopUp(POPUP_NAMES.COMBINED_COUPON)"
            class="popup-card-item"
            @click="handleCombinedCoupon"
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

          <div
            v-if="hasPopUp(POPUP_NAMES.FIRST_2000)"
            class="popup-card-item"
            @click="handleFirst2000"
          >
            <div class="card-content">
              <div class="card-info">
                <div class="card-title">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FIRST_2000.TITLE') }}
                </div>
                <div class="card-desc">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FIRST_2000.DESC') }}
                </div>
              </div>
              <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
            </div>
          </div>
        </div>

        <div class="leave-btn" @click="handleLeave">
          {{ t('AD_DIALOG.RETENTION_DIALOG.LEAVE') }}
        </div>
      </div>

      <div class="close-btn" @click="handleClose">
        <van-icon name="cross" />
      </div>
    </div>
  </van-dialog>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHomeNewStore } from '@/stores/home-new'
import { useHomeDataStore } from '@/stores/home-data'
import { ROUTES } from '@/constants/routes'
import { POPUP_NAMES, POPUP_CODE, POPUP_BURIAL_POINT_TYPE } from '@/constants/enums'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'

// 获取store、router和i18n
const homeNewStore = useHomeNewStore()
const homeDataStore = useHomeDataStore()
const router = useRouter()
const { t } = useI18n()
const dataLoading = ref(false)

// 定义props
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

// 定义事件
const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

// 计算属性绑定弹窗显示状态
const show = computed({
  get: () => props.modelValue,
  set: value => emit('update:modelValue', value)
})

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

// 初始化弹窗数据 - 参照home/main/index.vue的fetchAllHomeData方法
const fetchAllHomeData = async () => {
  try {
    dataLoading.value = true
    // 同时获取homeNewStore和homeDataStore的数据
    await Promise.all([homeNewStore.fetchHomeData(), homeDataStore.fetchHomeData()])
  } catch (error) {
    console.error('Failed to fetch home data:', error)
  } finally {
    dataLoading.value = false
  }
}

// 监听弹窗显示状态变化
watch(
  () => show.value,
  showValue => {
    if (showValue) {
      fetchAllHomeData()
    }
  },
  { immediate: true }
)

// 处理弹窗关闭 - 只关闭弹窗，不离开页面
const handleClose = () => {
  show.value = false
}

// 处理离开 - 触发父组件的cancel回调
const handleLeave = () => {
  // emit('cancel')
  router.push({
    name: ROUTES.HOME
  })
  show.value = false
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
  show.value = false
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
  show.value = false
}

// 处理先用后付领取弹窗点击
const handlePayLaterAccountGive = () => {
  router.push({
    name: ROUTES.PAY_LATER,
    query: {
      popupCode: POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE
    }
  })
  show.value = false
}

// 处理免费500弹窗点击
const handleFree500 = () => {
  router.push({
    name: ROUTES.FREE_ACCOUNT,
    query: {
      popupCode: POPUP_CODE.FREE_500
    }
  })
  show.value = false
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

  show.value = false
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
  show.value = false
}

// 在组件挂载时初始化数据
onMounted(() => {
  // 如果弹窗显示，则获取数据
  if (show.value) {
    fetchAllHomeData()
  }
})
</script>

<style lang="scss" scoped>
.retention-content {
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
  max-height: 80vh;
  overflow-y: auto;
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
    background-image: url('@/assets/images/ad-dialog/home-popups-dialog_background@2x.png');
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
  -webkit-text-stroke: 1px transparent;
  background-clip: text;
}

.popups-subtitle {
  display: -webkit-box;
  width: 252px;
  color: #692700;
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  margin-bottom: 8px;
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
  flex-shrink: 0;
  width: 52px;
  height: 24px;
  padding: 0 4px;
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
  line-height: 14px;
  background-color: transparent;
  border-radius: 12px;
  border: 0.5px solid #fff;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.leave-btn {
  position: absolute;
  bottom: 50px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  justify-content: center;
  align-items: center;
  width: 150px;
  height: 36px;
  color: #999;
  font-size: 14px;
  font-weight: 500;
  text-align: center;

  // background-color: rgb(255 255 255 / 20%);
  // border-radius: 18px;
  cursor: pointer;

  &:active {
    opacity: 0.8;
  }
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

<style lang="scss">
.retention-dialog {
  position: relative;
  top: 50% !important;
  z-index: 2001;
  display: flex;
  align-items: center;
  width: 100% !important;
  height: 100%;
  margin: 0;

  // max-width: calc(100% - 40px) !important;
  max-width: 100% !important;
  background-color: transparent !important;
  pointer-events: auto;
  overflow: visible !important;
  transform: translateZ(0); // 强制使用GPU加速
}
</style>
