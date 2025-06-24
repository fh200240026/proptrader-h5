<template>
  <div class="daily-summary" v-pseudo-class:before="'gradient-bg-header'">
    <div class="daily-header">
      <h3 class="title">
        {{ t('ACCOUNT_DETAIL.DAILY_SUMMARY.TITLE') }}
      </h3>
      <img src="@/assets/images/icon_xiangqing@2x.png" class="info-icon" @click="handleInfoClick" />
    </div>

    <div class="daily-table" v-pseudo-class:before="'gradient-border-3'">
      <!-- 表头 -->
      <div class="table-header">
        <div class="col date">{{ t('ACCOUNT_DETAIL.DAILY_SUMMARY.TABLE_HEADERS.DATE') }}</div>
        <div class="col trades">{{ t('ACCOUNT_DETAIL.DAILY_SUMMARY.TABLE_HEADERS.TRADES') }}</div>
        <div class="col lots">{{ t('ACCOUNT_DETAIL.DAILY_SUMMARY.TABLE_HEADERS.LOTS') }}</div>
        <div class="col results">
          {{ t('ACCOUNT_DETAIL.DAILY_SUMMARY.TABLE_HEADERS.RESULTS') }}
        </div>
      </div>

      <!-- 表格内容 -->
      <div class="table-content">
        <template v-if="formattedSummary.length">
          <div v-for="(item, index) in formattedSummary" :key="index" class="table-row">
            <div class="col date">{{ item.date }}</div>
            <div class="col trades">{{ item.trades }}</div>
            <div class="col lots">{{ Number(item.lots).toFixed(2) }}</div>
            <!-- <div class="col results" :class="{ negative: Number(item.result) < 0 }">
              ${{ Number(item.result).toFixed(2) }}
            </div> -->
            <div class="col results">${{ Number(item.result).toFixed(2) }}</div>
          </div>
        </template>
        <template v-else>
          <div class="table-row">
            <div class="col empty" style="flex: 1; text-align: center">
              {{ t('COMMON.NO_DATA') }}
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>

  <info-dialog
    v-model="showInfoDialog"
    :title="t('ACCOUNT_DETAIL.DAILY_SUMMARY.TITLE')"
    :message="t('ACCOUNT_DETAIL.DAILY_SUMMARY.INFO_MESSAGE')"
    :height="150"
  />
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import InfoDialog from '@/components/common/InfoDialog.vue'

const { t } = useI18n()

const props = defineProps({
  summary: {
    type: Array,
    default: () => [],
    required: false
  }
})

const showInfoDialog = ref(false)

const handleInfoClick = () => {
  showInfoDialog.value = true
}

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
          lots: Number(item.lots || 0),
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
.daily-summary {
  width: 335px;
  padding: 20px 10px;
  background: rgb(255 255 255 / 6%);
  border-radius: 12px;

  .daily-header {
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

  .daily-table {
    position: relative;
    border-radius: 6px;
    overflow: hidden;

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
      justify-content: space-between;
      align-items: center;
      height: 46px;
      padding: 0 14px;
      background: $bg-dark-2;
      border-radius: 13px;

      .col {
        color: $text-white-0;
        font-family: $font-family-bold;
        font-size: 14px;
        line-height: 16px;
        text-align: center;

        &.date {
          flex: 1.2;
        }

        &.trades {
          flex: 1;
        }

        &.lots {
          flex: 1;
        }

        &.results {
          flex: 1;
        }
      }
    }

    .table-content {
      .table-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 48px;
        padding: 0 14px;
        border-top: 1px solid $text-gray-5;

        .col {
          color: $text-white-0;
          font-size: 13px;
          line-height: 15px;
          text-align: center;

          &.date {
            flex: 1.2;
          }

          &.trades {
            flex: 1;
          }

          &.lots {
            flex: 1;
          }

          &.results {
            flex: 1;

            &.negative {
              color: $error-color;
            }
          }

          &.empty {
            color: $text-gray-1;
          }
        }
      }
    }
  }
}
</style>
