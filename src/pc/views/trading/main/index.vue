<template>
  <div class="trading-main">
    <TradingBanner
      title="Trading Challenges Overview"
      description="Choose from our comprehensive range of evaluation programs designed to help you become a funded trader. Find the perfect challenge that matches your trading style and experience level."
    />

    <motion.div
      class="content-section"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.8, delay: 0.3 }"
    >
      <div class="container">
        <motion.h2
          class="section-title"
          :initial="{ opacity: 0, y: 30 }"
          :in-view="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: 0.4 }"
        >
          Our Challenge Programs
        </motion.h2>

        <div class="challenges-grid">
          <motion.div
            class="challenge-card"
            v-for="(challenge, index) in challenges"
            :key="challenge.type"
            :initial="{ opacity: 0, y: 30 }"
            :in-view="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.6, delay: 0.5 + index * 0.1 }"
            @click="navigateToChallenge(challenge.route)"
          >
            <div class="challenge-header">
              <div class="challenge-icon" :class="challenge.iconClass">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path :d="challenge.icon" />
                </svg>
              </div>
              <div class="challenge-badge" :class="challenge.badgeClass">
                {{ challenge.badge }}
              </div>
            </div>

            <div class="challenge-content">
              <h3 class="challenge-title">{{ challenge.title }}</h3>
              <p class="challenge-description">{{ challenge.description }}</p>

              <div class="challenge-highlights">
                <div
                  class="highlight-item"
                  v-for="highlight in challenge.highlights"
                  :key="highlight"
                >
                  <svg class="check-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  {{ highlight }}
                </div>
              </div>
            </div>

            <div class="challenge-cta">
              <span class="cta-text">Learn More</span>
              <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M7 17l10-10M17 7H7" />
              </svg>
            </div>
          </motion.div>
        </div>

        <motion.div
          class="overview-stats"
          :initial="{ opacity: 0, y: 30 }"
          :in-view="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: 0.8 }"
        >
          <h3 class="stats-title">Why Trade With Us?</h3>
          <div class="stats-grid">
            <div class="stat-item" v-for="stat in stats" :key="stat.label">
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-label">{{ stat.label }}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  </div>
</template>

<script setup>
import { motion } from 'motion-v'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import TradingBanner from '../components/TradingBanner.vue'

defineOptions({
  name: 'TradingMain'
})

const router = useRouter()

const challenges = [
  {
    type: 'two-step',
    title: '2-Step Challenge',
    description:
      'Our most popular evaluation program with two phases to prove your trading consistency.',
    badge: 'POPULAR',
    badgeClass: 'popular',
    iconClass: 'two-step',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    route: ROUTES.PC.TRADING_TWO_STEP,
    highlights: [
      '8% profit target in Phase 1',
      '5% profit target in Phase 2',
      'No time limits',
      'Up to 90% profit share'
    ]
  },
  {
    type: 'one-step',
    title: '1-Step Challenge',
    description:
      'Fast-track your way to funding with a single evaluation phase and higher profit targets.',
    badge: 'FAST TRACK',
    badgeClass: 'fast-track',
    iconClass: 'one-step',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    route: ROUTES.PC.TRADING_ONE_STEP,
    highlights: [
      '10% profit target',
      'Single evaluation phase',
      'Faster path to funding',
      'Same risk parameters'
    ]
  },
  {
    type: 'instant',
    title: 'Instant Funding',
    description: 'Get immediate access to trading capital without any evaluation period.',
    badge: 'INSTANT',
    badgeClass: 'instant',
    iconClass: 'instant',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    route: ROUTES.PC.TRADING_INSTANT,
    highlights: [
      'No evaluation required',
      'Immediate capital access',
      'Real money trading',
      'Stricter risk management'
    ]
  },
  {
    type: 'climber',
    title: 'Climber Challenge',
    description: 'Progressive multi-stage challenge that scales from small to large accounts.',
    badge: 'PROGRESSIVE',
    badgeClass: 'progressive',
    iconClass: 'climber',
    icon: 'M7 11l5-5m0 0l5 5m-5-5v12',
    route: ROUTES.PC.TRADING_CLIMBER,
    highlights: [
      'Start with smaller accounts',
      'Progressive scaling',
      'Lower entry barriers',
      'Skill development focused'
    ]
  }
]

const stats = [
  { value: '90%', label: 'Profit Share' },
  { value: '$500M+', label: 'Capital Available' },
  { value: '24/7', label: 'Support' },
  { value: '50+', label: 'Trading Instruments' }
]

const navigateToChallenge = route => {
  router.push({ name: route })
}
</script>

