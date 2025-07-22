<template>
  <div class="pc-objectives">
    <div class="card-header">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.OBJECTIVES.TITLE') }}</h3>
    </div>
    <div class="card-content">
      <div class="objectives-table">
        <!-- 表格内容 -->
        <el-table :data="objectivesData" style="width: 100%">
          <el-table-column
            prop="objective"
            :label="t('ACCOUNT_DETAIL.OBJECTIVES.TABLE_HEADERS.TRADING')"
            min-width="200"
          ></el-table-column>
          <el-table-column
            prop="result"
            :label="t('ACCOUNT_DETAIL.OBJECTIVES.TABLE_HEADERS.RESULTS')"
            min-width="120"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="summary"
            :label="t('ACCOUNT_DETAIL.OBJECTIVES.TABLE_HEADERS.SUMMARY')"
            min-width="120"
            align="center"
          >
            <template #default="scope">
              <div class="status-cell">
                <img :src="scope.row.isPass ? passIcon : notPassIcon" class="status-icon" />
                <span>{{ scope.row.status }}</span>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 进入下一阶段按钮 -->
      <div class="action-row" v-if="showNextLevelButton && !readonly">
        <el-button type="primary" size="large" :loading="nextLevelLoading" @click="handleNextLevel">
          {{ nextLevelButtonText }}
        </el-button>
      </div>
    </div>

    <!-- 支付弹窗 -->
    <PCPayLaterBuyNowDialog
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
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { useRouter, useRoute } from 'vue-router'
import PCPayLaterBuyNowDialog from './PCPayLaterBuyNowDialog.vue'
import PCEvaluate from '@/components_px/Evaluate.vue'
import { useTradeDetailStore } from '@/stores/trade-detail'
import { getPayLaterDetailApi } from '@/server/api/pay-later'
import { nextLevelApi } from '@/server/api/next-level'
import { refreshFtmoAccountApi } from '@/server/api/refresh-ftmo'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const tradeDetailStore = useTradeDetailStore()
const nextLevelLoading = ref(false)
const showPayLaterBuyNowDialog = ref(false)
const showEvaluateDialog = ref(false)
const evaluateCloseFunc = ref(null)
const lv3Login = ref()

// 定义emits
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
  },
  readonly: {
    type: Boolean,
    default: false
  }
})

// 图标资源
const passIcon = new URL('@/assets/images/icon_pass@2x.png', import.meta.url).href
const notPassIcon = new URL('@/assets/images/icon_no@2x.png', import.meta.url).href

// 准备表格数据
const objectivesData = computed(() => {
  const data = []

  // 如果不是第三阶段，添加交易天数
  if (props.step !== 3) {
    data.push({
      objective: t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.LABEL', {
        days: props.objectives?.tradeDays || 0
      }),
      result: props.objectives?.tradeDaysResult || 0,
      isPass: props.objectives?.tradeDaysSummary,
      status: props.objectives?.tradeDaysSummary
        ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.PASS')
        : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.NOT_PASS')
    })
  }

  // 最大每日亏损
  data.push({
    objective: t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_DAILY_LOSS.LABEL', {
      amount: props.objectives?.maxDailyLossAmount || 0
    }),
    result: `$${props.objectives?.maxDailyLossAmountResult || 0}`,
    isPass: props.objectives?.maxDailyLossAmountSummary,
    status: props.objectives?.maxDailyLossAmountSummary
      ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_DAILY_LOSS.PASS')
      : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_DAILY_LOSS.NOT_PASS')
  })

  // 最大总亏损
  data.push({
    objective: t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_LOSS.LABEL', {
      amount: props.objectives?.maxLossAmount || 0
    }),
    result: `$${props.objectives?.maxLossAmountResult || 0}`,
    isPass: props.objectives?.maxLossAmountSummary,
    status: props.objectives?.maxLossAmountSummary
      ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_LOSS.PASS')
      : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.MAX_LOSS.NOT_PASS')
  })

  // 如果不是第三阶段，添加盈利目标
  if (props.step !== 3) {
    data.push({
      objective: t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.PROFIT_TARGET.LABEL', {
        amount: props.objectives?.profitTarget || 0
      }),
      result: `$${props.objectives?.profitTargetResult || 0}`,
      isPass: props.objectives?.profitTargetSummary,
      status: props.objectives?.profitTargetSummary
        ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.PROFIT_TARGET.PASS')
        : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.PROFIT_TARGET.NOT_PASS')
    })
  }

  // 如果是即时挑战，添加浮动盈亏
  if (props.challengeType === 3) {
    data.push({
      objective: t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.FLOATING_PNL.LABEL', {
        amount: props.objectives?.floatingPnL || 0
      }),
      result: `$${props.objectives?.floatingPnLResult || 0}`,
      isPass: props.objectives?.floatingPnLSummary,
      status: props.objectives?.floatingPnLSummary
        ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.FLOATING_PNL.PASS')
        : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.FLOATING_PNL.NOT_PASS')
    })
  }

  return data
})

// 是否显示进入下一阶段按钮
const showNextLevelButton = computed(() => {
  // 如果是第三阶段，不显示按钮
  if (props.step === 3) return false

  // 如果目标为空，不显示按钮
  if (!props.objectives) return false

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
      ElMessage.warning(t('ERRORS.NEXT_LEVEL.NO_LOGIN_ID'))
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
        ElMessage.error(t('ERRORS.NEXT_LEVEL.FAILED'))
      }
    } else {
      ElMessage.error(error.message || t('ERRORS.NEXT_LEVEL.FAILED'))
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

// 处理刷新
const handleRefresh = async () => {
  const login = route.params.id
  if (!login) {
    ElMessage.warning(t('ERRORS.ACCOUNT.REFRESH_MESSAGES.LOGIN_REQUIRED'))
    return
  }

  try {
    await refreshFtmoAccountApi({ login })
    ElMessage.success(t('ACCOUNT_DETAIL.OBJECTIVES.REFRESH_MESSAGES.REFRESH_SUCCESS'))
    emit('data-refreshed')
  } catch (error) {
    ElMessage.error(error.message || t('ACCOUNT_DETAIL.OBJECTIVES.REFRESH_MESSAGES.REFRESH_FAILED'))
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
.pc-objectives {
  width: 100%;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;

    .title {
      margin: 0;
      color: #fff;
      font-size: 18px;
      font-weight: 600;
    }
  }

  .card-content {
    border-radius: 0;
    background: $bg-dark-12;
    box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
  }

  .objectives-table {
    .status-cell {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;

      .status-icon {
        width: 16px;
        height: 16px;
      }
    }
  }

  .action-row {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 66px;

    .el-button {
      min-width: 200px;
    }
  }
}
</style>
