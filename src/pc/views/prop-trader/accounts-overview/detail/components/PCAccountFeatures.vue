<template>
  <div class="pc-account-features">
    <div class="card-header">
      <h3 class="title">
        {{ t('ACCOUNT_DETAIL.FEATURES.TITLE') }}
      </h3>
    </div>

    <div class="features-table">
      <el-table :data="featuresData" style="width: 100%" :stripe="true" border>
        <el-table-column
          prop="feature"
          :label="t('ACCOUNT_DETAIL.FEATURES.TABLE_HEADERS.FEATURE')"
          min-width="200"
        ></el-table-column>
        <el-table-column
          :label="t('ACCOUNT_DETAIL.FEATURES.TABLE_HEADERS.ALLOWED')"
          width="120"
          align="center"
        >
          <template #default="scope">
            <img :src="scope.row.allowed ? passIcon : notPassIcon" class="status-icon" />
          </template>
        </el-table-column>
        <el-table-column
          :label="t('ACCOUNT_DETAIL.FEATURES.TABLE_HEADERS.RESULT')"
          min-width="120"
          align="center"
        >
          <template #default="scope">
            <div class="status-cell">
              <img :src="scope.row.result ? passIcon : notPassIcon" class="status-icon" />
              <span>{{ scope.row.resultText }}</span>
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

const { t } = useI18n()

// Props定义
const props = defineProps({
  accountFeatures: {
    type: Object,
    default: () => ({
      allowNewsTimeTrade: false,
      newsTimeTradeSummary: false,
      allowOverNightTrade: true,
      overNightTradeSummary: false,
      allowWeekendTrade: false,
      weekendTradeSummary: false
    })
  }
})

// 图标资源
const passIcon = new URL('@/assets/images/icon_pass@2x.png', import.meta.url).href
const notPassIcon = new URL('@/assets/images/icon_no@2x.png', import.meta.url).href

// 准备表格数据
const featuresData = computed(() => [
  {
    feature: t('ACCOUNT_DETAIL.FEATURES.NEWS_TRADING'),
    allowed: props.accountFeatures?.allowNewsTimeTrade,
    result: !props.accountFeatures?.newsTimeTradeSummary,
    resultText: !props.accountFeatures?.newsTimeTradeSummary
      ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.PASS')
      : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.NOT_PASS')
  },
  {
    feature: t('ACCOUNT_DETAIL.FEATURES.WEEKEND_HOLDING'),
    allowed: props.accountFeatures?.allowWeekendTrade,
    result: !props.accountFeatures?.weekendTradeSummary,
    resultText: !props.accountFeatures?.weekendTradeSummary
      ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.PASS')
      : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.NOT_PASS')
  },
  {
    feature: t('ACCOUNT_DETAIL.FEATURES.OVERNIGHT_HOLDING'),
    allowed: props.accountFeatures?.allowOverNightTrade,
    result: !props.accountFeatures?.overNightTradeSummary,
    resultText: !props.accountFeatures?.overNightTradeSummary
      ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.PASS')
      : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.NOT_PASS')
  }
])
</script>

<style lang="scss" scoped>
.pc-account-features {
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

  .features-table {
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

    .status-icon {
      width: 16px;
      height: 16px;
    }

    .status-cell {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
    }
  }
}
</style>
