<template>
  <section class="platform-section">
    <div class="section-header">
      <motion.h2
        class="section-title"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
      >
        Main Highlights
      </motion.h2>
      <motion.p
        class="section-subtitle"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
      >
        Use V Proptrader To Help You Trade Successfully And Achieve Maximum Returns
      </motion.p>
    </div>

    <motion.div
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }"
    >
      <div class="highlights-tabs">
        <div
          v-for="tab in tabs"
          :key="tab.id"
          :ref="el => (tabRefs[tab.id] = el)"
          :class="['tab-item', { 'tab-item--active': activeTab === tab.id }]"
          @click="activeTab = tab.id"
          @mouseenter="activeTab = tab.id"
        >
          <img :src="tab.icon" :alt="tab.label" class="tab-icon" />
          <span class="tab-label">{{ tab.label }}</span>
        </div>
      </div>

      <div class="tab-content-wrapper">
        <div class="tab-content-arrow" :style="arrowStyle" />
        <div class="tab-content">
          <Transition name="fade" mode="out-in">
            <div :key="activeTab" class="content-inner">
              <div
                v-if="activeTab === 'supporting-platform'"
                class="supporting-platforms"
                data-tab="supporting-platform"
              >
                <h3 class="content-title">{{ currentTabContent.label }}</h3>
                <div class="platform-content">
                  <div class="platform-text">
                    <p class="platform-description">
                      {{ currentTabContent.description }}
                    </p>
                  </div>
                  <div class="platform-logos">
                    <div
                      v-for="platform in supportingPlatforms"
                      :key="platform.id"
                      class="platform-item"
                    >
                      <div class="platform-logo-container">
                        <img :src="platform.logo" :alt="platform.name" class="platform-logo" />
                      </div>
                      <span class="platform-name">{{ platform.name }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-else-if="activeTab === 'lowest-point'"
                class="supporting-platforms"
                data-tab="lowest-point"
              >
                <h3 class="content-title">{{ currentTabContent.label }}</h3>
                <div class="platform-content">
                  <div class="platform-text">
                    <p class="platform-description">
                      {{ currentTabContent.description }}
                    </p>
                  </div>
                  <div class="platform-logos">
                    <div v-for="product in tradingProducts" :key="product.id" class="platform-item">
                      <div class="platform-logo-container">
                        <img :src="product.logo" :alt="product.name" class="platform-logo" />
                      </div>
                      <span class="platform-name">{{ product.name }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-else-if="activeTab === '0-pips'"
                class="supporting-platforms"
                data-tab="0-pips"
              >
                <h3 class="content-title">{{ currentTabContent.label }}</h3>
                <div class="platform-content">
                  <div class="platform-text">
                    <p class="platform-description">
                      {{ currentTabContent.description }}
                    </p>
                  </div>
                  <div class="platform-logos">
                    <div v-for="feature in pipsFeatures" :key="feature.id" class="platform-item">
                      <div class="platform-logo-container">
                        <img :src="feature.logo" :alt="feature.name" class="platform-logo" />
                      </div>
                      <span class="platform-name">{{ feature.name }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-else-if="activeTab === 'resttable-challenge'"
                class="supporting-platforms"
                data-tab="resttable-challenge"
              >
                <h3 class="content-title">{{ currentTabContent.label }}</h3>
                <div class="platform-content">
                  <div class="platform-text">
                    <p class="platform-description">
                      {{ currentTabContent.description }}
                    </p>
                  </div>
                  <div class="platform-logos">
                    <div
                      v-for="feature in challengeFeatures"
                      :key="feature.id"
                      class="platform-item"
                    >
                      <div class="platform-logo-container">
                        <img :src="feature.logo" :alt="feature.name" class="platform-logo" />
                      </div>
                      <span class="platform-name">{{ feature.name }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-else-if="activeTab === 'climber-plan'"
                class="supporting-platforms"
                data-tab="climber-plan"
              >
                <h3 class="content-title">{{ currentTabContent.label }}</h3>
                <div class="platform-content">
                  <div class="platform-text">
                    <p class="platform-description">
                      {{ currentTabContent.description }}
                    </p>
                  </div>
                  <div class="platform-logos">
                    <div v-for="feature in climberFeatures" :key="feature.id" class="platform-item">
                      <div class="platform-logo-container">
                        <img :src="feature.logo" :alt="feature.name" class="platform-logo" />
                      </div>
                      <span class="platform-name">{{ feature.name }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="placeholder-content">
                <h3 class="content-title">{{ currentTabContent.label }}</h3>
                <p>{{ currentTabContent.description }}</p>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </motion.div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch, nextTick, computed } from 'vue'
import { motion } from 'motion-v'

// Icons for tabs - NOTE: Assumes images are in the specified path
import platformIcon1 from '@/assets/images/home/platform-icon_1.png'
import platformIcon2 from '@/assets/images/home/platform-icon_2.png'
import platformIcon3 from '@/assets/images/home/platform-icon_3.png'
import platformIcon4 from '@/assets/images/home/platform-icon_4.png'
import platformIcon5 from '@/assets/images/home/platform-icon_5.png'

// Logos for supporting platforms
import supportingPlatform1 from '@/assets/images/home/supporting-platform_1.png'
import supportingPlatform2 from '@/assets/images/home/supporting-platform_2.png'
import supportingPlatform3 from '@/assets/images/home/supporting-platform_3.png'
import supportingPlatform4 from '@/assets/images/home/supporting-platform_4.png'
import supportingPlatform5 from '@/assets/images/home/supporting-platform_5.png'

// Icons for trading products
import tradingProduct1 from '@/assets/images/home/platform-icon-2_1.png'
import tradingProduct2 from '@/assets/images/home/platform-icon-2_2.png'
import tradingProduct3 from '@/assets/images/home/platform-icon-2_3.png'
import tradingProduct4 from '@/assets/images/home/platform-icon-2_4.png'
import tradingProduct5 from '@/assets/images/home/platform-icon-2_5.png'

// Icons for pips features
import pipsFeature1 from '@/assets/images/home/platform-icon-3_1.png'
import pipsFeature2 from '@/assets/images/home/platform-icon-3_2.png'
import pipsFeature3 from '@/assets/images/home/platform-icon-3_3.png'

// Icons for resettable challenge features
import challengeFeature1 from '@/assets/images/home/platform-icon-4_1.png'
import challengeFeature2 from '@/assets/images/home/platform-icon-4_2.png'

// Icons for climber plan features
import climberFeature1 from '@/assets/images/home/platform-icon-5_1.png'
import climberFeature2 from '@/assets/images/home/platform-icon-5_2.png'

defineOptions({
  name: 'PlatformSection'
})

const activeTab = ref('supporting-platform')
const tabRefs = ref({})
const arrowStyle = ref({ opacity: 0 })
const tabs = ref([
  {
    id: 'supporting-platform',
    label: 'Recomend Platform',
    icon: platformIcon1,
    description:
      'We sincerely look forward to our users being able to trade steadily on excellent platforms, and we recommend that they use these most popular trading platforms for their trading.'
  },
  {
    id: 'lowest-point',
    label: 'Over 1,000 Products',
    icon: platformIcon2,
    description:
      'We provide traders with access to over 1,000 globally recognized trading instruments—including forex, gold, cryptocurrencies, indices, and stocks—designed to showcase and enhance your trading abilities.'
  },
  {
    id: '0-pips',
    label: '0.0 Pips',
    icon: platformIcon3,
    description:
      'To fully showcase your trading skills, we offer highly competitive spreads—directly sourced from top-tier liquidity providers—with commissions as low as $3.'
  },
  {
    id: 'resttable-challenge',
    label: 'Resettable Challenge',
    icon: platformIcon4,
    description:
      "We understand that market volatility and unexpected mistakes are part of every trader's journey. That's why we offer a flexible account reset option during the challenge phase—even if you breach the rules. Our goal is to support your growth, not punish your setbacks."
  },
  {
    id: 'climber-plan',
    label: 'Climber Plan',
    icon: platformIcon5,
    description:
      "Designed to support your progress, the climber account gives you access to the first step of the challenge at the lowest cost. If you don't succeed on the first try, you won't be charged for the second step—giving you the freedom to climb at your own pace."
  }
])

const supportingPlatforms = ref([
  { id: 5, name: 'MT5', logo: supportingPlatform5 },
  { id: 2, name: 'Match-Trade', logo: supportingPlatform2 },
  { id: 1, name: 'Forex 7', logo: supportingPlatform1 },
  { id: 3, name: 'TradingView', logo: supportingPlatform3 },
  { id: 4, name: 'CTrader', logo: supportingPlatform4 }
])

const tradingProducts = ref([
  { id: 1, name: 'Forex 7', logo: tradingProduct1 },
  { id: 2, name: 'Crypto', logo: tradingProduct2 },
  { id: 3, name: 'Precious Metals', logo: tradingProduct3 },
  { id: 4, name: 'Indices', logo: tradingProduct4 },
  { id: 5, name: 'Shares', logo: tradingProduct5 }
])

const pipsFeatures = ref([
  { id: 1, name: 'Trading Skills', logo: pipsFeature1 },
  { id: 2, name: 'Highly Competitive Spreads', logo: pipsFeature2 },
  { id: 3, name: 'Commissions', logo: pipsFeature3 }
])

const challengeFeatures = ref([
  { id: 1, name: 'Flexible Account Reset', logo: challengeFeature1 },
  { id: 2, name: 'Growth', logo: challengeFeature2 }
])

const climberFeatures = ref([
  { id: 1, name: 'Climber', logo: climberFeature1 },
  { id: 2, name: 'Step', logo: climberFeature2 }
])

const updateArrowPosition = () => {
  const activeEl = tabRefs.value[activeTab.value]
  if (activeEl) {
    const left = activeEl.offsetLeft + activeEl.offsetWidth / 2
    arrowStyle.value = {
      left: `${left}px`,
      opacity: 1
    }
  }
}

const currentTabContent = computed(() => {
  const tab = tabs.value.find(t => t.id === activeTab.value)
  return {
    label: tab?.label || '',
    description: tab?.description || ''
  }
})

onMounted(() => {
  // Wait for initial animations to finish before calculating position
  setTimeout(updateArrowPosition, 600)
})

watch(activeTab, () => {
  nextTick(updateArrowPosition)
})
</script>

<style lang="scss" scoped>
$content-bg: rgb(255 255 255 / 4%);

.platform-section {
  position: relative;
  margin: 1rem auto;
  color: #fff;
  text-align: center;
  max-width: 11.6rem;

  &::before {
    content: '';
    position: absolute;
    top: 1.8rem;
    left: -50%;
    width: 11.858rem;
    height: 2.522rem;
    transform: rotate(25.843deg);
    flex-shrink: 0;
    border-radius: 1.1858rem;
    background: radial-gradient(
      45.68% 76.16% at 86.49% 50.66%,
      rgb(31 49 153 / 28%) 0%,
      rgb(75 120 255 / 28%) 78.42%,
      rgb(255 255 255 / 28%) 100%
    );
    filter: blur(0.9547rem);
  }
}

.section-header {
  margin-bottom: 0.6rem;
}

.section-title {
  margin-bottom: 0.16rem;
}

.section-subtitle {
  margin: 0 auto;
}

.highlights-tabs {
  display: flex;
  justify-content: space-around;
  margin-bottom: 0.4rem;
}

.tab-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.24rem;
  cursor: pointer;
  padding-bottom: 0.16rem;
  border-bottom: 0.02rem solid transparent;
  transition: all 0.3s ease;
  flex: 1;

  &--active {
    // border-bottom-color: #3b82f6;
    color: #3b82f6;
  }
}

.tab-icon {
  width: 1rem;
  height: 1rem;
  object-fit: contain;
}

.tab-label {
  font-size: 0.16rem;
  font-weight: 500;
}

.tab-content-wrapper {
  position: relative;
  margin-top: 0.2rem;
}

.tab-content-arrow {
  position: absolute;
  top: 0.01rem;
  left: 50%;
  z-index: 1000;
  width: 0;
  height: 0;
  border-left: 0.11rem solid transparent;
  border-right: 0.11rem solid transparent;
  border-bottom: 0.21rem solid #2c3445;
  transform: translateX(-50%) translateY(-100%);
  transition:
    left 0.3s ease-in-out,
    opacity 0.3s ease;
  opacity: 0;

  /* 内部三角形，用于创建边框效果 */
  &::before {
    position: absolute;
    top: 0.03rem;
    left: 50%;
    z-index: -100;
    width: 0;
    height: 0;
    content: '';
    border-left: 0.09rem solid transparent;
    border-right: 0.09rem solid transparent;
    border-bottom: 0.18rem solid #1c2d49;
    transform: translateX(-50%);
  }
}

.tab-content {
  position: relative;
  border-radius: 0.2rem;
  background-color: $content-bg;
  backdrop-filter: blur(0.261rem);
  overflow: hidden;
  border: 0.01rem solid #2c3445;

  &::before {
    position: absolute;
    top: -0.83rem;
    right: 1.89rem;
    width: 1.29rem;
    height: 1.29rem;
    flex-shrink: 0;
    content: '';
    background-color: #6daaff;
    filter: blur(1.08rem);
  }
}

.content-inner {
  display: flex;
  align-items: flex-start;
  padding: 0.24rem 0.32rem;
  min-height: 1.82rem;

  > * {
    width: 100%;
    height: 100%;
  }
}

.placeholder-content {
  color: #a0a0a0;

  p {
    margin-top: 0.1rem;
  }
}

.content-title {
  color: #fff;
  font-size: 0.2rem;
  font-weight: 500;
  text-align: left;
  margin-bottom: 0.24rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.supporting-platforms .content-title {
  margin-bottom: 0.2rem;
}

.platform-content {
  display: flex;
  align-items: center;
  flex: 1;
  width: 100%;
  gap: 0.4rem;
}

@media (width <= 1200px) {
  .platform-content {
    flex-direction: column;
    gap: 0.2rem;
  }
}

.platform-text {
  display: flex;
  align-items: center;
  flex: 1;
  text-align: left;
  padding-right: 0.2rem;
}

.platform-description {
  margin: 0;
  color: #fff;
  font-family: Poppins;
  font-size: 0.16rem;
  font-weight: 400;
  font-style: normal;
  line-height: normal;
}

.platform-logos {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.4rem;
  min-height: 0.8rem;
}

.platform-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.08rem;
}

.platform-logo-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 0.8rem; /* 固定容器高度 */
}

.platform-logo {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
}

/* 第一个容器（Supporting Platform）的特殊样式 */
.supporting-platforms[data-tab='supporting-platform'] {
  .platform-logo {
    height: 0.45rem;
  }

  .platform-item:nth-child(1) .platform-logo {
    height: 0.55rem;
  }

  .platform-item:nth-child(2) .platform-logo {
    height: 0.8rem;
  }

  .platform-item:nth-child(3) .platform-logo {
    height: 0.7rem;
  }

  .platform-item:nth-child(4) .platform-logo {
    height: 0.4rem;
  }

  .platform-item:nth-child(5) .platform-logo {
    height: 0.58rem;
  }
}

.platform-name {
  color: #fff;
  font-size: 0.12rem;
  font-weight: 400;
  text-align: center;
  white-space: nowrap;
}

.supporting-platforms {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
}

/* Transition styles */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
