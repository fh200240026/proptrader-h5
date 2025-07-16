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
              <div v-if="activeTab === 'trading-platform'" class="supporting-platforms">
                <h3 class="content-title">Supporting Platform</h3>
                <div class="platform-logos">
                  <div
                    v-for="platform in supportingPlatforms"
                    :key="platform.id"
                    class="platform-item"
                  >
                    <img :src="platform.logo" :alt="platform.name" class="platform-logo" />
                    <span class="platform-name">{{ platform.name }}</span>
                  </div>
                </div>
              </div>
              <div v-else class="placeholder-content">
                <h3 class="content-title">{{ currentTabContent.title }}</h3>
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

defineOptions({
  name: 'PlatformSection'
})

const activeTab = ref('trading-platform')
const tabRefs = ref({})
const arrowStyle = ref({ opacity: 0 })

const tabs = ref([
  { id: 'trading-platform', label: 'Trading Platform', icon: platformIcon1 },
  { id: 'lowest-point', label: 'Lowest Point', icon: platformIcon2 },
  { id: 'trading-products-1', label: 'Trading Products', icon: platformIcon3 },
  { id: 'trading-products-2', label: 'Trading Products', icon: platformIcon4 },
  { id: 'trading-products-3', label: 'Trading Products', icon: platformIcon5 }
])

const supportingPlatforms = ref([
  { id: 1, name: 'Match Trader', logo: supportingPlatform1 },
  { id: 2, name: 'Forex', logo: supportingPlatform2 },
  { id: 3, name: 'TradingViews', logo: supportingPlatform3 },
  { id: 4, name: 'CTrader', logo: supportingPlatform4 },
  { id: 5, name: 'MT5', logo: supportingPlatform5 }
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
    title: tab?.label || '',
    description: `Content for ${tab?.label} is coming soon.`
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
  border-bottom: 2px solid transparent;
  transition: all 0.3s ease;

  &--active {
    border-bottom-color: #3b82f6;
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
  top: 0;
  left: 50%;
  z-index: 1;
  width: 0;
  height: 0;
  border-left: 0.1rem solid transparent;
  border-right: 0.1rem solid transparent;
  border-bottom: 0.2rem solid $content-bg;
  transform: translateX(-50%) translateY(-100%);
  transition:
    left 0.3s ease-in-out,
    opacity 0.3s ease;
  opacity: 0;
}

.tab-content {
  position: relative;
  border-radius: 0.2rem;
  background-color: $content-bg;
  backdrop-filter: blur(26.1px);
  overflow: hidden;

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
  align-items: center;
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
  margin-bottom: 0.32rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.platform-logos {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 0.4rem;
}

.platform-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.08rem;
}

.platform-logo {
  height: 0.45rem;
  object-fit: contain;
}

.platform-name {
  color: #fff;
  font-size: 0.12rem;
  font-weight: 400;
  text-align: center;
  white-space: nowrap;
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
