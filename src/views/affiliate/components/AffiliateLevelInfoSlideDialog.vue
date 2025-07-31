<template>
  <van-popup
    :show="modelValue"
    @update:show="updateModelValue"
    round
    position="bottom"
    class="commission-levels-dialog"
  >
    <div class="dialog-container">
      <!-- 固定的标题栏 -->
      <div class="dialog-header">
        <div class="title">{{ t('AFFILIATE.APPLIED.COMMISSION_LEVEL') }}</div>
        <van-icon name="cross" class="close-icon" @click="handleClose" />
      </div>

      <!-- 可滚动的内容区 -->
      <div class="scrollable-content">
        <!-- 佣金级别标签 -->
        <div class="level-tabs">
          <div
            v-for="(level, index) in getCommissionLevels()"
            :key="level.key"
            class="level-tab"
            :class="{ active: activeIndex === index }"
            @click="setActiveLevel(index)"
          >
            {{ level.name }}
          </div>
        </div>

        <div class="commission-levels">
          <van-swipe
            class="level-swipe"
            :loop="false"
            :show-indicators="false"
            @change="onSwipeChange"
            :initial-swipe="activeIndex"
            ref="swiper"
          >
            <!-- 使用对象配置方式渲染佣金卡片 -->
            <van-swipe-item v-for="level in getCommissionLevels()" :key="level.key">
              <div class="commission-card" :class="level.key">
                <div class="card-header">
                  <img :src="level.icon" class="level-icon" :alt="level.name" />
                  <span class="level-name">{{ level.name }}</span>
                </div>
                <div class="commission-details">
                  <div class="commission-row">
                    <span class="label"
                      >{{ t('AFFILIATE.UNAPPLIED.COMMISSION') }} ({{
                        t('AFFILIATE.UNAPPLIED.FIRST_PURCHASE')
                      }})</span
                    >
                    <span class="value">{{ level.firstPurchaseRate }}</span>
                  </div>
                  <div class="commission-row">
                    <span class="label"
                      >{{ t('AFFILIATE.UNAPPLIED.COMMISSION') }} ({{
                        t('AFFILIATE.UNAPPLIED.SECOND_PURCHASE')
                      }})</span
                    >
                    <span class="value">{{ level.secondPurchaseRate }}</span>
                  </div>
                  <div class="commission-row">
                    <span class="label"
                      >{{ t('AFFILIATE.UNAPPLIED.TEAM_BONUS') }}
                      <van-icon
                        name="question-o"
                        class="help-icon"
                        @click.stop="showTeamBonusInfo = true"
                      />
                    </span>
                    <span class="value">{{ level.teamBonusRate }}</span>
                  </div>
                  <div class="commission-row">
                    <span class="label">{{ t('AFFILIATE.UNAPPLIED.REQUIRED_REVENUE') }}</span>
                    <span class="value">{{ level.requiredRevenue }}</span>
                  </div>
                </div>

                <!-- 下个月佣金等级提示 -->
                <div
                  v-if="nextMonthLevel && nextMonthLevel.toLowerCase() === level.key"
                  class="next-month-level-hint"
                >
                  {{
                    t('AFFILIATE.APPLIED.YOU_HAVE_REACHED_THIS_INCOME_LEVEL_THIS_MONTH', {
                      level: level.name
                    })
                  }}
                </div>
              </div>
            </van-swipe-item>
          </van-swipe>
        </div>
      </div>
    </div>
  </van-popup>

  <!-- 团队奖金说明弹窗 -->
  <info-dialog-type2 v-model="showTeamBonusInfo" :title="t('AFFILIATE.TEAM_BONUS_INFO.TITLE')">
    <div v-html="t('AFFILIATE.TEAM_BONUS_INFO.DESCRIPTION')"></div>
  </info-dialog-type2>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
// 导入佣金等级配置数据
import { getCommissionLevels } from '@/constants/affiliate'
import { useCommissionLevelStore } from '@/stores/get-commission-level'
import { storeToRefs } from 'pinia'
import InfoDialogType2 from '@/components/common/InfoDialogType2.vue'

const { t } = useI18n()
const swiper = ref(null)
const activeIndex = ref(0)
const showTeamBonusInfo = ref(false)

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'close'])

const updateModelValue = value => {
  emit('update:modelValue', value)
  if (!value) {
    emit('close')
  }
}

const handleClose = () => {
  emit('update:modelValue', false)
  emit('close')
}

// 设置当前选中的级别
const setActiveLevel = index => {
  activeIndex.value = index

  // 使用swipeTo方法，确保使用正确的参数
  if (swiper.value) {
    swiper.value.swipeTo(index)
  }
}

// 处理滑动变化
const onSwipeChange = index => {
  activeIndex.value = index
}

// 引入佣金等级Store以获取下个月等级
const commissionLevelStore = useCommissionLevelStore()
const { nextMonthLevel } = storeToRefs(commissionLevelStore)

// // 组件挂载时获取佣金等级数据
// onMounted(async () => {
//   try {
//     await commissionLevelStore.fetchCommissionLevel()
//   } catch (error) {
//     console.error('Failed to fetch commission level:', error)
//   }
// })
</script>

