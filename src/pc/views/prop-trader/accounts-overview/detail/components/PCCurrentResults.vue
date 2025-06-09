<template>
  <div class="pc-current-results">
    <div class="card-header">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.CURRENT_RESULTS.TITLE') }}</h3>
      <el-tooltip
        :content="t('ACCOUNT_DETAIL.CURRENT_RESULTS.INFO_MESSAGES.TITLE')"
        placement="top"
        effect="dark"
      >
        <el-icon class="info-icon"><InfoFilled /></el-icon>
      </el-tooltip>
    </div>

    <div class="results-info">
      <div v-for="(item, index) in resultItems" :key="index" class="info-row">
        <div class="info-content">
          <el-tooltip :content="getTooltipContent(item.key)" placement="left" effect="dark">
            <span class="label">{{ item.label }}</span>
          </el-tooltip>
          <span class="value">${{ item.value || 0 }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { InfoFilled } from '@element-plus/icons-vue'

const { t } = useI18n()

const props = defineProps({
  results: {
    type: Object,
    default: () => ({})
  }
})

// 结果项配置
const resultItems = computed(() => [
  {
    key: 'TODAY_PERMITTED_LOSS',
    label: t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.TODAY_PERMITTED_LOSS'),
    value: props.results?.todayResults?.todayPermittedLoss
  },
  {
    key: 'MAX_PERMITTED_LOSS',
    label: t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.MAX_PERMITTED_LOSS'),
    value: props.results?.todayResults?.maxPermittedLoss
  },
  {
    key: 'TODAY_PROFIT',
    label: t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.TODAY_PROFIT'),
    value: props.results?.todayResults?.todayProfit
  }
])

// 根据键名获取对应的提示信息
const getTooltipContent = key => {
  const tooltipMap = {
    TODAY_PERMITTED_LOSS: t('ACCOUNT_DETAIL.CURRENT_RESULTS.INFO_MESSAGES.TODAY_PERMITTED_LOSS'),
    MAX_PERMITTED_LOSS: t('ACCOUNT_DETAIL.CURRENT_RESULTS.INFO_MESSAGES.MAX_PERMITTED_LOSS'),
    TODAY_PROFIT: t('ACCOUNT_DETAIL.CURRENT_RESULTS.INFO_MESSAGES.TODAY_PROFIT')
  }
  return tooltipMap[key] || ''
}
</script>

<style lang="scss" scoped>
.pc-current-results {
  width: 100%;
  padding: 20px;
  background: $bg-dark-3;
  border-radius: 12px;
  box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .title {
      margin: 0;
      color: $text-white-0;
      font-size: 18px;
      font-weight: 600;
    }

    .info-icon {
      color: $text-gray-1;
      font-size: 18px;
      cursor: pointer;
      transition: color 0.3s ease;

      &:hover {
        color: $primary-color;
      }
    }
  }

  .results-info {
    display: flex;
    flex-direction: column;
    gap: 12px;

    .info-row {
      position: relative;
      background: rgb(255 255 255 / 5%);
      border-radius: 8px;
      overflow: hidden;

      &::before {
        position: absolute;
        top: 0;
        left: 0;
        z-index: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, rgb(36 123 132 / 30%) 0%, rgb(3 36 42 / 0%) 100%);
        content: '';
      }

      .info-content {
        position: relative;
        z-index: 1;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 14px 16px;

        .label {
          color: $text-gray-1;
          font-size: 14px;
          cursor: help;
        }

        .value {
          color: $text-white-0;
          font-size: 16px;
          font-weight: 500;
        }
      }
    }
  }
}
</style>
