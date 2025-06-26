<template>
  <div class="payout-conditions" v-pseudo-class:before="'gradient-bg-header'">
    <div class="payout-conditions-header" v-if="!hideTitle">
      <h3 class="title">
        {{ t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.TITLE') }}
      </h3>
    </div>

    <div class="payout-conditions-table" v-pseudo-class:before="'gradient-border-3'">
      <!-- 表头 -->
      <div class="table-header">
        <div class="col condition">
          {{ t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.TABLE_HEADERS.CONDITION') }}
        </div>
        <div class="col results">
          {{ t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.TABLE_HEADERS.RESULTS') }}
        </div>
        <div class="col summary">
          {{ t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.TABLE_HEADERS.SUMMARY') }}
        </div>
      </div>

      <!-- 表格内容 -->
      <div class="table-content">
        <!-- 一致性评分 -->
        <div class="table-row">
          <div class="col condition">
            {{
              t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.CONSISTENCY_SCORE', {
                percent: payoutConditions?.consistencyScore
              })
            }}
            <div class="info-icon-container">
              <img
                src="@/assets/images/icon_xiangqing@2x.png"
                class="info-icon"
                @click.stop="handleConsistencyScoreInfoClick"
              />
            </div>
          </div>
          <div class="col results">{{ payoutConditions?.consistencyResult || '0%' }}</div>
          <div class="col summary">
            <img
              :src="payoutConditions?.consistencySummary ? passIcon : notPassIcon"
              class="status-icon"
            />
            <span>{{
              payoutConditions?.consistencySummary
                ? t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.PASS')
                : t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.NOT_PASS')
            }}</span>
          </div>
        </div>

        <!-- 安全缓冲 -->
        <div class="table-row">
          <div class="col condition">
            {{
              t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.SAFETY_CUSHION', {
                percent: payoutConditions?.safetyCushion
              })
            }}
            <div class="info-icon-container">
              <img
                src="@/assets/images/icon_xiangqing@2x.png"
                class="info-icon"
                @click.stop="handleSafetyCushionInfoClick"
              />
            </div>
          </div>
          <div class="col results">{{ payoutConditions?.safetyCushionResult || '0%' }}</div>
          <div class="col summary">
            <img
              :src="payoutConditions?.safetyCushionSummary ? passIcon : notPassIcon"
              class="status-icon"
            />
            <span>{{
              payoutConditions?.safetyCushionSummary
                ? t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.PASS')
                : t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.NOT_PASS')
            }}</span>
          </div>
        </div>

        <!-- 最大亏损不超过最大盈利 -->
        <div class="table-row">
          <div class="col condition">
            {{ t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.MAX_LOSS_OVER_MAX_PROFIT') }}
            <div class="info-icon-container">
              <img
                src="@/assets/images/icon_xiangqing@2x.png"
                class="info-icon"
                @click.stop="handleMaxLossOverMaxProfitInfoClick"
              />
            </div>
          </div>
          <div class="col results">
            {{
              payoutConditions?.maxLossOverMaxProfit
                ? t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.NO')
                : t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.YES')
            }}
          </div>
          <div class="col summary">
            <img
              :src="!payoutConditions?.maxLossOverMaxProfit ? passIcon : notPassIcon"
              class="status-icon"
            />
            <span>{{
              !payoutConditions?.maxLossOverMaxProfit
                ? t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.PASS')
                : t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.NOT_PASS')
            }}</span>
          </div>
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
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import InfoDialog from '@/components/common/InfoDialog.vue'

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

// 定义不同类型内容的弹窗配置
const DIALOG_CONFIG = {
  consistency: {
    type: 'short',
    height: 300
  },
  safety: {
    type: 'short',
    height: 250
  },
  maxLoss: {
    type: 'short',
    height: 250
  },
  default: {
    type: 'short',
    height: 250
  }
}

const dialogVisible = ref(false)
const currentDialogInfo = ref(null)

// 根据当前弹窗内容动态计算配置
const dialogConfig = computed(() => {
  if (!currentDialogInfo.value?.type) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialogInfo.value.type] || DIALOG_CONFIG.default
})

// 处理各个信息图标的点击事件
const handleConsistencyScoreInfoClick = () => {
  showInfoDialog({
    title: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.CONSISTENCY_SCORE', {
      percent: props.payoutConditions.consistencyScore
    }),
    message: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.INFO_MESSAGES.CONSISTENCY_SCORE', {
      percent: props.payoutConditions.consistencyScore
    }),
    type: 'consistency'
  })
}

const handleSafetyCushionInfoClick = () => {
  showInfoDialog({
    title: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.SAFETY_CUSHION', {
      percent: props.payoutConditions.safetyCushion
    }),
    message: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.INFO_MESSAGES.SAFETY_CUSHION', {
      percent: props.payoutConditions.safetyCushion
    }),
    type: 'safety'
  })
}

const handleMaxLossOverMaxProfitInfoClick = () => {
  showInfoDialog({
    title: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.MAX_LOSS_OVER_MAX_PROFIT'),
    message: t('ACCOUNT_DETAIL.PAYOUT_CONDITIONS.INFO_MESSAGES.MAX_LOSS_OVER_MAX_PROFIT'),
    type: 'maxLoss'
  })
}

const showInfoDialog = info => {
  dialogVisible.value = true
  currentDialogInfo.value = info
}
</script>

<style lang="scss" scoped>
.payout-conditions {
  width: 335px;
  padding: 20px 10px;
  background: rgb(255 255 255 / 6%);
  border-radius: 12px;

  .payout-conditions-header {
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
  }

  .payout-conditions-table {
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

        // color: $text-white-0;
        color: #fff;
        font-family: $font-family-bold;
        font-size: 14px;
        line-height: 16px;
        text-align: center;

        &.condition {
          flex: 2;
        }

        &.results {
          flex: 1.2;
        }

        &.summary {
          flex: 1.2;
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
          color: $text-white-0;
          font-size: 13px;
          line-height: 12px;
          text-align: center;

          &.condition {
            display: flex;
            justify-content: center;
            align-items: center;
            flex: 2;
            text-align: center;

            .info-icon-container {
              margin-left: 4px;

              .info-icon {
                width: 11px;
                height: 11px;
                cursor: pointer;

                &:hover {
                  opacity: 0.8;
                }
              }
            }
          }

          &.results {
            display: flex;
            justify-content: center;
            align-items: center;
            flex: 1.2;
            text-align: center;
          }

          &.summary {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            flex: 1.2;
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
}
</style>
