<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="true"
    class-name="home-popups-dialog"
    @closed="handleDialogClosed"
  >
    <div class="popups-content">
      <div class="popups-title">
        {{ t('AD_DIALOG.PROMOTIONS_TITLE', 'Exciting Promotions Ongoing') }}
      </div>
      <div class="popups-subtitle">
        {{
          t(
            'AD_DIALOG.PROMOTIONS_SUBTITLE',
            "We've been waiting for you! Check out all the exclusive promotions currently happening below - don't miss out, join now!"
          )
        }}
      </div>

      <div class="popup-cards">
        <!-- 先用后付的待付款弹窗 -->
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
                  {{ t('AD_DIALOG.PAY_LATER_ACCOUNT_PAY.TITLE', 'Pass First, Pay Later!') }}
                </div>
                <div class="card-desc">
                  {{
                    t(
                      'AD_DIALOG.PAY_LATER_ACCOUNT_PAY.DESC_SIMPLE',
                      `Get A Free $${account.accountSize} Challenge Account - Pay Only If You Succeed!`
                    )
                  }}
                </div>
              </div>
              <div class="get-btn">{{ t('AD_DIALOG.GET_IT', 'Get It!') }}</div>
            </div>
          </div>
        </template>

        <!-- 1k账户首次$6.99弹窗 -->
        <div
          v-if="hasPopUp(POPUP_NAMES.FIRST_1000)"
          class="popup-card-item"
          @click="handleFirst1000"
        >
          <div class="card-content">
            <div class="card-info">
              <div class="card-title">
                {{ t('AD_DIALOG.FIRST_1000.TITLE', 'Start Trading with Just $6.99') }}
              </div>
              <div class="card-desc">
                {{
                  t(
                    'AD_DIALOG.FIRST_1000.DESC',
                    'Limited-time offer! Get your funded challenge account today!'
                  )
                }}
              </div>
            </div>
            <div class="get-btn">{{ t('AD_DIALOG.GET_IT', 'Get It!') }}</div>
          </div>
        </div>

        <!-- 先用后付领取弹窗 -->
        <div
          v-if="hasPopUp(POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE)"
          class="popup-card-item"
          @click="handlePayLaterAccountGive"
        >
          <div class="card-content">
            <div class="card-info">
              <div class="card-title">
                {{ t('AD_DIALOG.PAY_LATER_ACCOUNT_GIVE.TITLE', 'Pass First, Pay Later!') }}
              </div>
              <div class="card-desc">
                {{
                  t(
                    'AD_DIALOG.PAY_LATER_ACCOUNT_GIVE.DESC_SIMPLE',
                    'Get A Free $2000 Challenge Account - Pay Only If You Succeed!'
                  )
                }}
              </div>
            </div>
            <div class="get-btn">{{ t('AD_DIALOG.GET_IT', 'Get It!') }}</div>
          </div>
        </div>

        <!-- 免费500弹窗 -->
        <div v-if="hasPopUp(POPUP_NAMES.FREE_1000)" class="popup-card-item" @click="handleFree500">
          <div class="card-content">
            <div class="card-info">
              <div class="card-title">
                {{ t('AD_DIALOG.FREE_FUNDED_ACCOUNT.TITLE', 'Free Funded Account Here!') }}
              </div>
              <div class="card-desc">
                {{
                  t(
                    'AD_DIALOG.FREE_FUNDED_ACCOUNT.DESC',
                    '3 Times Per Day, First Come First Served'
                  )
                }}
              </div>
            </div>
            <div class="get-btn">{{ t('AD_DIALOG.GET_IT', 'Get It!') }}</div>
          </div>
        </div>

        <!-- 注册组合券 -->
        <div
          v-if="hasPopUp(POPUP_NAMES.COMBINED_COUPON)"
          class="popup-card-item"
          @click="handleCombinedCoupon"
        >
          <div class="card-content">
            <div class="card-info">
              <div class="card-title">
                {{ t('AD_DIALOG.COMBINED_COUPON.TITLE', 'Up to 50% Off') }}
              </div>
              <div class="card-desc">
                {{
                  t(
                    'AD_DIALOG.COMBINED_COUPON.DESC',
                    'New users get 3 exclusive vouchers: 50%, 40%, and 30% off!'
                  )
                }}
              </div>
            </div>
            <div class="get-btn">{{ t('AD_DIALOG.GET_IT', 'Get It!') }}</div>
          </div>
        </div>

        <!-- 2k账户首次购买 -->
        <div
          v-if="hasPopUp(POPUP_NAMES.FIRST_2000)"
          class="popup-card-item"
          @click="handleFirst2000"
        >
          <div class="card-content">
            <div class="card-info">
              <div class="card-title">
                {{ t('AD_DIALOG.FIRST_2000.TITLE', '$ 19.8 = $ 2,000') }}
              </div>
              <div class="card-desc">
                {{
                  t(
                    'AD_DIALOG.FIRST_2000.DESC',
                    'The 2,000 funded account is now available for just $19.8'
                  )
                }}
              </div>
            </div>
            <div class="get-btn">{{ t('AD_DIALOG.GET_IT', 'Get It!') }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="dialog-close-btn" @click="handleClose">
      <van-icon name="cross" size="16" />
    </div>
  </van-dialog>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHomeNewStore } from '@/stores/home-new'
