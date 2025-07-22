<template>
  <div class="objectives" v-pseudo-class:before="'gradient-bg-header'">
    <div class="objectives-header">
      <h3 class="title">
        {{ t('ACCOUNT_DETAIL.OBJECTIVES.TITLE') }}
      </h3>
      <van-button
        v-if="!isStepDone"
        type="primary"
        class="refresh-button"
        :loading="refreshing"
        :disabled="refreshing"
        @click="handleRefresh"
      >
        {{ t('ACCOUNT_DETAIL.OBJECTIVES.BUTTONS.REFRESH') }}
      </van-button>
      <!-- <img src="@/assets/images/icon_xiangqing@2x.png" class="info-icon" @click="handleInfoClick" /> -->
    </div>

    <div class="objectives-table" v-pseudo-class:before="'gradient-border-3'">
      <!-- 表头 -->
      <div class="table-header">
        <div class="col trading">{{ t('ACCOUNT_DETAIL.OBJECTIVES.TABLE_HEADERS.TRADING') }}</div>
        <div class="col results">{{ t('ACCOUNT_DETAIL.OBJECTIVES.TABLE_HEADERS.RESULTS') }}</div>
        <div class="col summary">{{ t('ACCOUNT_DETAIL.OBJECTIVES.TABLE_HEADERS.SUMMARY') }}</div>
      </div>

      <!-- 表格内容 -->
      <div class="table-content">
        <div v-if="props.step !== 3" class="table-row">
          <div class="col trading">
            {{
              t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.LABEL', {
                days: props.objectives?.tradeDays || 0
              })
            }}
          </div>
          <div class="col results">{{ objectives?.tradeDaysResult || 0 }}</div>
          <div class="col summary">
            <img :src="objectives?.tradeDaysSummary ? passIcon : notPassIcon" class="status-icon" />
            <span>{{
              objectives?.tradeDaysSummary
                ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.PASS')
                : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.NOT_PASS')
            }}</span>
          </div>
        </div>

        <div class="table-row">
          <div class="col trading">
            {{
              t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_DAILY_LOSS.LABEL', {
                amount: props.objectives?.maxDailyLossAmount || 0
              })
            }}
          </div>
          <div class="col results">${{ objectives?.maxDailyLossAmountResult || 0 }}</div>
          <div class="col summary">
            <img
              :src="objectives?.maxDailyLossAmountSummary ? passIcon : notPassIcon"
              class="status-icon"
            />
            <span>{{
              objectives?.maxDailyLossAmountSummary
                ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_DAILY_LOSS.PASS')
                : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_DAILY_LOSS.NOT_PASS')
            }}</span>
          </div>
        </div>

        <div class="table-row">
          <div class="col trading">
            {{
              t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_LOSS.LABEL', {
                amount: props.objectives?.maxLossAmount || 0
              })
            }}
          </div>
          <div class="col results">${{ objectives?.maxLossAmountResult || 0 }}</div>
          <div class="col summary">
            <img
              :src="objectives?.maxLossAmountSummary ? passIcon : notPassIcon"
              class="status-icon"
            />
            <span>{{
              objectives?.maxLossAmountSummary
                ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_LOSS.PASS')
                : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_LOSS.NOT_PASS')
            }}</span>
          </div>
        </div>

        <div v-if="props.step !== 3" class="table-row">
          <div class="col trading">
            {{
              t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.PROFIT_TARGET.LABEL', {
                amount: props.objectives?.profitTarget || 0
              })
            }}
          </div>
          <div class="col results">${{ objectives?.profitTargetResult || 0 }}</div>
          <div class="col summary">
            <img
              :src="objectives?.profitTargetSummary ? passIcon : notPassIcon"
              class="status-icon"
            />
            <span>{{
              objectives?.profitTargetSummary
                ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.PROFIT_TARGET.PASS')
                : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.PROFIT_TARGET.NOT_PASS')
            }}</span>
          </div>
        </div>

        <!-- Floating P/L 行，仅在challengeType为3时显示 -->
        <div v-if="props.challengeType === 3" class="table-row">
          <div class="col trading">
            {{
              t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.FLOATING_PNL.LABEL', {
                amount: props.objectives?.floatingPnL || 0
              })
            }}
          </div>
          <div class="col results">${{ objectives?.floatingPnLResult || 0 }}</div>
          <div class="col summary">
            <img
              :src="objectives?.floatingPnLSummary ? passIcon : notPassIcon"
              class="status-icon"
            />
            <span>{{
              objectives?.floatingPnLSummary
                ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.FLOATING_PNL.PASS')
                : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.FLOATING_PNL.NOT_PASS')
            }}</span>
          </div>
        </div>
      </div>
    </div>
    <!-- 进入下一阶段按钮 -->
    <van-button
      v-if="showNextLevelButton"
      type="primary"
      class="next-level-button"
      :loading="nextLevelLoading"
      :disabled="nextLevelLoading"
      @click="handleNextLevel"
    >
      {{ nextLevelButtonText }}
    </van-button>

    <!-- 支付弹窗 -->
    <pay-later-buy-now-dialog
      v-model="showPayLaterBuyNowDialog"
      :challenge-amount="accountBalance"
      :ftmo-challenge-order-id="ftmoChallengeOrderId"
      @confirm="handlePayLaterBuyNowConfirm"
      @cancel="handlePayLaterBuyNowCancel"
    />

    <!-- 挑战完成评价弹窗 -->
    <PCEvaluate
      v-model:visible="showEvaluateDialog"
      :ftmoChallengeOrderId="ftmoChallengeOrderId"
      :login="lv3Login"
      @close="handleEvaluateDialogClose"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { showToast } from 'vant'