<style lang="scss" scoped>
.trading-main {
  background: linear-gradient(180deg, #030610 0%, #0a0f1e 100%);
  color: #fff;
}

.content-section {
  padding: 0.8rem 0;

  .container {
    max-width: 11.6rem;
    margin: 0 auto;
    padding: 0 0.24rem;
  }
}

.section-title {
  background: linear-gradient(91deg, #fff 0%, #93b7ff 51.88%, #fff 80.47%);
  font-size: 0.36rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 0.6rem;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.challenges-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(3rem, 1fr));
  gap: 0.3rem;
  margin-bottom: 0.8rem;
}

.challenge-card {
  position: relative;
  padding: 0.24rem;
  background: linear-gradient(
    180deg,
    rgb(147 157 255 / 8%) 0%,
    rgb(204 228 255 / 2%) 59.38%,
    rgb(147 157 255 / 8%) 100%
  );
  border: 1px solid rgb(255 255 255 / 10%);
  border-radius: 0.16rem;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-0.02rem);
    border-color: rgb(59 118 236 / 30%);
    box-shadow: 0 0.08rem 0.32rem rgb(59 118 236 / 15%);
  }

  &::before {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: 0.02rem;
    background: linear-gradient(90deg, transparent 0%, rgb(59 118 236 / 50%) 50%, transparent 100%);
    content: '';
  }

  .challenge-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.16rem;

    .challenge-icon {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 0.32rem;
      height: 0.32rem;
      border-radius: 50%;

      &.two-step {
        background: linear-gradient(135deg, #4caf50, #81c784);
      }

      &.one-step {
        background: linear-gradient(135deg, #2196f3, #64b5f6);
      }

      &.instant {
        background: linear-gradient(135deg, #ff9800, #ffb74d);
      }

      &.climber {
        background: linear-gradient(135deg, #9c27b0, #ba68c8);
      }

      svg {
        width: 0.16rem;
        height: 0.16rem;
        color: #fff;
        stroke-width: 2;
      }
    }

    .challenge-badge {
      padding: 0.04rem 0.08rem;
      border-radius: 0.04rem;
      font-size: 0.08rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.02rem;

      &.popular {
        background: rgb(76 175 80 / 20%);
        color: #4caf50;
        border: 1px solid rgb(76 175 80 / 30%);
      }

      &.fast-track {
        background: rgb(33 150 243 / 20%);
        color: #2196f3;
        border: 1px solid rgb(33 150 243 / 30%);
      }

      &.instant {
        background: rgb(255 152 0 / 20%);
        color: #ff9800;
        border: 1px solid rgb(255 152 0 / 30%);
      }

      &.progressive {
        background: rgb(156 39 176 / 20%);
        color: #9c27b0;
        border: 1px solid rgb(156 39 176 / 30%);
      }
    }
  }

  .challenge-content {
    margin-bottom: 0.16rem;

    .challenge-title {
      color: #fff;
      font-size: 0.18rem;
      font-weight: 600;
      margin-bottom: 0.08rem;
    }

    .challenge-description {
      color: rgb(255 255 255 / 80%);
      font-size: 0.12rem;
      line-height: 1.4;
      margin-bottom: 0.12rem;
    }

    .challenge-highlights {
      display: flex;
      flex-direction: column;
      gap: 0.06rem;

      .highlight-item {
        display: flex;
        align-items: center;
        color: rgb(255 255 255 / 70%);
        font-size: 0.1rem;
        gap: 0.06rem;

        .check-icon {
          width: 0.12rem;
          height: 0.12rem;
          color: #3b76ec;
          flex-shrink: 0;
        }
      }
    }
  }

  .challenge-cta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 0.12rem;
    border-top: 1px solid rgb(255 255 255 / 10%);

    .cta-text {
      color: #3b76ec;
      font-size: 0.12rem;
      font-weight: 600;
    }

    .arrow-icon {
      width: 0.16rem;
      height: 0.16rem;
      color: #3b76ec;
      stroke-width: 2;
      transition: transform 0.3s ease;
    }
  }

  &:hover .challenge-cta .arrow-icon {
    transform: translate(0.02rem, -0.02rem);
  }
}

.overview-stats {
  padding: 0.4rem 0;
  background: linear-gradient(
    180deg,
    rgb(147 157 255 / 5%) 0%,
    rgb(204 228 255 / 1%) 59.38%,
    rgb(147 157 255 / 5%) 100%
  );
  text-align: center;
  border-radius: 0.16rem;
  border: 1px solid rgb(255 255 255 / 5%);

  .stats-title {
    color: #fff;
    font-size: 0.24rem;
    font-weight: 700;
    margin-bottom: 0.3rem;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(1.5rem, 1fr));
    gap: 0.2rem;
  }

  .stat-item {
    text-align: center;

    .stat-value {
      color: #3b76ec;
      font-size: 0.24rem;
      font-weight: 700;
      margin-bottom: 0.04rem;
    }

    .stat-label {
      color: rgb(255 255 255 / 70%);
      font-size: 0.12rem;
    }
  }
}

// 移动端适配
@media (width <= 768px) {
  .content-section .container {
    padding: 0 0.16rem;
  }

  .section-title {
    font-size: 0.28rem;
    margin-bottom: 0.4rem;
  }

  .challenges-grid {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }

  .challenge-card {
    padding: 0.2rem;
  }

  .overview-stats {
    padding: 0.3rem 0.2rem;

    .stats-title {
      font-size: 0.2rem;
    }

    .stats-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 0.16rem;
    }

    .stat-item .stat-value {
      font-size: 0.2rem;
    }
  }
}
</style>
