<template>
  <div class="affiliate-commission-tiers-pc">
    <div class="content-wrapper">
      <h2 class="section-title">
        {{ t('PC.AFFILIATE.COMMISSION_TIERS.TITLE') }}
      </h2>
      <p class="section-subtitle">
        {{ t('PC.AFFILIATE.COMMISSION_TIERS.SUBTITLE') }}
      </p>
      <p class="section-description">
        {{ t('PC.AFFILIATE.COMMISSION_TIERS.DESCRIPTION') }}
      </p>
      <div class="tiers-container">
        <div v-for="tier in commissionLevels" :key="tier.key" :class="['tier-card', tier.key]">
          <div class="tier-header">
            <img :src="tier.icon" :alt="tier.name" class="tier-icon" />
            <span class="tier-name">{{ tier.name }}</span>
          </div>
          <div class="tier-details">
            <div class="detail-item">
              <span>{{
                t(
                  'AFFILIATE.COMMISSION_TIERS.COMMISSION_FIRST_PURCHASE',
                  'Commission (First Purchase)'
                )
              }}</span>
              <span class="value">{{ tier.firstPurchaseRate }}</span>
            </div>
            <div class="detail-item">
              <span>{{
                t(
                  'AFFILIATE.COMMISSION_TIERS.COMMISSION_SECOND_PURCHASE',
                  'Commission (Second Purchase)'
                )
              }}</span>
              <span class="value">{{ tier.secondPurchaseRate }}</span>
            </div>
            <div class="detail-item">
              <span class="label-with-help">
                {{ t('AFFILIATE.COMMISSION_TIERS.TEAM_BONUS', 'Team Bonus') }}
                <van-icon
                  name="question-o"
                  class="help-icon"
                  size="15"
                  @click.stop="showTeamBonusInfo($event)"
                />
              </span>
              <span class="value">{{ tier.teamBonusRate }}</span>
            </div>
            <div class="detail-item">
              <span>{{
                t('AFFILIATE.COMMISSION_TIERS.REQUIRED_REVENUE', 'Required Revenue')
              }}</span>
              <span class="value">{{ formatRequiredRevenue(tier) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 团队奖金说明弹窗 -->
    <info-popover
      v-model:visible="teamBonusDialogVisible"
      :title="t('AFFILIATE.TEAM_BONUS_INFO.TITLE')"
      :content="t('AFFILIATE.TEAM_BONUS_INFO.DESCRIPTION')"
      :type="'long'"
      :trigger-el="currentTriggerEl"
      :teleported="false"
    />
  </div>
</template>

<script setup>
import { computed, ref, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { getCommissionLevels } from '@/constants/affiliate'
import InfoPopover from '@/pc/views/home/main/components/InfoPopover.vue'

const { t } = useI18n()
const rawCommissionLevels = getCommissionLevels()

// 团队奖金弹窗控制
const teamBonusDialogVisible = ref(false)
const currentTriggerEl = ref(null)

const commissionLevels = computed(() => {
  return rawCommissionLevels.map(level => ({
    ...level
  }))
})

const formatRequiredRevenue = tier => {
  const revenue = parseInt(tier.requiredRevenue.replace(/[^0-9]/g, ''))
  if (tier.key === 'bronze') return '$0 - $4,999'
  if (tier.key === 'silver') return '$5,000 - $9,999'
  if (tier.key === 'gold') return '$10,000 - $19,999'
  if (tier.key === 'platinum') return '$20,000+'
  return tier.requiredRevenue
}

// 显示团队奖金信息弹窗
const showTeamBonusInfo = async event => {
  // 设置触发元素为当前点击的元素
  if (event && event.target) {
    currentTriggerEl.value = event.target
  }

  // 如果当前已经有弹窗显示，先关闭再打开，以确保位置正确计算
  if (teamBonusDialogVisible.value) {
    teamBonusDialogVisible.value = false
    // 使用setTimeout确保DOM已更新后再显示新弹窗
    setTimeout(() => {
      teamBonusDialogVisible.value = true
    }, 50)
  } else {
    // 直接显示弹窗
    nextTick(() => {
      teamBonusDialogVisible.value = true
    })
  }
}
</script>

<style lang="scss" scoped>
.affiliate-commission-tiers-pc {
  padding: 80px 0;
  color: #fff;
  text-align: center;

  .content-wrapper {
    max-width: 1460px;
    margin: 0 auto;
    padding: 0 40px;
  }

  .section-title {
    font-size: 64px;
    font-weight: bold;
    line-height: 72px;
    margin-bottom: 24px;
  }

  .section-subtitle {
    color: #fff;
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    margin-bottom: 8px;
  }

  .section-description {
    color: rgb(255 255 255 / 80%);
    font-size: 16px;
    font-weight: 400;
    line-height: 20px;
    margin-bottom: 40px;
  }

  .tiers-container {
    display: grid;
    grid-template-columns: repeat(2, 721px);
    gap: 18px;
    justify-content: center;
  }

  .tier-card {
    min-height: 244px;
    height: auto;
    padding: 32px;
    text-align: left;
    border-radius: 8px;
    box-sizing: border-box;

    &.bronze {
      background: linear-gradient(130deg, #924116 27%, #0b2237 86%);
      border: 0.5px solid #2d3049;

      .tier-name {
        color: #f7cdb5;
      }
    }

    &.silver {
      background: linear-gradient(130deg, #40466c 27%, #0b2237 86%);
      border: 0.5px solid #2d3049;

      .tier-name {
        color: #f0fafd;
      }
    }

    &.gold {
      background: linear-gradient(130deg, #55531d 27%, #0b2237 86%);
      border: 0.5px solid #435976;

      .tier-name {
        color: #fdef57;
      }
    }

    &.platinum {
      background: linear-gradient(130deg, #6d7087 27%, #0b2237 86%);
      border: 0.5px solid #435976;

      .tier-name {
        color: #fffffe;
      }
    }

    .tier-header {
      display: flex;
      align-items: center;
      padding-bottom: 20px;
      margin-bottom: 24px;
      border-bottom: 1px solid rgb(255 255 255 / 15%);

      .tier-icon {
        width: 24px;
        height: 28px;
        margin-right: 12px;
      }

      .tier-name {
        font-family: Arial;
        font-size: 18px;
        font-weight: bold;
        line-height: 11px;
      }
    }

    .tier-details {
      .detail-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;

        &:last-child {
          margin-bottom: 0;
        }

        span {
          color: #fff;
          font-size: 16px;
          font-weight: normal;
          line-height: normal;
        }

        .label-with-help {
          display: flex;
          align-items: center;

          .help-icon {
            margin-left: 8px;
            color: rgb(255 255 255 / 60%);
            font-size: 16px;
            cursor: pointer;
            vertical-align: middle;
            transition: all 0.3s ease;

            &:hover {
              color: rgb(255 255 255 / 80%);
            }

            &:active {
              opacity: 0.7;
            }
          }
        }

        .value {
          color: #fff;
          font-weight: 500;
        }
      }
    }
  }
}
</style>