import { POPUP_NAMES, POPUP_CODE } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'

// 获取store、router和i18n
const homeNewStore = useHomeNewStore()
const router = useRouter()
const { t } = useI18n()

// 弹窗显示状态
const show = ref(false)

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
  show.value = false
}

// 处理弹窗完全关闭后的行为
const handleDialogClosed = () => {
  // 弹窗完全关闭后的逻辑
}

// 处理先用后付的待付款弹窗点击
const handlePayLaterAccountPay = account => {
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
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      type: POPUP_NAMES.FIRST_1000,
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
      type: POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE
    }
  })
  show.value = false
}

// 处理免费500弹窗点击
const handleFree500 = () => {
  router.push({
    name: ROUTES.FREE_ACCOUNT,
    query: {
      type: POPUP_NAMES.FREE_1000
    }
  })
  show.value = false
}

// 处理注册组合券点击
const handleCombinedCoupon = () => {
  router.push({
    name: ROUTES.PROMOTIONS,
    query: {
      type: POPUP_NAMES.COMBINED_COUPON
    }
  })
  show.value = false
}

// 处理2k账户首次购买点击
const handleFirst2000 = () => {
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      type: POPUP_NAMES.FIRST_2000
    }
  })
  show.value = false
}

// 打开弹窗的方法
const openDialog = () => {
  show.value = true
}

// 监听 homeNewStore 中的 popUps 数据变化
watch(
  () => homeNewStore.homeData,
  newData => {
    if (
      newData?.popUps?.length ||
      (newData?.payLaterAccountList && newData.payLaterAccountList.length > 0)
    ) {
      show.value = true
    }
  },
  { immediate: true }
)

// 暴露方法给父组件
defineExpose({
  openDialog
})
</script>

<style lang="scss" scoped>
.popups-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 375px;
  height: 573px;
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
  margin-top: 110px;
  width: 297px;
  color: #692700;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 8px;
}

.popups-subtitle {
  width: 252px;
  color: rgb(0 0 0 / 80%);
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  margin-bottom: 16px;
  line-height: 16px;
}

.popup-cards {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  height: 257px;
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

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    content: '';
    background-color: #ffaf59;
    border-radius: 8px;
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
}

.card-desc {
  color: #fff;
  margin-right: 8px;
  font-size: 11px;
  font-weight: normal;
  line-height: 14px;
}

.get-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  width: 50px;
  height: 24px;
  color: #fff;
  font-size: 12px;
  font-weight: bold;
  text-align: center;
  background-color: #2d62ee;
  border-radius: 12px;
}

.dialog-close-btn {
  position: absolute;
  bottom: -18px;
  left: 50%;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 30px;
  height: 30px;
  background: transparent;
  transform: translateX(-50%);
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
.home-popups-dialog {
  background-color: transparent !important;
  overflow: visible !important;
  max-width: 375px !important;
  width: 375px !important;

  .van-dialog__content {
    padding: 0;
    overflow: visible;
  }

  .van-overlay {
    background-color: rgb(0 0 0 / 70%);
  }
}
</style>
