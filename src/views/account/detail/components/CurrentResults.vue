<template>
  <div class="current-results" v-pseudo-class:before="'gradient-bg-header'">
    <div class="results-header">
      <h3 class="title">
        {{ t('ACCOUNT_DETAIL.CURRENT_RESULTS.TITLE') }}
      </h3>
      <img src="@/assets/images/icon_xiangqing@2x.png" class="info-icon" @click="handleInfoClick" />
    </div>

    <div class="results-info">
      <div
        v-for="(item, index) in resultItems"
        :key="index"
        class="info-row"
        v-pseudo-class:before="'gradient-border-1'"
      >
        <span class="label">{{ item.label }}</span>
        <span class="value">${{ item.value || 0 }}</span>
      </div>
    </div>
  </div>

  <swipe-info-dialog v-model="showInfoDialog" :contents="infoContent" />
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import SwipeInfoDialog from '@/components/common/SwipeInfoDialog.vue'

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
    label: t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.TODAY_PERMITTED_LOSS'),
    value: props.results?.todayResults?.todayPermittedLoss
  },
  {
    label: t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.MAX_PERMITTED_LOSS'),
    value: props.results?.todayResults?.maxPermittedLoss
  },
  {
    label: t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.TODAY_PROFIT'),
    value: props.results?.todayResults?.todayProfit
  }
])

const showInfoDialog = ref(false)
const infoContent = [
  {
    title: t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.TODAY_PERMITTED_LOSS'),
    message: t('ACCOUNT_DETAIL.CURRENT_RESULTS.INFO_MESSAGES.TODAY_PERMITTED_LOSS')
  },
  {
    title: t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.MAX_PERMITTED_LOSS'),
    message: t('ACCOUNT_DETAIL.CURRENT_RESULTS.INFO_MESSAGES.MAX_PERMITTED_LOSS')
  },
  {
    title: t('ACCOUNT_DETAIL.CURRENT_RESULTS.LABELS.TODAY_PROFIT'),
    message: t('ACCOUNT_DETAIL.CURRENT_RESULTS.INFO_MESSAGES.TODAY_PROFIT')
  }
]

const handleInfoClick = () => {
  showInfoDialog.value = true
}
</script>

<style lang="scss" scoped>
.current-results {
  width: 335px;
  padding: 20px 10px;
  background: rgb(255 255 255 / 6%);
  border-radius: 30px;

  .results-header {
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

  .results-info {
    display: flex;
    flex-direction: column;
    gap: 6px;

    .info-row {
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 40px;
      padding: 10px 14px;
      background: linear-gradient(90deg, rgb(36 123 132 / 40%) 0%, rgb(3 36 42 / 0%) 100%);
      border-radius: 13px;

      .label {
        color: $text-gray-1;
        font-size: $font-size-small;
      }

      .value {
        color: $text-white-0;
        font-family: $font-family-semibold;
        font-size: $font-size-small;
      }
    }
  }
}
</style>
