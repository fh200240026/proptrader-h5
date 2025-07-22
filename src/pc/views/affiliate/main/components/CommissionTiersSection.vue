<template>
  <section class="commission-tiers-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      V Prop Trader Affiliate
    </motion.h2>
    <motion.div
      class="tiers-grid"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
    >
      <motion.div
        v-for="(tier, index) in tiers"
        :key="tier.key"
        :class="['tier-card', tier.key]"
        :initial="{ opacity: 0, y: 80 }"
        :in-view="{
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            delay: 0.3 + index * 0.15,
            ease: 'easeOut'
          }
        }"
      >
        <img :src="tier.icon" alt="tier-icon" class="tier-icon" />
        <div class="tier-content">
          <div class="tier-header">
            <h3 class="tier-name">{{ tier.name }}</h3>
          </div>
          <div class="divider"></div>
          <div class="tier-body">
            <div v-for="item in tier.details" :key="item.label" class="detail-item">
              <span class="label">{{ item.label }}</span>
              <span class="value">{{ item.value }}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { motion } from 'motion-v'
import { useI18n } from 'vue-i18n'
import { getCommissionLevels } from '@/constants/affiliate'
import bronzeIcon from '@/assets/images/affiliate/icon-bronze_tiny.png'
import silverIcon from '@/assets/images/affiliate/icon-silver_tiny.png'
import goldIcon from '@/assets/images/affiliate/icon-gold_tiny.png'
import platinumIcon from '@/assets/images/affiliate/icon-platinum_tiny.png'

defineOptions({
  name: 'CommissionTiersSection'
})

const { t } = useI18n()
const rawCommissionLevels = getCommissionLevels()

const icons = {
  bronze: bronzeIcon,
  silver: silverIcon,
  gold: goldIcon,
  platinum: platinumIcon
}

const tiers = computed(() => {
  return rawCommissionLevels.map(level => ({
    ...level,
    icon: icons[level.key],
    details: [
      {
        label: `${t('AFFILIATE.UNAPPLIED.COMMISSION')} (${t('AFFILIATE.UNAPPLIED.FIRST_PURCHASE')})`,
        value: level.firstPurchaseRate
      },
      {
        label: `${t('AFFILIATE.UNAPPLIED.COMMISSION')} (${t(
          'AFFILIATE.UNAPPLIED.SECOND_PURCHASE'
        )})`,
        value: level.secondPurchaseRate
      },
      { label: t('AFFILIATE.UNAPPLIED.TEAM_BONUS'), value: level.teamBonusRate },
      {
        label: t('AFFILIATE.UNAPPLIED.REQUIRED_REVENUE'),
        value: level.requiredRevenue
      }
    ]
  }))
})
</script>

<style lang="scss" scoped>
.commission-tiers-section {
  position: relative;
  margin: 1rem auto 0;
  padding: 0 0 1rem;
  text-align: center;

  //   overflow: hidden;

  &::before {
    position: absolute;
    top: -1.3rem;
    left: -4.2rem;
    width: 11.85rem;
    height: 2.52rem;
    background: radial-gradient(
      45.68% 76.16% at 86.49% 50.66%,
      rgb(31 49 153 / 28%) 0%,
      rgb(75 120 255 / 28%) 78.42%,
      rgb(255 255 255 / 28%) 100%
    );
    content: '';
    border-radius: 1185.784px;
    filter: blur(0.95rem);
    transform: rotate(25.843deg);
    flex-shrink: 0;
  }

  &::after {
    position: absolute;
    bottom: -0.5rem;
    left: 50%;
    z-index: 0;
    width: 14.4rem;
    height: 2.274rem;
    background: url('@/assets/images/affiliate/commission-tiers-bottom-background_tiny.png')
      no-repeat center bottom;
    content: '';
    transform: translateX(-50%);
    background-size: contain;
  }
}

.section-title {
  color: #fff;
  font-size: 0.4rem;
  font-weight: 600;
  margin-bottom: 0.6rem;
}

.tiers-grid {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  margin: 0 auto;
  padding: 0 0.2rem;
  gap: 0.2rem;
  max-width: 14.4rem;
}

