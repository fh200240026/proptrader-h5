<template>
  <div class="account-features" v-pseudo-class:before="'gradient-bg-header'">
    <div class="account-features-header">
      <h3 class="title">
        {{ t('ACCOUNT_DETAIL.FEATURES.TITLE') }}
      </h3>
    </div>

    <div class="account-features-table" v-pseudo-class:before="'gradient-border-3'">
      <!-- 表头 -->
      <div class="table-header">
        <div class="col feature">
          {{ t('ACCOUNT_DETAIL.FEATURES.TABLE_HEADERS.FEATURE') }}
        </div>
        <div class="col allowed">
          {{ t('ACCOUNT_DETAIL.FEATURES.TABLE_HEADERS.ALLOWED') }}
        </div>
        <div class="col summary">
          {{ t('ACCOUNT_DETAIL.FEATURES.TABLE_HEADERS.RESULT') }}
        </div>
      </div>

      <!-- 表格内容 -->
      <div class="table-content">
        <!-- 新闻时间交易 -->
        <div class="table-row">
          <div class="col feature">
            {{ t('ACCOUNT_DETAIL.FEATURES.NEWS_TRADING') }}
          </div>
          <div class="col allowed">
            <img
              :src="accountFeatures?.allowNewsTimeTrade ? passIcon : notPassIcon"
              class="status-icon"
            />
          </div>
          <div class="col summary">
            <img
              :src="!accountFeatures?.newsTimeTradeSummary ? passIcon : notPassIcon"
              class="status-icon"
            />
            <span>{{
              !accountFeatures?.newsTimeTradeSummary
                ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.PASS')
                : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.NOT_PASS')
            }}</span>
          </div>
        </div>

        <!-- 周末持仓 -->
        <div class="table-row">
          <div class="col feature">
            {{ t('ACCOUNT_DETAIL.FEATURES.WEEKEND_HOLDING') }}
          </div>
          <div class="col allowed">
            <img
              :src="accountFeatures?.allowWeekendTrade ? passIcon : notPassIcon"
              class="status-icon"
            />
          </div>
          <div class="col summary">
            <img
              :src="!accountFeatures?.weekendTradeSummary ? passIcon : notPassIcon"
              class="status-icon"
            />
            <span>{{
              !accountFeatures?.weekendTradeSummary
                ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.PASS')
                : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.NOT_PASS')
            }}</span>
          </div>
        </div>

        <!-- 隔夜持仓 -->
        <div class="table-row">
          <div class="col feature">
            {{ t('ACCOUNT_DETAIL.FEATURES.OVERNIGHT_HOLDING') }}
          </div>
          <div class="col allowed">
            <img
              :src="accountFeatures?.allowOverNightTrade ? passIcon : notPassIcon"
              class="status-icon"
            />
          </div>
          <div class="col summary">
            <img
              :src="!accountFeatures?.overNightTradeSummary ? passIcon : notPassIcon"
              class="status-icon"
            />
            <span>{{
              !accountFeatures?.overNightTradeSummary
                ? t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.PASS')
                : t('ACCOUNT_DETAIL.OBJECTIVES.ITEMS.TRADING_DAYS.NOT_PASS')
            }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

// Props定义
const props = defineProps({
  accountFeatures: {
    type: Object,
    default: () => ({
      allowNewsTimeTrade: false,
      newsTimeTradeSummary: false,
      allowOverNightTrade: false,
      overNightTradeSummary: false,
      allowWeekendTrade: false,
      weekendTradeSummary: false
    })
  }
})

// 图标资源
const passIcon = new URL('@/assets/images/icon_pass@2x.png', import.meta.url).href
const notPassIcon = new URL('@/assets/images/icon_no@2x.png', import.meta.url).href
const checkIcon = new URL('@/assets/images/icon_check@2x.png', import.meta.url).href
const crossIcon = new URL('@/assets/images/icon_cross@2x.png', import.meta.url).href
</script>

<style lang="scss" scoped>
.account-features {
  width: 335px;
  padding: 20px 10px;
  background: rgb(255 255 255 / 6%);
  border-radius: 12px;

  .account-features-header {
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

  .account-features-table {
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

        &.feature {
          flex: 2;
        }

        &.allowed {
          flex: 1;
        }

        &.summary {
          flex: 1;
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

          &.feature {
            display: flex;
            justify-content: center;
            align-items: center;
            flex: 2;
            text-align: center;
          }

          &.allowed {
            display: flex;
            justify-content: center;
            align-items: center;
            flex: 1;
            text-align: center;

            .status-icon {
              width: 16px;
              height: 16px;
            }
          }

          &.summary {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            flex: 1;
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
