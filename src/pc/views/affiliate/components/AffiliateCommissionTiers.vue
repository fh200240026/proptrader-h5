<template>
  <div class="affiliate-commission-tiers-pc">
    <h2 class="section-title">
      {{ t('AFFILIATE.COMMISSION_TIERS.TITLE', 'V Prop Trader Affiliate') }}
    </h2>
    <p class="section-subtitle">
      {{ t('AFFILIATE.COMMISSION_TIERS.SUBTITLE', 'Commission Structure') }}
    </p>
    <p class="section-description">
      {{
        t(
          'AFFILIATE.COMMISSION_TIERS.DESCRIPTION',
          'Earn up to 20% in commission paid out for each of your referral efforts!'
        )
      }}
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
            <span>{{ t('AFFILIATE.COMMISSION_TIERS.REQUIRED_REVENUE', 'Required Revenue') }}</span>
            <span class="value">{{ formatRequiredRevenue(tier) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { getCommissionLevels } from '@/constants/affiliate'

const { t } = useI18n()
const rawCommissionLevels = getCommissionLevels()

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
</script>

<style lang="scss" scoped>
.affiliate-commission-tiers-pc {
  padding: 80px 20px;
  color: #fff;
  text-align: center;

  .section-title {
    font-size: 42px;
    font-weight: bold;
    margin-bottom: 10px;
  }

  .section-subtitle {
    color: #ffb800;
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 5px;
  }

  .section-description {
    color: #b0c8d0;
    font-size: 16px;
    margin-bottom: 60px;
  }

  .tiers-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 30px;
    max-width: 1200px;
    margin: 0 auto;
  }

  .tier-card {
    background-color: #0a3a45;
    border-radius: 8px;
    padding: 30px 25px;
    text-align: left;
    border: 1px solid #1e4c58;

    &.bronze {
      background: linear-gradient(140deg, #783a1c 0%, #2a2a2a 100%);
    }

    &.silver {
      background: linear-gradient(140deg, #5a607c 0%, #2a2a2a 100%);
    }

    &.gold {
      background: linear-gradient(140deg, #8c771e 0%, #2a2a2a 100%);
    }

    &.platinum {
      background: linear-gradient(140deg, #4a5e8b 0%, #2a2a2a 100%);
    }

    .tier-header {
      display: flex;
      align-items: center;
      margin-bottom: 25px;
      padding-bottom: 15px;
      border-bottom: 1px solid rgb(255 255 255 / 20%);

      .tier-icon {
        width: 30px;
        height: 30px;
        margin-right: 15px;
      }

      .tier-name {
        font-size: 22px;
        font-weight: bold;
      }
    }

    .tier-details {
      .detail-item {
        display: flex;
        justify-content: space-between;
        color: #d0e0e8;
        font-size: 16px;
        margin-bottom: 15px;

        &:last-child {
          margin-bottom: 0;
        }

        .value {
          color: #fff;
          font-weight: bold;
        }
      }
    }
  }
}
</style>
