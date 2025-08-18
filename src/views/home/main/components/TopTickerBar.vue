<template>
  <div v-if="banners.length" class="top-ticker-bar">
    <Swiper
      class="ticker-swiper"
      :modules="[Autoplay]"
      direction="vertical"
      :slides-per-view="1"
      :loop="banners.length > 1"
      :autoplay="{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }"
      :speed="500"
    >
      <SwiperSlide v-for="(item, idx) in banners" :key="idx">
        <div class="ticker-content" @click="goDetail(item.promotionsId)">
          <div class="ticker-left">
            <img
              src="@/assets/images/common/broadcast.png"
              alt="broadcast"
              class="icon-broadcast"
            />
            <span class="text">{{ item.bannerContent }}</span>
          </div>
          <div class="ticker-right">
            <span class="cta-text">{{ $t('TOP_TICKER_BAR.GET_IT') }}</span>
            <img src="@/assets/images/common/arrow-right.png" alt="arrow" class="icon-arrow" />
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </div>
  <div v-else class="top-banner-placeholder" />
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { getEventListApi } from '@/server/api/event-list'
import { ROUTES } from '@/constants/routes'
import { trackType3 } from '@/server/api/save-event-tracking-log'

defineOptions({
  name: 'TopTickerBar'
})

const router = useRouter()
const rawEvents = ref([])

// 获取并整理数据：只保留有 bannerContent 的活动，并按 weight 从大到小排序
const banners = computed(() => {
  const list = Array.isArray(rawEvents.value) ? rawEvents.value : []
  return list
    .filter(item => (item.bannerContent || '').trim().length > 0)
    .sort((a, b) => Number(b.weight || 0) - Number(a.weight || 0))
})

const goDetail = id => {
  // 添加顶部轮播横幅点击埋点
  trackType3._trackBannerCarousel(id)

  router.push({ name: ROUTES.PROMOTION_DETAIL, params: { id } })
}

onMounted(async () => {
  try {
    const res = await getEventListApi({ page: 1, limit: 100 })
    rawEvents.value = Array.isArray(res?.data) ? res.data : []
  } catch (e) {
    rawEvents.value = []
  }
})
</script>

<style lang="scss" scoped>
.top-ticker-bar {
  position: fixed;
  top: 40px; // 适配移动端header高度
  left: 0;
  z-index: 20;
  display: flex;
  justify-content: center;
  width: 100%;
  overflow: hidden;
  background: linear-gradient(90deg, #658ad4 0%, #75a3ff 51.11%, #6128e5 100%);
  font-family: Poppins;
  margin-top: calc(env(safe-area-inset-top));
  margin-top: calc(constant(safe-area-inset-top));

  * {
    font-family: Poppins;
    line-height: normal;
  }
}

// 扫光效果（整条 hover 触发）
.top-ticker-bar::after {
  position: absolute;
  inset: 0;
  content: '';
  background: linear-gradient(
    120deg,
    rgb(255 255 255 / 0%) 0%,
    rgb(255 255 255 / 0%) 40%,
    rgb(255 255 255 / 32%) 50%,
    rgb(255 255 255 / 0%) 60%,
    rgb(255 255 255 / 0%) 100%
  );
  transform: translateX(-120%);
  pointer-events: none;
}

.top-ticker-bar:active::after {
  animation: ticker-sweep 2.4s ease-out 0s 1 both;
}

.top-banner-placeholder {
  display: none;
}

.ticker-swiper {
  width: 100%;
  height: 36px; // 移动端适配高度
}

:deep(.swiper-slide) {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.ticker-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 100%;
  padding: 0 12px; // 左右内边距
  cursor: pointer;

  &:active {
    opacity: 0.8;
  }
}

.ticker-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0; // 允许文本截断
}

.ticker-right {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0; // 防止右侧被压缩
}

.icon-broadcast {
  width: 14px;
  height: 14px;
  object-fit: contain;
  flex-shrink: 0;
}

.text {
  color: #fff;
  font-family: Poppins;
  font-size: 12px;
  font-weight: 400;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-style: normal;
  line-height: normal;
}

.cta-text {
  color: #fff;
  font-family: Poppins;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
  white-space: nowrap; // 防止换行
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.icon-arrow {
  width: 14px;
  height: 14px;
  object-fit: contain;
}

// 交互效果：点击整体发光
.ticker-content:active .ticker-right {
  filter: drop-shadow(0 0 6px rgb(123 97 255 / 60%));
}

@keyframes ticker-sweep {
  from {
    transform: translateX(-120%);
  }

  to {
    transform: translateX(120%);
  }
}
</style>