import { useI18n } from 'vue-i18n'
import { _formatText } from '@/utils'
import { nextLevelApi } from '@/server/api/next-level'
import { useRouter, useRoute } from 'vue-router'
import PayLaterBuyNowDialog from '@/components/common/PayLaterBuyNowDialog.vue'
import PCEvaluate from '@/components_px/Evaluate.vue'
import { useTradeDetailStore } from '@/stores/trade-detail'
import { getPayLaterDetailApi } from '@/server/api/pay-later'
import { refreshFtmoAccountApi } from '@/server/api/refresh-ftmo'

const { t } = useI18n()

const router = useRouter()
const route = useRoute()
const tradeDetailStore = useTradeDetailStore()
const nextLevelLoading = ref(false)
const showPayLaterBuyNowDialog = ref(false)
const refreshing = ref(false)
const showEvaluateDialog = ref(false)
const evaluateCloseFunc = ref(null)
const lv3Login = ref()

// Define emits
const emit = defineEmits(['data-refreshed'])

// 从store获取交易详情数据
const tradeDetail = computed(() => tradeDetailStore.tradeDetailData)
const isStepDone = computed(() => route.query.isStepDone === 'true')
// 获取挑战订单ID和账户规模
const ftmoChallengeOrderId = computed(() => {
  const id = tradeDetail.value?.ftmoChallengeOrderId
  return id !== undefined ? id : null // 返回null而不是默认值0
})

const props = defineProps({
  objectives: {
    type: Object,
    default: () => ({
      tradeDays: 0,
      tradeDaysResult: 0,
      tradeDaysSummary: false,
      maxDailyLossAmount: 0,
      maxDailyLossAmountResult: 0,
      maxDailyLossAmountSummary: false,
      maxLossAmount: 0,
      maxLossAmountResult: 0,
      maxLossAmountSummary: false,
      profitTarget: 0,
      profitTargetResult: 0,
      profitTargetSummary: false
    })
  },
  step: {
    type: Number,
    default: 0
  },
  challengeType: {
    type: Number,
    default: 0
  },
  accountBalance: {
    type: Number,
    default: 0
  }
})

// 图标资源
const passIcon = new URL('@/assets/images/icon_pass@2x.png', import.meta.url).href
const notPassIcon = new URL('@/assets/images/icon_no@2x.png', import.meta.url).href

const handleInfoClick = () => {
  showToast({
    message: t('ACCOUNT_DETAIL.OBJECTIVES.INFO_MESSAGE'),
    position: 'middle'
  })
}

// onMounted(async () => {
//   showPayLaterBuyNowDialog.value = true
// })

// 是否显示进入下一阶段按钮
const showNextLevelButton = computed(() => {
  // 如果是第三阶段，不显示按钮
  if (props.step === 3) return false

  // 如果目标为空，不显示按钮
  if (!props.objectives) return false

  // 检查是否为当前进行阶段的详情页，只有当前阶段才显示按钮
  if (isStepDone.value) return false

  // 检查所有必要的条件是否都满足
  let requiredConditions = [
    props.objectives.maxDailyLossAmountSummary,
    props.objectives.maxLossAmountSummary
  ]

  // 对于非第三阶段，还需要检查交易天数和盈利目标
  if (props.step !== 3) {
    requiredConditions.push(props.objectives.tradeDaysSummary)
    requiredConditions.push(props.objectives.profitTargetSummary)
  }

  // 所有条件都满足才显示按钮
  return requiredConditions.every(condition => condition)
})

// 按钮文本
const nextLevelButtonText = computed(() => {
  if (props.step === 1) {
    if (props.challengeType === 1) {
      return t('ACCOUNT_DETAIL.OBJECTIVES.BUTTONS.START_PROP_TRADER_ACCOUNT')
    } else {
      return t('ACCOUNT_DETAIL.OBJECTIVES.BUTTONS.START_PHASE_EVALUATION')
    }
  } else if (props.step === 2) {
    return t('ACCOUNT_DETAIL.OBJECTIVES.BUTTONS.START_PROP_TRADER_ACCOUNT')
  }
  return ''
})