.tier-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 2.75rem;
  height: 4.46rem;
  flex-shrink: 0;
  border-radius: 0.16rem;
  overflow: hidden;

  // background-size: contain;
  // background-position: center;

  .tier-icon {
    width: 1.21rem;
    height: 1.36rem;
    margin-top: 0.24rem;
  }

  &::before {
    content: '';
    position: absolute;
    top: -0.4rem;
    left: -0.3rem;
    width: 1.29rem;
    height: 1.29rem;
    flex-shrink: 0;
    filter: blur(0.74rem);
  }

  &.bronze {
    border-radius: 0.04rem;
    border: 1px solid rgb(255 255 255 / 71%);
    background: linear-gradient(162deg, rgb(255 255 255 / 4%) 1.22%, rgb(0 154 77 / 20%) 100%);
    box-shadow: -0.07rem -0.06rem 0.12rem 0 rgb(0 143 121 / 31%) inset;
    backdrop-filter: blur(1.465rem);

    &::before {
      background: rgb(177 255 229 / 50%);
    }

    .tier-name {
      background: linear-gradient(270deg, #fcfdff 0%, #688878 100%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  &.silver {
    border-radius: 0.04rem;
    border: 1px solid rgb(255 255 255 / 47%);
    background: linear-gradient(162deg, rgb(255 255 255 / 4%) 1.22%, rgb(0 51 154 / 20%) 100%);
    box-shadow: -0.07rem -0.11rem 0.12rem 0 #3c4f69 inset;
    backdrop-filter: blur(1.465rem);

    &::before {
      background: rgb(255 255 255 / 50%);
    }

    .tier-name {
      background: linear-gradient(270deg, #fcfdff 0%, #818181 100%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  &.gold {
    border-radius: 0.04rem;
    border: 1px solid rgb(255 255 255 / 38%);
    background: linear-gradient(162deg, rgb(255 255 255 / 4%) 1.22%, rgb(249 255 167 / 20%) 100%);
    box-shadow: -0.04rem -0.07rem 0.12rem 0 rgb(143 119 0 / 34%) inset;
    backdrop-filter: blur(1.465rem);

    &::before {
      background: rgb(255 240 109 / 50%);
    }

    .tier-name {
      background: linear-gradient(270deg, #fcfdff 0%, #ac9666 100%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  &.platinum {
    border-radius: 0.04rem;
    border: 1px solid rgb(255 255 255 / 32%);
    background: linear-gradient(162deg, rgb(255 255 255 / 6%) 1.22%, rgb(0 51 154 / 30%) 100%);
    box-shadow: -0.05rem -0.05rem 0.12rem 0 rgb(0 59 143 / 68%) inset;
    backdrop-filter: blur(1.465rem);

    &::before {
      background: #6daaff;
    }

    .tier-name {
      background: linear-gradient(270deg, #eef6ff 0%, #4881b3 144.79%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }
}

.tier-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  padding: 0 0.2rem;
  border-radius: 0.16rem;
}

.tier-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 0.2rem;

  .tier-name {
    color: #fff;
    font-size: 0.3rem;
    font-weight: 800;
    font-style: normal;
    line-height: 1.2;
    letter-spacing: -0.0009rem;
  }
}

.divider {
  height: 1px;
  background: rgb(255 255 255 / 15%);
  margin-bottom: 0.35rem;
}

.tier-body {
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  font-size: 0.14rem;

  .label {
    color: rgb(255 255 255 / 50%);
    font-size: 0.12rem;
    font-weight: 300;
    text-align: left;
    font-style: normal;
    line-height: 1.2;
    text-transform: capitalize;
  }

  .value {
    color: #fff;
    font-size: 0.16rem;
    font-weight: 500;
    text-align: left;
    font-style: normal;
    line-height: 1.2;
    text-transform: capitalize;
  }
}

@media (width <= 1200px) {
  .tiers-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.2rem;
    display: grid;
    justify-items: center;
  }

  .tier-card {
    width: 100%;
  }
}

@media (width <= 768px) {
  .tiers-grid {
    grid-template-columns: 1fr;
  }
}
</style>
