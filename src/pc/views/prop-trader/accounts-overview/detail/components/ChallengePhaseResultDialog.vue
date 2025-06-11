<template>
  <el-dialog
    v-model="show"
    :title="t('BUTTONS.CHALLENGE_PHASE_RESULT')"
    width="65%"
    :before-close="handleClose"
    append-to-body
    class="challenge-phase-result-dialog"
  >
    <div class="dialog-content" v-el-loading="loading">
      <div class="detail-layout" v-if="stepAccountData">
        <div class="layout-row cols-2">
          <div class="layout-col" style="flex: 2">
            <div class="card-title">
              {{ t('ACCOUNT_DETAIL.CURRENT_RESULTS_CHART.TITLE') }}
            </div>
            <PCCurrentResultsChart :results="stepAccountData" />
          </div>
          <div class="layout-col" style="flex: 1">
            <div class="card-title">
              {{ stepAccountData?.typeStr }} {{ stepAccountData?.currentLogin }}
            </div>
            <PCTraderChallenge :account="stepAccountData" />
          </div>
        </div>

        <div class="layout-row">
          <PCConsistencyScore :score="stepAccountData?.consistencyScore" />
        </div>

        <div class="layout-row">
          <PCObjectives
            :objectives="stepAccountData?.objectives"
            :step="1"
            :challenge-type="stepAccountData?.challengeType"
            :readonly="true"
          />
        </div>

        <div class="layout-row cols-2">
          <div class="layout-col">
            <PCStatistics :statistics="stepAccountData?.statistics" />
          </div>
          <div class="layout-col">
            <PCDailySummary :summary="stepAccountData?.dailySummary" />
          </div>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { getTradeDetailApi } from '@/server/api/trade-detail'
import { ElMessage } from 'element-plus'

// 导入详情页组件
import PCCurrentResultsChart from './PCCurrentResultsChart.vue'
import PCTraderChallenge from './PCTraderChallenge.vue'
import PCConsistencyScore from './PCConsistencyScore.vue'
import PCObjectives from './PCObjectives.vue'
import PCStatistics from './PCStatistics.vue'
import PCDailySummary from './PCDailySummary.vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  account: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:visible', 'close'])

const { t } = useI18n()
const show = ref(false)
const loading = ref(false)
const stepAccountData = ref(null)

// 获取第一步的详细数据
const fetchStepData = async () => {
  if (!props.account?.step1Login) {
    console.warn('No step1Login found in account data')
    // 如果没有step1Login，使用传入的account数据作为fallback
    stepAccountData.value = {
      ...props.account,
      step: 1,
      currentLogin: props.account?.currentLogin || '',
      objectives: props.account?.step1Objectives || props.account?.objectives,
      statistics: props.account?.step1Statistics || props.account?.statistics,
      consistencyScore: props.account?.step1ConsistencyScore || props.account?.consistencyScore,
      dailySummary: props.account?.step1DailySummary || props.account?.dailySummary
    }
    return
  }

  try {
    loading.value = true
    // 直接调用API获取第一步的详细数据，不通过store
    const response = await getTradeDetailApi(props.account.step1Login)
    stepAccountData.value = {
      ...response.data,
      step: 1,
      currentLogin: props.account.step1Login
    }
  } catch (error) {
    console.error('Failed to fetch step 1 detail:', error)
    ElMessage.error(error.message || t('ERRORS.ACCOUNT.FETCH_FAILED'))
    // 如果API调用失败，使用fallback数据
    stepAccountData.value = {
      ...props.account,
      step: 1,
      currentLogin: props.account.step1Login,
      objectives: props.account.step1Objectives || props.account.objectives,
      statistics: props.account.step1Statistics || props.account.statistics,
      consistencyScore: props.account.step1ConsistencyScore || props.account.consistencyScore,
      dailySummary: props.account.step1DailySummary || props.account.dailySummary
    }
  } finally {
    loading.value = false
  }
}

// 监听visible属性变化
watch(
  () => props.visible,
  async newVal => {
    show.value = newVal
    if (newVal && props.account?.step1Login) {
      // 弹窗打开时获取第一步数据
      await fetchStepData()
    }
  }
)

// 监听show变化，同步回父组件
watch(show, newVal => {
  if (newVal !== props.visible) {
    emit('update:visible', newVal)
  }
  // 关闭弹窗时清空数据
  if (!newVal) {
    stepAccountData.value = null
  }
})

// 关闭对话框
const handleClose = () => {
  show.value = false
  emit('close')
}
</script>

<style lang="scss" scoped>
.dialog-content {
  .detail-layout {
    display: flex;
    flex-direction: column;
    gap: 24px;

    .layout-row {
      width: 100%;

      &.cols-2 {
        display: flex;
        gap: 24px;
        align-items: stretch;

        .layout-col {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-width: 0;

          .card-title {
            margin-bottom: 8px;
            color: #303133;
            font-size: 18px;
            font-weight: 600;
          }
        }
      }
    }

    @media (width <= 1024px) {
      .layout-row.cols-2 {
        flex-direction: column;
      }
    }
  }
}
</style>

<style lang="scss">
.challenge-phase-result-dialog {
  .el-dialog__header {
    border-bottom: 1px solid #e9ecef;

    .el-dialog__title {
      color: #2c3e50;
      font-size: 18px;
      font-weight: 600;
    }
  }

  .el-dialog__body {
    padding: 20px;
    max-height: 80vh;
    overflow-y: auto;
  }
}
</style>
