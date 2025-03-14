<template>
  <div class="trader-testimonials">
    <h2 class="section-title">What our Traders are saying {{ currentIndex }}</h2>
    <div class="testimonials-slider" ref="sliderRef">
      <div
        v-for="(trader, index) in videoData"
        :key="index"
        class="testimonial-card"
        :class="{ active: currentIndex === index }"
        @click="setActiveCard(index)"
        ref="cardRefs"
      >
        <div class="video-preview" :style="{ backgroundImage: `url(${trader.picUrl})` }">
          <img src="@/assets/images/home/home-video-start@2x.png" class="play-icon" />
        </div>
        <div class="trader-info">
          <div class="name-country">
            <span class="name">{{ trader.name }}</span>
            <img
              v-if="trader.countryCode"
              :src="`https://flagcdn.com/w20/${trader.countryCode.toLowerCase()}.png`"
              class="country-flag"
              :alt="trader.countryCode"
            />
          </div>
          <span class="payout"
            >Payout ${{ getPayoutByName(trader.name)?.toLocaleString() || '0' }}</span
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import { useHomeDataStore } from '@/stores/home-data'

defineOptions({
  name: 'TraderTestimonials'
})

const homeDataStore = useHomeDataStore()
const videoData = computed(() => homeDataStore.homeData?.videoData || [])
const payoutData = computed(() => homeDataStore.homeData?.payoutData || [])

// 根据名字获取payout信息
const getPayoutByName = name => {
  return payoutData.value.find(item => item.name.trim() === name.trim())?.payout
}

const currentIndex = ref(1) // 默认中间卡片为活跃状态
const sliderRef = ref(null)
const cardRefs = ref([])

// 设置活跃卡片并滚动到中间
const setActiveCard = index => {
  currentIndex.value = index
  scrollToCard(index)
}

// 滚动到指定卡片
const scrollToCard = index => {
  if (!cardRefs.value.length) return

  const card = cardRefs.value[index]
  if (!card || !sliderRef.value) return

  // 计算需要滚动的位置，使卡片居中
  const cardRect = card.getBoundingClientRect()
  const sliderRect = sliderRef.value.getBoundingClientRect()

  const scrollLeft = card.offsetLeft - sliderRect.width / 2 + cardRect.width / 2
  sliderRef.value.scrollTo({
    left: scrollLeft,
    behavior: 'smooth'
  })
}

// 处理滚动事件
const handleScroll = () => {
  if (!sliderRef.value || !cardRefs.value.length) return

  const scrollLeft = sliderRef.value.scrollLeft
  const cardWidth = 170 // 卡片宽度（包含gap）

  // 计算当前显示的卡片索引
  const index = Math.round(scrollLeft / cardWidth)
  if (index >= 0 && index < cardRefs.value.length) {
    currentIndex.value = index
  }
}

// 初始化滚动到中间位置
onMounted(() => {
  // 设置一个延时，确保数据加载完成
  setTimeout(() => {
    if (videoData.value.length) {
      currentIndex.value = 1
      scrollToCard(1)
      sliderRef.value?.addEventListener('scroll', handleScroll)
    }
  }, 100)
})

onBeforeUnmount(() => {
  sliderRef.value?.removeEventListener('scroll', handleScroll)
})
</script>

<style lang="scss" scoped>
.trader-testimonials {
  padding: 24px 16px;

  .section-title {
    color: #fff;
    font-family: $font-family-semibold;
    font-size: 20px;
    margin-bottom: 16px;
  }

  .testimonials-slider {
    position: relative;
    display: flex;
    align-items: center;
    margin: 0 -16px;
    padding: 0 16px;
    overflow-x: auto;
    gap: 12px;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;

    /* 隐藏滚动条 */
    &::-webkit-scrollbar {
      display: none;
    }

    .testimonial-card {
      position: relative;
      flex: 0 0 140px;
      width: 140px;
      height: 170px;
      border-radius: 12px;
      overflow: hidden;
      background: rgb(255 255 255 / 10%);
      scroll-snap-align: center;
      transition: all 0.3s ease;
      transform-origin: center;

      &.active {
        height: 190px;
      }

      .video-preview {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        background-color: rgb(0 0 0 / 20%);
        background-size: cover;
        background-position: center;
        transition: height 0.3s ease;

        &::before {
          position: absolute;
          inset: 0;
          background: rgb(0 0 0 / 30%);
          content: '';
        }

        .play-icon {
          position: relative;
          z-index: 1;
          width: 48px;
          height: 48px;
        }
      }

      .trader-info {
        position: absolute;
        right: 0;
        bottom: 0;
        left: 0;
        padding: 12px;

        .name-country {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 4px;
        }

        .name {
          color: #fff;
          font-size: 16px;
        }

        .country-flag {
          width: 20px;
          height: auto;
        }

        .payout {
          color: $primary-color;
          font-size: 14px;
        }
      }
    }
  }
}
</style>