<style lang="scss" scoped>
.commission-levels-dialog {
  // background: linear-gradient(91deg, #0b2334 0%, #242893 97%);
  background: linear-gradient(91deg, $bg-dark-1 0%, $bg-dark-3 97%);

  // background: $bg-dark-4;

  :deep(.van-popup__close-icon) {
    color: #fff;
  }

  .dialog-container {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .dialog-header {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;

    // background: linear-gradient(91deg, #0b2334 0%, #242893 97%);
    // background: $bg-dark-4;
    background: linear-gradient(91deg, $bg-dark-1 0%, $bg-dark-3 97%);

    .title {
      color: #fff;
      font-size: 18px;
      font-weight: 600;
    }

    .close-icon {
      color: #fff;
      font-size: 22px;
    }
  }

  .scrollable-content {
    flex: 1;
    overflow-y: auto;
    padding: 0 16px;
    -webkit-overflow-scrolling: touch;
  }

  .level-tabs {
    display: flex;
    justify-content: space-between;
    margin: 0 0 20px;
    padding: 0 10px;
    border-bottom: 0.5px solid rgba(#fff, 20%);

    .level-tab {
      position: relative;
      flex: 1;
      padding: 12px 0;
      color: #fff;
      font-family: $font-family-sf-ui-display;
      font-size: 15px;
      font-weight: normal;
      line-height: normal;
      text-align: center;
      cursor: pointer;

      &.active {
        color: $primary-color;
        font-size: 16px;
        font-weight: 500;
        line-height: normal;

        &::after {
          content: '';
          position: absolute;
          bottom: -1.5px;
          left: 0;
          width: 100%;
          height: 2px;
          background: $primary-color;
        }
      }
    }
  }

  .commission-levels {
    margin-bottom: 30px;

    .next-month-level-hint {
      display: flex;
      align-items: center;
      min-height: 28px;
      padding: 4px 8px;
      background: rgb(255 255 255 / 8%);
      color: #ededed;
      font-size: 12px;
      font-weight: normal;
      text-align: left;
      margin-top: 16px;
      border-radius: 4px;
      line-height: 14px;
    }

    .level-swipe {
      position: relative;
      width: 100%;
      height: auto;

      // min-height: 230px;

      :deep(.van-swipe__track) {
        will-change: transform;
        height: auto !important;
        transition-duration: 500ms !important;
      }
    }

    :deep(.van-swipe) {
      overflow: hidden;
      touch-action: pan-y;
    }

    :deep(.van-swipe-item) {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
      overflow: visible;
      transition: transform 0.3s ease;
    }
  }

  .commission-card {
    width: 100%;
    min-height: 166px;
    margin: 0 auto;
    padding: 16px;
    overflow: hidden;
    transition: all 0.3s cubic-bezier(0.33, 0.66, 0.66, 1);
    will-change: transform, opacity;

    &::before {
      position: absolute;
      top: -30px;
      left: -30px;
      z-index: -1;
      width: 130px;
      height: 130px;
      content: '';
    }

    border-radius: 16px;
    border: 1px solid rgb(255 255 255 / 10%);
    background: rgb(255 255 255 / 4%);
    backdrop-filter: blur(35.7px);

    .van-swipe-item--active & {
      transform: scale(1);
      opacity: 1;
    }

    .van-swipe-item:not(.van-swipe-item--active) & {
      transform: scale(0.95);
      opacity: 0.8;
    }

    // 为不同级别设置不同的背景
    &.platinum {
      // background: linear-gradient(140deg, #6d7087 20%, #0b2237 88%);
      &::before {
        background: #3b76ec;
        opacity: 0.5;
        filter: blur(74px);
      }
    }

    &.gold {
      // background: linear-gradient(140deg, #55531d 20%, #0b2237 88%);

      &::before {
        background: #ecb13b;
        opacity: 0.5;
        filter: blur(74px);
      }
    }

    &.silver {
      // background: linear-gradient(140deg, #40466c 20%, #0b2237 88%);

      &::before {
        background: #6f87b8;
        opacity: 0.5;
        filter: blur(74px);
      }
    }

    &.bronze {
      // background: linear-gradient(140deg, #924116 20%, #0b2237 88%);

      &::before {
        background: #3bd7ec;
        opacity: 0.5;
        filter: blur(74px);
      }
    }

    .card-header {
      display: flex;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid rgb(255 255 255 / 15%);

      .level-icon {
        width: 22px;
        height: 22px;
        margin-right: 12px;
        object-fit: contain;
      }

      .level-name {
        color: #fff;
        font-size: 16px;
        font-weight: bold;
      }
    }

    .commission-details {
      .commission-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 16px;

        &:last-child {
          margin-bottom: 0;
        }

        .label {
          color: rgb(255 255 255 / 80%);
          font-size: 14px;

          .help-icon {
            margin-left: 4px;
            color: rgb(255 255 255 / 60%);
            font-size: 14px;
            cursor: pointer;
            vertical-align: middle;

            &:active {
              opacity: 0.8;
            }
          }
        }

        .value {
          color: $primary-color;
          font-size: 15px;
          font-weight: bold;
        }
      }
    }
  }
}

.team-bonus-info {
  white-space: pre-line;
  line-height: 1.5;
}
</style>