// 处理进入下一阶段
const handleNextLevel = async () => {
  try {
    nextLevelLoading.value = true
    const login = route.params.id
    if (!login) {
      throw new Error(t('ERRORS.NEXT_LEVEL.LOGIN_REQUIRED'))
    }

    const response = await nextLevelApi({
      login
    })

    // 使用新的login刷新页面
    if (response?.data) {
      // 如果是完成所有阶段了，则评价弹窗
      showEvaluateDialog.value = true
      lv3Login.value = response.data
      evaluateCloseFunc.value = () => {
        router.replace({
          name: route.name,
          params: { id: response.data }
        })
      }
    } else {
      showToast(t('ERRORS.NEXT_LEVEL.NO_LOGIN_ID'))
    }
  } catch (error) {
    console.error('Failed to enter next level:', error)

    // 检查错误码是否为2000，如果是则显示支付弹窗
    if (error.code === '2000') {
      try {
        // 直接从API获取数据
        // const payLaterResponse = await getPayLaterDetailApi()
        // if (payLaterResponse?.data) {
        //   // 更新账户余额数据
        //   accountBalance.value = payLaterResponse.data.accountBalance || 2000
        // }
        // 显示支付弹窗
        showPayLaterBuyNowDialog.value = true
      } catch (payLaterError) {
        console.error('Failed to fetch pay later data:', payLaterError)
        showToast(t('ERRORS.NEXT_LEVEL.FAILED'))
      }
    } else {
      showToast(error.message || t('ERRORS.NEXT_LEVEL.FAILED'))
    }
  } finally {
    nextLevelLoading.value = false
  }
}

// 处理支付弹窗确认
const handlePayLaterBuyNowConfirm = () => {
  showPayLaterBuyNowDialog.value = false
}

// 处理支付弹窗取消
const handlePayLaterBuyNowCancel = () => {
  showPayLaterBuyNowDialog.value = false
}

const handleRefresh = async () => {
  const login = route.params.id
  if (!login) {
    showToast(t('ERRORS.ACCOUNT.REFRESH_MESSAGES.LOGIN_REQUIRED'))
    return
  }

  refreshing.value = true
  try {
    await refreshFtmoAccountApi({ login })
    showToast(t('ACCOUNT_DETAIL.OBJECTIVES.REFRESH_MESSAGES.REFRESH_SUCCESS'))
    emit('data-refreshed')
  } catch (error) {
    showToast(response.msg || t('ACCOUNT_DETAIL.OBJECTIVES.REFRESH_MESSAGES.REFRESH_FAILED'))
  } finally {
    refreshing.value = false
  }
}
// 评价弹窗关闭，执行callback
const handleEvaluateDialogClose = () => {
  if (evaluateCloseFunc.value) {
    evaluateCloseFunc.value()
  }
}
</script>

<style lang="scss" scoped>
.objectives {
  width: 335px;
  padding: 20px 10px;
  background: rgb(255 255 255 / 6%);
  border-radius: 12px;

  .objectives-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 0 20px 6px;

    .title {
      margin: 0;
      color: $text-white-0;
      font-family: $font-family-bold;
      font-size: $font-size-large;
    }

    .refresh-button {
      min-width: 80px;
      height: 32px;
      font-size: 14px;
    }

    .info-icon {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }
  }

  .objectives-table {
    position: relative;
    border-radius: 6px;
    overflow: hidden;
    margin-bottom: 20px;

    // &::before {
    //   content: '';
    //   position: absolute;
    //   inset: 0;
    //   padding: 1px;
    //   background: linear-gradient(153deg, rgb(246 230 229 / 100%), rgb(242 100 67 / 100%));
    //   mask:
    //     linear-gradient(#fff 0 0) content-box,
    //     linear-gradient(#fff 0 0);
    //   mask-composite: xor;
    //   mask-composite: exclude;
    //   pointer-events: none;
    //   border-radius: 13px;
    // }

    .table-header {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 46px;
      background: $bg-dark-2;

      // border-radius: 13px;

      .col {
        display: flex;
        justify-content: center;
        align-items: center;
        color: $text-white-0;
        font-family: $font-family-bold;
        font-size: 14px;
        line-height: 16px;
        text-align: center;

        &.trading {
          flex: 1.2;
        }

        &.results {
          flex: 1;
        }

        &.summary {
          flex: 1;
        }
      }
    }

    .table-content {
      .table-row {
        display: flex;
        align-items: center;
        padding: 8px 0;
        border-top: 1px solid $text-gray-5;

        .col {
          height: 38px;
          padding: 10px;

          // color: $text-white-0;
          color: #fff;
          font-size: 13px;
          line-height: 16px;
          text-align: center;

          &.trading {
            display: flex;
            justify-content: center;
            align-items: center;
            flex: 1.2;
            text-align: center;
          }

          &.results {
            display: flex;
            justify-content: center;
            align-items: center;
            flex: 1;
            text-align: center;
          }

          &.summary {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            flex: 1;
            text-align: center;
            gap: 4px;

            .status-icon {
              width: 12px;
              height: 12px;
            }
          }
        }
      }
    }
  }

  .next-level-button {
    width: 100%;
    height: 44px;
    border-radius: 22px;
    font-family: $font-family-bold;
  }
}
</style>
