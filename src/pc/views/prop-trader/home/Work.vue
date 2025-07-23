<template>
  <div class="work-con">
    <div class="title" v-html="$t('PC.PROP_TRADER.HOME.WORK.TITLE')"></div>
    <div class="desc">{{ $t('PC.PROP_TRADER.HOME.WORK.DESC') }}</div>
    <div class="tab-con">
      <el-segmented v-model="type" :options="tabs" />
    </div>
    <div :class="['card-list', `type-${type}`]">
      <div v-if="type !== 0" class="card-item left">
        <div class="card-header">{{ $t('PC.PROP_TRADER.HOME.WORK.EVALUATION.TITLE') }}</div>
        <div class="left-content">
          <div class="card-content">
            <div class="number">{{ card1Data.number }}</div>
            <div class="step-title">
              {{ card1Data.stepTitle }}
            </div>
            <div class="step-content">
              {{ card1Data.stepContent }}
            </div>
            <div class="step-list">
              <div v-for="item in card1Data.list" class="step-li">
                <el-icon style="font-size: 24px; color: #1e3667; margin-right: 10px">
                  <CircleCheckFilled />
                </el-icon>
                {{ item }}
              </div>
            </div>
          </div>
          <div v-if="[2, 3].includes(type)" class="card-content">
            <div class="number">{{ card2Data.number }}</div>
            <div class="step-title">
              {{ card2Data.stepTitle }}
            </div>
            <div class="step-content">
              {{ card2Data.stepContent }}
            </div>
            <div class="step-list">
              <div v-for="item in card2Data.list" class="step-li">
                <el-icon style="font-size: 24px; color: #1e3667; margin-right: 10px">
                  <CircleCheckFilled />
                </el-icon>
                {{ item }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="card-item right">
        <div class="card-header">{{ card3Data.stepTitle }}</div>
        <div class="card-content">
          <div class="number">{{ card3Data.number }}</div>
          <div class="step-title">
            {{ card3Data.stepTitle }}
          </div>
          <div class="step-content">
            {{ card3Data.stepContent }}
          </div>
          <div class="step-list">
            <div v-for="item in card3Data.list" :key="item" class="step-li">
              <el-icon style="font-size: 24px; color: #3b76ec; margin-right: 10px"
                ><CircleCheckFilled /></el-icon
              >{{ item }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { t } from '@/plugins/i18n'
import { computed } from 'vue'
import { CircleCheckFilled } from '@element-plus/icons-vue'

const type = ref(2)
const tabs = ref([
  {
    value: 0,
    label: t('PC.PROP_TRADER.HOME.WORK.INSTANT')
  },
  {
    value: 1,
    label: t('PC.PROP_TRADER.HOME.WORK.STEP1')
  },
  {
    value: 2,
    label: t('PC.PROP_TRADER.HOME.WORK.STEP2')
  },
  {
    value: 3,
    label: t('PC.PROP_TRADER.HOME.WORK.CLIMBER_TAB')
  }
])

const card1Data = computed(() => ({
  number: '01',
  stepTitle:
    type.value === 3
      ? t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_01_TITLE')
      : type.value === 1
        ? t('PC.PROP_TRADER.HOME.WORK.NEW_CARD.CARD_01_STEP_01_TITLE')
        : t('PC.PROP_TRADER.HOME.WORK.NEW_CARD.CARD_01_STEP_02_TITLE'),
  stepContent:
    type.value === 3
      ? t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_01_CONTENT')
      : type.value === 1
        ? t('PC.PROP_TRADER.HOME.WORK.NEW_CARD.CARD_01_STEP_01_CONTENT')
        : t('PC.PROP_TRADER.HOME.WORK.NEW_CARD.CARD_01_STEP_02_CONTENT'),
  list:
    type.value === 3
      ? [
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_01_LI_1'),
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_01_LI_2'),
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_01_LI_3'),
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_01_LI_4')
        ]
      : [
          t('PC.PROP_TRADER.HOME.WORK.EVALUATION.CHALLENGE_PHASE_LI_1'),
          t('PC.PROP_TRADER.HOME.WORK.EVALUATION.CHALLENGE_PHASE_LI_2'),
          t('PC.PROP_TRADER.HOME.WORK.EVALUATION.CHALLENGE_PHASE_LI_3')
        ]
}))

const card2Data = computed(() => ({
  number: '02',
  stepTitle:
    type.value === 3
      ? t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_02_TITLE')
      : t('PC.PROP_TRADER.HOME.WORK.NEW_CARD.CARD_02_STEP_02_TITLE'),
  stepContent:
    type.value === 3
      ? t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_02_CONTENT')
      : t('PC.PROP_TRADER.HOME.WORK.NEW_CARD.CARD_02_STEP_02_CONTENT'),
  list:
    type.value === 3
      ? [
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_02_LI_1'),
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_02_LI_2'),
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_02_LI_3'),
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_02_LI_4')
        ]
      : [
          t('PC.PROP_TRADER.HOME.WORK.EVALUATION.EVALUATION_PHASE_LI_1'),
          t('PC.PROP_TRADER.HOME.WORK.EVALUATION.EVALUATION_PHASE_LI_2'),
          t('PC.PROP_TRADER.HOME.WORK.EVALUATION.EVALUATION_PHASE_LI_3')
        ]
}))

const card3Data = computed(() => ({
  number: `0${type.value < 3 ? type.value + 1 : 3}`,
  stepTitle: t('PC.PROP_TRADER.HOME.WORK.FUNDED_ACCOUNT'),
  stepContent:
    type.value === 3
      ? t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_03_CONTENT')
      : t(`PC.PROP_TRADER.HOME.WORK.NEW_CARD.CARD_03_CONTENT_${type.value}`),
  list:
    type.value === 3
      ? [
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_03_LI_1'),
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_03_LI_2'),
          t('PC.PROP_TRADER.HOME.WORK.CLIMBER.CARD_03_LI_3')
        ]
      : type.value === 0
        ? [
            t('PC.PROP_TRADER.HOME.WORK.BECOME_PROP_TRADER.INSTANT_ELITE_LI_1'),
            t('PC.PROP_TRADER.HOME.WORK.BECOME_PROP_TRADER.INSTANT_ELITE_LI_3'),
            t('PC.PROP_TRADER.HOME.WORK.BECOME_PROP_TRADER.INSTANT_ELITE_LI_4')
          ]
        : [
            t('PC.PROP_TRADER.HOME.WORK.BECOME_PROP_TRADER.ELITE_LI_1'),
            t('PC.PROP_TRADER.HOME.WORK.BECOME_PROP_TRADER.ELITE_LI_2'),
            t('PC.PROP_TRADER.HOME.WORK.BECOME_PROP_TRADER.ELITE_LI_3')
          ]
}))
</script>

<style lang="scss" scoped>
.work-con {
  width: 1200px;
  max-width: 100%;
  margin: 40px auto;
  padding-top: 64px;
  padding-bottom: 32px;
  background-color: $bg-dark-12;
  .title {
    font-size: 40px;
    line-height: 50px;
    text-align: center;
    color: #fff;
    font-weight: 600;
    letter-spacing: 0;
    text-transform: uppercase;
    padding-bottom: 10px;
  }
  .desc {
    font-size: 16px;
    text-align: center;
    opacity: 0.8;
    line-height: 20px;
    margin-bottom: 50px;
  }
  .tab-con {
    display: flex;
    justify-content: center;
    margin-bottom: 30px;
    .el-segmented {
      background-color: $bg-dark-13;
      --el-segmented-item-selected-color: #fff;
      --el-segmented-item-selected-bg-color: #172542;
      --el-segmented-item-hover-color: #fff;
      --el-segmented-item-hover-bg-color: #172542;
      --el-segmented-item-active-color: #fff;
      --el-segmented-item-active-bg-color: #172542;
    }
  }
  .card-list {
    display: flex;
    justify-content: center;
    gap: 24px;
    padding: 0 30px;
    .card-item {
      max-width: 500px;
      .card-header {
        padding: 12px 20px;
        text-align: center;
        color: #fff;
        background: $bg-dark-15;
        font-size: 18px;
        font-weight: 600;
      }
      .card-content {
        flex: 1;
        padding: 20px 32px;
        display: flex;
        flex-direction: column;
        .number {
          font-size: 28px;
          line-height: 32px;
          color: #818181;
        }
        .step-title {
          line-height: 50px;
          font-size: 30px;
          font-weight: 600;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.2);
        }
        .step-content {
          padding: 12px 0;
          font-size: 16px;
          line-height: 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.2);
          flex: 1;
        }
        .step-list {
          padding-top: 10px;
          font-size: 16px;
          line-height: 24px;
          .step-li {
            display: flex;
            align-items: center;
            margin-bottom: 5px;
            &:last-child {
              margin-bottom: 0;
            }
          }
        }
      }
      .left-content {
        border: 4px solid $bg-dark-15;
        display: flex;
        flex: 1;
        border-top: none;
      }
      &.left {
        width: 66%;
        display: flex;
        flex-direction: column;
        .card-content:nth-of-type(2) {
          border-left: 4px solid $bg-dark-15;
        }
      }
      &.right {
        flex: 1;
        border: 4px solid $primary-color-home;
        .card-header {
          background: $primary-color-home;
        }
      }
    }
    &.type-2,
    &.type-3 {
      .card-item {
        max-width: unset;
      }
    }
    @media screen and (max-width: 1200px) {
      flex-direction: column;
      .card-item {
        flex: 1;
        &.left {
          width: 100%;
        }
      }
    }
  }
}
</style>
