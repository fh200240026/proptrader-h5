<template>
  <div class="pc-payout-conditions">
    <div class="card-header">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.TITLE') }}</h3>
    </div>

    <div class="payout-table">
      <!-- 表格内容 -->
      <el-table :data="payoutData" style="width: 100%" :stripe="true" border>
        <el-table-column
          :label="t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.TABLE_HEADERS.CONDITION')"
          min-width="200"
        >
          <template #default="scope">
            <div class="condition-cell">
              <span>{{ scope.row.condition }}</span>
              <el-tooltip :content="scope.row.tooltip" placement="top" effect="dark">
                <el-icon class="info-icon"><InfoFilled /></el-icon>
              </el-tooltip>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="result"
          :label="t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.TABLE_HEADERS.RESULTS')"
          min-width="120"
          align="center"
        ></el-table-column>
        <el-table-column
          :label="t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.TABLE_HEADERS.SUMMARY')"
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
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { InfoFilled } from '@element-plus/icons-vue'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

// 定义emit
const emit = defineEmits(['data-refreshed'])

// 判断是否是已完成的步骤
const isStepDone = computed(() => route.query.isStepDone === 'true')

// Props定义
const props = defineProps({
  payoutConditions: {
    type: Object,
    default: () => ({
      consistencyScore: 15,
      consistencyResult: '0%',
      consistencySummary: false,
      safetyCushion: 3,
      safetyCushionResult: '0%',
      safetyCushionSummary: false,
      maxLossOverMaxProfit: true
    })
  },
  hideTitle: {
    type: Boolean,
    default: false
  }
})

// 图标资源
const passIcon = new URL('@/assets/images/icon_pass@2x.png', import.meta.url).href
const notPassIcon = new URL('@/assets/images/icon_no@2x.png', import.meta.url).href

// 准备表格数据
const payoutData = computed(() => [
  {
    condition: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.CONSISTENCY_SCORE', {
      percent: props.payoutConditions?.consistencyScore
    }),
    tooltip: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.INFO_MESSAGES.CONSISTENCY_SCORE', {
      percent: props.payoutConditions?.consistencyScore
    }),
    result: props.payoutConditions?.consistencyResult || '0%',
    isPass: props.payoutConditions?.consistencySummary,
    status: props.payoutConditions?.consistencySummary
      ? t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.PASS')
      : t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.NOT_PASS')
  },
  {
    condition: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.SAFETY_CUSHION', {
      percent: props.payoutConditions?.safetyCushion
    }),
    tooltip: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.INFO_MESSAGES.SAFETY_CUSHION', {
      percent: props.payoutConditions?.safetyCushion
    }),
    result: props.payoutConditions?.safetyCushionResult || '0%',
    isPass: props.payoutConditions?.safetyCushionSummary,
    status: props.payoutConditions?.safetyCushionSummary
      ? t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.PASS')
      : t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.NOT_PASS')
  },
  {
    condition: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.MAX_LOSS_OVER_MAX_PROFIT'),
    tooltip: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.INFO_MESSAGES.MAX_LOSS_OVER_MAX_PROFIT'),
    result: props.payoutConditions?.maxLossOverMaxProfit
      ? t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.YES')
      : t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.NO'),
    isPass: !props.payoutConditions?.maxLossOverMaxProfit,
    status: !props.payoutConditions?.maxLossOverMaxProfit
      ? t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.PASS')
      : t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.NOT_PASS')
  }
])
</script>

<style lang="scss" scoped>
.pc-payout-conditions {
  width: 100%;
  padding: 20px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .title {
      margin: 0;
      color: #303133;
      font-size: 18px;
      font-weight: 600;
    }
  }

  .payout-table {
    :deep(.el-table) {
      --el-table-header-bg-color: #f5f7fa;
      --el-table-border-color: #ebeef5;
      --el-table-bg-color: #fff;
      --el-table-tr-bg-color: #fff;
      --el-table-row-hover-bg-color: #f5f7fa;
      --el-table-stripe-row-bg-color: #fafafa;

      &::before {
        display: none;
      }

      .el-table__header th {
        color: #909399;
        font-weight: 600;
        background-color: #f5f7fa;
      }

      .el-table__body td {
        color: #606266;
        border-color: #ebeef5;
      }
    }

    .condition-cell {
      display: flex;
      align-items: center;
      gap: 8px;

      .info-icon {
        color: #909399;
        font-size: 14px;
        cursor: pointer;
        transition: color 0.3s ease;

        &:hover {
          color: $primary-color;
        }
      }
    }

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
}
</style>
