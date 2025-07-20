<template>
  <van-popup
    :show="modelValue"
    @update:show="updateModelValue"
    round
    position="bottom"
    :style="{ height: '60%' }"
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
        <div class="commission-levels">
          <!-- 使用对象配置方式渲染佣金卡片 -->
          <div
            v-for="level in getCommissionLevels()"
            :key="level.key"
            class="commission-card"
            :class="level.key"
          >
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
          </div>
        </div>
      </div>
    </div>

    <!-- 团队奖金说明弹窗 -->
    <info-dialog-type2 v-model="showTeamBonusInfo" :title="t('AFFILIATE.TEAM_BONUS_INFO.TITLE')">
      <div class="team-bonus-info">
        {{ t('AFFILIATE.TEAM_BONUS_INFO.DESCRIPTION') }}
      </div>
    </info-dialog-type2>
  </van-popup>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
// 导入佣金等级配置数据
import { getCommissionLevels } from '@/constants/affiliate'
import InfoDialogType2 from '@/components/common/InfoDialogType2.vue'

const { t } = useI18n()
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
</script>

<style lang="scss" scoped>
.commission-levels-dialog {
  background: linear-gradient(91deg, #0b2334 0%, #242893 97%);

  :deep(.van-popup__close-icon) {
    color: #fff;
  }

  .dialog-container {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .dialog-header {
    // border-bottom: 1px solid rgb(255 255 255 / 10%);
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;

    // background: linear-gradient(90deg, #0c1a49 0%, #1d2273 100%);
    // background: linear-gradient(91deg, #0b2334 0%, #242893 97%);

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
    padding: 16px;
    -webkit-overflow-scrolling: touch;
  }

  .commission-levels {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding-bottom: 20px;
  }

  .commission-card {
    padding: 16px;
    border-radius: 8px;
    overflow: hidden;
    border: 0.5px solid #435976;

    // 为不同级别设置不同的背景
    &.platinum {
      background: linear-gradient(140deg, #6d7087 20%, #0b2237 88%);
    }

    &.gold {
      background: linear-gradient(140deg, #55531d 20%, #0b2237 88%);
    }

    &.silver {
      background: linear-gradient(140deg, #40466c 20%, #0b2237 88%);
    }

    &.bronze {
      background: linear-gradient(140deg, #924116 20%, #0b2237 88%);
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
