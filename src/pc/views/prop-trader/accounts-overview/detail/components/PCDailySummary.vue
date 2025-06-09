<template>
  <div class="pc-daily-summary">
    <div class="card-header">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.DAILY_SUMMARY.TITLE') }}</h3>
      <el-tooltip
        :content="t('ACCOUNT_DETAIL.DAILY_SUMMARY.INFO_MESSAGE')"
        placement="left"
        effect="light"
      >
        <el-icon class="info-icon"><InfoFilled /></el-icon>
      </el-tooltip>
    </div>

    <div class="card-content">
      <div class="daily-table">
        <el-table :data="formattedSummary" style="width: 100%" :stripe="true" border height="100%">
          <template #empty>
            <el-empty :description="t('COMMON.NO_DATA')" />
          </template>
          <el-table-column
            prop="date"
            :label="t('ACCOUNT_DETAIL.DAILY_SUMMARY.TABLE_HEADERS.DATE')"
            min-width="120"
          ></el-table-column>
          <el-table-column
            prop="trades"
            :label="t('ACCOUNT_DETAIL.DAILY_SUMMARY.TABLE_HEADERS.TRADES')"
            min-width="100"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="lots"
            :label="t('ACCOUNT_DETAIL.DAILY_SUMMARY.TABLE_HEADERS.LOTS')"
            min-width="100"
            align="center"
          >
            <template #default="{ row }">
              {{ Number(row.lots).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column
            :label="t('ACCOUNT_DETAIL.DAILY_SUMMARY.TABLE_HEADERS.RESULTS')"
            min-width="120"
            align="center"
          >
            <template #default="scope">
              <span :class="{ negative: Number(scope.row.result) < 0 }">
                ${{ Number(scope.row.result).toFixed(2) }}
              </span>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { InfoFilled, FolderOpened } from '@element-plus/icons-vue'

const { t } = useI18n()

const props = defineProps({
  summary: {
    type: Array,
    default: () => [],
    required: false
  }
})

// 格式化数据的计算属性
const formattedSummary = computed(() => {
  try {
    if (!props.summary) return []
    if (!Array.isArray(props.summary)) return []

    return props.summary.map(item => {
      try {
        if (!item) {
          return {
            date: '',
            trades: 0,
            lots: 0,
            result: 0
          }
        }

        return {
          date: String(item.date || ''),
          trades: Number(item.trades || 0),
          lots: Number(item.lots || 0), // 保持为数字类型
          result: Number(item.result || 0)
        }
      } catch (err) {
        console.error('Error formatting summary item:', err)
        return {
          date: '',
          trades: 0,
          lots: 0,
          result: 0
        }
      }
    })
  } catch (err) {
    console.error('Error formatting summary:', err)
    return []
  }
})
</script>

<style lang="scss" scoped>
.pc-daily-summary {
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

    .info-icon {
      color: #c0c4cc;
      font-size: 18px;
      cursor: pointer;
      transition: color 0.3s ease;

      &:hover {
        color: $primary-color;
      }
    }
  }

  .card-content {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 20px;
    background: #fff;
    border-radius: 0;
    box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
  }

  .daily-table {
    display: flex;
    flex-direction: column;
    flex: 1;
  }
}
</style>
