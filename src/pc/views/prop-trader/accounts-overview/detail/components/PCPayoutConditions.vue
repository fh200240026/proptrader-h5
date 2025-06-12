<template>
  <div class="pc-payout-conditions">
    <div class="card-header" v-if="!hideTitle">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.TITLE') }}</h3>
    </div>
    <div class="card-content">
      <div class="payout-table">
        <!-- 表格内容 -->
        <el-table :data="payoutData" style="width: 100%" border>
          <el-table-column
            :label="t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.TABLE_HEADERS.CONDITION')"
            min-width="200"
          >
            <template #default="scope">
              <div class="condition-cell">
                <span>{{ scope.row.condition }}</span>
                <el-tooltip
                  :content="scope.row.tooltip"
                  placement="right"
                  effect="light"
                  popper-class="payout-tooltip"
                >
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
    background: #fff;
    border-radius: 0;
    box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);

    // 当隐藏标题时，调整上边距
    .card-header + & {
      margin-top: 0;
    }

    &:first-child {
      margin-top: 0;
    }
  }

  .payout-table {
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

<style lang="scss">
.payout-tooltip {
  max-width: 300px;
}
</style>
