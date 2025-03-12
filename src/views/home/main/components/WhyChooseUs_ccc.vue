<template>
  <div class="why-choose-us">
    <h2 class="section-title">Why Choose Vebson?</h2>
    <div class="stats-container">
      <div class="stats-scroll">
        <div class="stats-row" ref="statsRow">
          <div class="stat-item" v-for="(item, index) in statItems" :key="index">
            <div class="icon-container">
              <img src="@/assets/images/logo/logo_white.png" :alt="item.label" class="stat-icon" />
            </div>
            <template v-if="item.type === 'rating'">
              <div class="rating">
                <span class="score">{{ item.score }}</span>
                <div class="stars">
                  <i v-for="n in 5" :key="n" class="star-icon"></i>
                </div>
              </div>
            </template>
            <template v-else>
              <div class="amount">{{ item.amount }}</div>
            </template>
            <span class="label">{{ item.label }}</span>
          </div>
          <!-- 复制前面的项目以实现无缝循环 -->
          <div
            class="stat-item"
            v-for="(item, index) in statItems.slice(0, 3)"
            :key="`repeat-${index}`"
          >
            <div class="icon-container">
              <img src="@/assets/images/logo/logo_white.png" :alt="item.label" class="stat-icon" />
            </div>
            <template v-if="item.type === 'rating'">
              <div class="rating">
                <span class="score">{{ item.score }}</span>
                <div class="stars">
                  <i v-for="n in 5" :key="n" class="star-icon"></i>
                </div>
              </div>
            </template>
            <template v-else>
              <div class="amount">{{ item.amount }}</div>
            </template>
            <span class="label">{{ item.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineOptions({
  name: 'WhyChooseUs'
})

const statItems = ref([
  {
    type: 'rating',
    score: '4.7',
    label: 'Trustpilot'
  },
  {
    type: 'amount',
    amount: '$100+ Million',
    label: 'Cumulative Revenue'
  },
  {
    type: 'amount',
    amount: '$403,335+',
    label: 'Top-Earning Trader'
  },
  {
    type: 'amount',
    amount: '$100+ Million',
    label: 'Average Payout'
  },
  {
    type: 'amount',
    amount: '195+',
    label: 'Countries Worldwide'
  },
  {
    type: 'amount',
    amount: '80%',
    label: 'High success rate'
  }
])

const statsRow = ref(null)
let animationPaused = false

onMounted(() => {
  const statsRowEl = statsRow.value
  if (!statsRowEl) return

  // 悬停暂停动画
  statsRowEl.addEventListener('mouseenter', pauseAnimation)
  statsRowEl.addEventListener('mouseleave', resumeAnimation)

  // 触摸暂停动画
  statsRowEl.addEventListener('touchstart', pauseAnimation)
  statsRowEl.addEventListener('touchend', resumeAnimation)
})

onBeforeUnmount(() => {
  const statsRowEl = statsRow.value
  if (!statsRowEl) return

  statsRowEl.removeEventListener('mouseenter', pauseAnimation)
  statsRowEl.removeEventListener('mouseleave', resumeAnimation)
  statsRowEl.removeEventListener('touchstart', pauseAnimation)
  statsRowEl.removeEventListener('touchend', resumeAnimation)
})

// 暂停和恢复动画
function pauseAnimation() {
  animationPaused = true
  if (statsRow.value) {
    statsRow.value.style.animationPlayState = 'paused'
  }
}

function resumeAnimation() {
  animationPaused = false
  if (statsRow.value) {
    statsRow.value.style.animationPlayState = 'running'
  }
}
</script>

<style lang="scss" scoped>
.why-choose-us {
  position: relative;
  z-index: 1000;
  padding: 24px 16px;
  margin-top: -145px;

  .section-title {
    color: #fff;
    font-family: $font-family-sf;
    font-size: 14px;
    font-weight: 600;
    line-height: 18px;
    text-align: center;
    margin-bottom: 16px;
  }

  .stats-container {
    position: relative;
    width: 100%;
    overflow: hidden;
    cursor: grab;

    &:active {
      cursor: grabbing;
    }
  }

  .stats-scroll {
    width: 100%;
    overflow: hidden;
  }

  .stats-row {
    display: flex;
    animation: scrollStats 30s linear infinite;

    /* 使用GPU加速 */
    transform: translate3d(0, 0, 0);
    touch-action: pan-x;
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-width: 120px;
    height: 80px;
    padding: 12px;
    margin-right: 12px;
    background: linear-gradient(148deg, #233c4c 14%, #121f2e 91%);
    text-align: center;
    box-sizing: border-box;
    border: 0.5px solid #57708f;
    border-radius: 2px;
    opacity: 1;
    flex-shrink: 0;
    user-select: none;

    .icon-container {
      margin-bottom: 4px;

      .stat-icon {
        width: 24px;
        height: 24px;
        object-fit: contain;
      }
    }

    .rating {
      .score {
        color: #fff;
        font-family: $font-family-semibold;
        font-size: 18px;
      }

      .stars {
        display: flex;
        justify-content: center;
        gap: 2px;
        margin-top: 4px;

        .star-icon {
          width: 12px;
          height: 12px;
          background: #ffd700;
        }
      }
    }

    .amount {
      color: #fff;
      font-family: $font-family-semibold;
      font-size: 18px;
      margin-bottom: 4px;
    }

    .label {
      color: rgb(255 255 255 / 60%);
      font-size: 12px;
    }
  }
}

@keyframes scrollStats {
  0% {
    transform: translateX(0);
  }

  100% {
    /* 移动距离为6个原始项目的宽度加间距 */
    transform: translateX(calc(-1 * (120px * 6 + 12px * 6)));
  }
}
</style>
