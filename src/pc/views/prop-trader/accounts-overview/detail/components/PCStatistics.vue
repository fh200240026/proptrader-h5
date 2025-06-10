<template>
  <div class="pc-statistics">
    <div class="card-header">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.STATISTICS.TITLE') }}</h3>
    </div>
    <div class="card-content">
      <el-table class="statistics-table" :data="statisticRows" :show-header="false" height="100%">
        <el-table-column>
          <template #default="{ row }">
            <div class="stat-item">
              <div class="label-container">
                <span class="label">{{ row.left.label }}</span>
                <el-tooltip
                  v-if="row.left.tooltip"
                  :content="row.left.tooltip"
                  placement="right"
                  effect="light"
                  popper-class="statistics-tooltip"
                >
                  <el-icon class="info-icon"><InfoFilled /></el-icon>
                </el-tooltip>
              </div>
              <span class="value" :class="row.left.class || ''">{{ row.left.value }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column>
          <template #default="{ row }">
            <div v-if="row.right" class="stat-item">
              <div class="label-container">
                <span class="label">{{ row.right.label }}</span>
                <el-tooltip
                  v-if="row.right.tooltip"
                  :content="row.right.tooltip"
                  placement="right"
                  effect="light"
                  popper-class="statistics-tooltip"
                >
                  <el-icon class="info-icon"><InfoFilled /></el-icon>
                </el-tooltip>
              </div>
              <span class="value" :class="row.right.class || ''">{{ row.right.value }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { InfoFilled } from '@element-plus/icons-vue'

const { t } = useI18n()

const props = defineProps({
  statistics: {
    type: Object,
    default: () => ({})
  }
})

// 工具提示内容
const tooltipContent = computed(() => ({
  AVG_RRR: t('ACCOUNT_DETAIL.STATISTICS.INFO_MESSAGES.AVG_RRR'),
  EXPECTANCY: t('ACCOUNT_DETAIL.STATISTICS.INFO_MESSAGES.EXPECTANCY'),
  PROFIT_FACTOR: t('ACCOUNT_DETAIL.STATISTICS.INFO_MESSAGES.PROFIT_FACTOR'),
  SHARPE_RATIO: t('ACCOUNT_DETAIL.STATISTICS.INFO_MESSAGES.SHARPE_RATIO')
}))

// 将所有统计项定义为对象，方便引用
const statisticItems = computed(() => {
  const stats = props.statistics
  return {
    equity: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.EQUITY'),
      value: stats?.equity ? `$${stats.equity}` : '$0'
    },
    balance: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.BALANCE'),
      value: `$${stats?.balance || 0}`
    },
    trades: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.TRADES'),
      value: stats?.trades || '0'
    },
    lots: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.LOTS'),
      value: stats?.lots || '0'
    },
    winRate: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.WIN_RATE'),
      value: `${stats?.winRate || '0.00'}%`
    },
    sharpeRatio: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.SHARPE_RATIO'),
      value: stats?.sharpeRatio || '0.00',
      tooltip: tooltipContent.value.SHARPE_RATIO
    },
    averageProfit: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.AVG_PROFIT'),
      value: stats?.averageProfit ? `$${stats.averageProfit}` : '$0',
      class: 'positive'
    },
    averageLoss: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.AVG_LOSS'),
      value: stats?.averageLoss ? `$${stats.averageLoss}` : '$0',
      class: 'negative'
    },
    averageRRR: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.AVG_RRR'),
      value: `${stats?.averageRRR || '0.00'}%`,
      tooltip: tooltipContent.value.AVG_RRR
    },
    expectancy: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.EXPECTANCY'),
      value: stats?.expectancy ? `$${stats.expectancy}` : '$0',
      tooltip: tooltipContent.value.EXPECTANCY
    },
    profitFactor: {
      label: t('ACCOUNT_DETAIL.STATISTICS.LABELS.PROFIT_FACTOR'),
      value: `${stats?.profitFactor || '0.00'}%`,
      tooltip: tooltipContent.value.PROFIT_FACTOR
    }
  }
})

// 将统计项配对成行
const statisticRows = computed(() => [
  { left: statisticItems.value.equity, right: statisticItems.value.averageProfit },
  { left: statisticItems.value.balance, right: statisticItems.value.averageLoss },
  { left: statisticItems.value.trades, right: statisticItems.value.averageRRR },
  { left: statisticItems.value.lots, right: statisticItems.value.expectancy },
  { left: statisticItems.value.winRate, right: statisticItems.value.profitFactor },
  { left: statisticItems.value.sharpeRatio, right: null } // Sharpe Ratio单独占一行
])
</script>

<style lang="scss" scoped>
.pc-statistics {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;

    .title {
      margin: 0;
      color: #303133;
      font-size: 18px;
      font-weight: 600;
    }
  }

  .card-content {
    display: flex;
    flex-direction: column;
    flex: 1;
    background: #fff;
    border-radius: 0;
    box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
  }

  .statistics-table {
    border-radius: 0;
    overflow: hidden;

    :deep(.el-table__cell) {
      padding: 0;
    }

    // 设置第二列（值列）的背景色
    :deep(.el-table__body tr td:nth-child(2)),
    :deep(.el-table__header tr th:nth-child(2)) {
      background-color: #f9f9f9;
    }
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    padding: 12px 16px;
  }

  .label-container {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 6px;

    .label {
      color: #909399;
      font-size: 14px;
      font-weight: 600;
    }

    .info-icon {
      color: #c0c4cc;
      font-size: 14px;
      cursor: pointer;
      transition: color 0.3s ease;

      &:hover {
        color: $primary-color;
      }
    }
  }

  .value {
    color: #606266;
    font-size: 16px;
    font-weight: 500;

    &.positive {
      color: #67c23a;
    }

    &.negative {
      color: #f56c6c;
    }
  }
}
</style>

<style lang="scss">
.statistics-tooltip {
  max-width: 300px;
}
</style>
