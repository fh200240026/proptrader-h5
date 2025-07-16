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
      :initial="{ opacity: 0 }"
      :in-view="{ opacity: 1, transition: { duration: 0.5, delay: 0.2, stagger: 0.1 } }"
    >
      <div v-for="tier in tiers" :key="tier.key" :class="['tier-card', tier.key]">
        <!-- :style="{ backgroundImage: `url(${tier.bg})` }" -->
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
      </div>
    </motion.div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { motion } from 'motion-v'
// import bronzeIcon from '@/assets/images/affiliate/bronze.png'
// import silverIcon from '@/assets/images/affiliate/silver.png'
// import goldIcon from '@/assets/images/affiliate/gold.png'
// import platinumIcon from '@/assets/images/affiliate/platinum.png'

import bgBronze from '@/assets/images/affiliate/card-background-bronze.png'
import bgSilver from '@/assets/images/affiliate/card-background-silver.png'
import bgGold from '@/assets/images/affiliate/card-background-gold.png'
import bgPlatinum from '@/assets/images/affiliate/card-background-platinum.png'

defineOptions({
  name: 'CommissionTiersSection'
})

const tiers = ref([
  {
    name: 'Bronze',
    // icon: bronzeIcon,
    bg: bgBronze,
    key: 'bronze',
    details: [
      { label: 'Commission (New Clients)', value: '8%' },
      { label: 'Commission (Existing Clients)', value: '4%' },
      { label: 'Team Bonus', value: '10%' },
      { label: 'Required Revenue', value: '$0 – $4,999' }
    ]
  },
  {
    name: 'Silver',
    // icon: silverIcon,
    bg: bgSilver,
    key: 'silver',
    details: [
      { label: 'Commission (New Clients)', value: '8%' },
      { label: 'Commission (Existing Clients)', value: '4%' },
      { label: 'Team Bonus', value: '10%' },
      { label: 'Required Revenue', value: '$0 – $4,999' }
    ]
  },
  {
    name: 'Gold',
    // icon: goldIcon,
    bg: bgGold,
    key: 'gold',
    details: [
      { label: 'Commission (New Clients)', value: '8%' },
      { label: 'Commission (Existing Clients)', value: '4%' },
      { label: 'Team Bonus', value: '10%' },
      { label: 'Required Revenue', value: '$0 – $4,999' }
    ]
  },
  {
    name: 'Platinum',
    // icon: platinumIcon,
    bg: bgPlatinum,
    key: 'platinum',
    details: [
      { label: 'Commission (New Clients)', value: '8%' },
      { label: 'Commission (Existing Clients)', value: '4%' },
      { label: 'Team Bonus', value: '10%' },
      { label: 'Required Revenue', value: '$0 – $4,999' }
    ]
  }
])
</script>

<style lang="scss" scoped>
.commission-tiers-section {
  position: relative;
  padding: 1rem 0;
  text-align: center;

  //   overflow: hidden;

  &::before {
    position: absolute;
    bottom: -0.5rem;
    left: 50%;
    z-index: 0;
    width: 14.4rem;
    height: 2.274rem;
    background: url('@/assets/images/affiliate/commission-tiers-bottom-background.png') no-repeat
      center bottom;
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
  width: 2.75rem;
  height: 4.46rem;
  flex-shrink: 0;
  border-radius: 0.16rem;
  overflow: hidden;

  // background-size: contain;
  // background-position: center;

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
  height: 100%;
  padding: 0.4rem 0.3rem;
  border-radius: 0.16rem;
}

.tier-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 1.4rem;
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
  margin-bottom: 0.2rem;
}

.tier-body {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding-bottom: 0.1rem;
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
    line-height: normal;
    text-transform: capitalize;
  }

  .value {
    color: #fff;
    font-size: 0.16rem;
    font-weight: 500;
    text-align: left;
    font-style: normal;
    line-height: normal;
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
