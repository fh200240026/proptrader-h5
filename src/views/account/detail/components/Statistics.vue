<template>
  <div class="statistics" v-pseudo-class:before="'gradient-bg-header'">
    <div class="statistics-header">
      <h3 class="title">
        {{ TEXTS.ACCOUNT_DETAIL.STATISTICS.TITLE }}
      </h3>
      <!-- <img src="@/assets/images/icon_xiangqing@2x.png" class="info-icon" @click="handleInfoClick" /> -->
    </div>

    <div class="statistics-info">
      <div class="info-row">
        <div class="info-item-left">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.EQUITY }}</span>
          </div>
          <span class="value">{{ statistics?.equity ? `$${statistics.equity}` : '' }}</span>
        </div>
        <div class="info-item-right">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.AVG_PROFIT }}</span>
          </div>
          <span class="value positive">{{
            statistics?.averageProfit ? `$${statistics.averageProfit}` : ''
          }}</span>
        </div>
      </div>

      <div class="info-row">
        <div class="info-item-left">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.BALANCE }}</span>
          </div>
          <span class="value">${{ statistics?.balance || 0 }}</span>
        </div>
        <div class="info-item-right">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.AVG_LOSS }}</span>
          </div>
          <span class="value negative">${{ statistics?.averageLoss || 0 }}</span>
        </div>
      </div>

      <div class="info-row">
        <div class="info-item-left">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.TRADES }}</span>
          </div>
          <span class="value">{{ statistics?.trades || '' }}</span>
        </div>
        <div class="info-item-right">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.AVG_RRR }}</span>
            <img
              src="@/assets/images/icon_xiangqing@2x.png"
              class="info-icon"
              @click="handleRRRInfoClick"
            />
          </div>
          <span class="value">{{ statistics?.averageRRR ? `${statistics.averageRRR}%` : '' }}</span>
        </div>
      </div>

      <div class="info-row">
        <div class="info-item-left">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.LOTS }}</span>
          </div>
          <span class="value">{{ statistics?.lots || 0 }}</span>
        </div>
        <div class="info-item-right">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.EXPECTANCY }}</span>
            <img
              src="@/assets/images/icon_xiangqing@2x.png"
              class="info-icon"
              @click="handleExpectancyInfoClick"
            />
          </div>
          <span class="value">${{ statistics?.expectancy || 0 }}</span>
        </div>
      </div>

      <div class="info-row">
        <div class="info-item-left">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.WIN_RATE }}</span>
          </div>
          <span class="value">{{ statistics?.winRate || 0 }}%</span>
        </div>
        <div class="info-item-right">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.PROFIT_FACTOR }}</span>
            <img
              src="@/assets/images/icon_xiangqing@2x.png"
              class="info-icon"
              @click="handleProfitFactorInfoClick"
            />
          </div>
          <span class="value">{{ statistics?.profitFactor || 0 }}%</span>
        </div>
      </div>

      <div class="info-row">
        <div class="info-item-left">
          <div class="label-container">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.SHARPE_RATIO }}</span>
            <img
              src="@/assets/images/icon_xiangqing@2x.png"
              class="info-icon"
              @click="handleSharpeRatioInfoClick"
            />
          </div>
          <span class="value">{{ statistics?.sharpeRatio || '' }}</span>
        </div>
      </div>
    </div>
  </div>

  <info-dialog
    v-model="dialogVisible"
    :title="currentDialogInfo?.title"
    :message="currentDialogInfo?.message"
    :type="dialogConfig.type"
    :height="dialogConfig.height"
  />
</template>

<script setup>
import { ref, computed } from 'vue'
import { TEXTS } from '@/constants/texts'
import InfoDialog from '@/components/common/InfoDialog.vue'

const props = defineProps({
  statistics: {
    type: Object,
    default: () => ({})
  }
})

// 定义不同类型内容的弹窗配置
const DIALOG_CONFIG = {
  [TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.AVG_RRR]: {
    type: 'short',
    height: 230
  },
  [TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.EXPECTANCY]: {
    type: 'short',
    height: 200
  },
  [TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.PROFIT_FACTOR]: {
    type: 'short',
    height: 220
  },
  [TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.SHARPE_RATIO]: {
    type: 'short',
    height: 150
  },
  default: {
    type: 'long',
    height: 250
  }
}

const dialogVisible = ref(false)
const currentDialogInfo = ref(null)

// 根据当前内容类型计算弹窗配置
const dialogConfig = computed(() => {
  if (!currentDialogInfo.value?.title) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialogInfo.value.title] || DIALOG_CONFIG.default
})

// 处理各个信息图标的点击事件
const handleRRRInfoClick = () => {
  showInfoDialog({
    title: TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.AVG_RRR,
    message: TEXTS.ACCOUNT_DETAIL.STATISTICS.INFO_MESSAGES.AVG_RRR
  })
}

const handleExpectancyInfoClick = () => {
  showInfoDialog({
    title: TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.EXPECTANCY,
    message: TEXTS.ACCOUNT_DETAIL.STATISTICS.INFO_MESSAGES.EXPECTANCY
  })
}

const handleProfitFactorInfoClick = () => {
  showInfoDialog({
    title: TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.PROFIT_FACTOR,
    message: TEXTS.ACCOUNT_DETAIL.STATISTICS.INFO_MESSAGES.PROFIT_FACTOR
  })
}

const handleSharpeRatioInfoClick = () => {
  showInfoDialog({
    title: TEXTS.ACCOUNT_DETAIL.STATISTICS.LABELS.SHARPE_RATIO,
    message: TEXTS.ACCOUNT_DETAIL.STATISTICS.INFO_MESSAGES.SHARPE_RATIO
  })
}

const showInfoDialog = info => {
  dialogVisible.value = true
  currentDialogInfo.value = info
}
</script>

<style lang="scss" scoped>
.statistics {
  width: 335px;
  padding: 20px 10px;
  background: rgb(255 255 255 / 6%);
  border-radius: 30px;

  .statistics-header {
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

    .info-icon {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }
  }

  .statistics-info {
    display: flex;
    flex-direction: column;
    gap: 6px;

    .info-row {
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 50px;
      padding: 10px 14px;
      background: linear-gradient(90deg, rgb(36 123 132 / 40%) 0%, rgb(3 36 42 / 0%) 100%);
      border-radius: 13px;

      &::before {
        content: '';
        position: absolute;
        inset: 0;
        padding: 1px;
        background: linear-gradient(153deg, rgb(246 230 229 / 100%), rgb(241 91 68 / 100%));
        mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        mask-composite: xor;
        mask-composite: exclude;
        pointer-events: none;
        border-radius: 13px;
      }

      .info-item-left,
      .info-item-right {
        display: flex;
        flex-direction: column;
        gap: 4px;
        flex: 1;

        .label-container {
          display: flex;
          align-items: center;
          gap: 4px;

          .label {
            color: $text-gray-1;
            font-size: 12px;
            line-height: 14px;
          }

          .info-icon {
            width: 11px;
            height: 11px;
            cursor: pointer;
          }
        }

        .value {
          min-height: 16px;
          color: $text-white-0;
          font-size: 14px;
          line-height: 16px;

          &.positive {
            color: $success-color;
            font-family: $font-family-bold;
            font-size: 15px;
          }

          &.negative {
            color: $primary-color;
            font-family: $font-family-bold;
            font-size: 15px;
          }
        }
      }

      .info-item-left {
        padding-right: 10px;
      }

      .info-item-right {
        align-items: flex-end;
        padding-left: 10px;
      }
    }
  }
}
</style>
