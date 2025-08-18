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
          <div class="ticker-item">
            <img
              src="@/assets/images/common/broadcast.png"
              alt="broadcast"
              class="icon-broadcast"
            />
            <span class="text">{{ item.bannerContent }}</span>
            <span class="cta">
              <span class="cta-text">{{ $t('TOP_TICKER_BAR.GET_IT') }}</span>
              <img src="@/assets/images/common/arrow-right.png" alt="arrow" class="icon-arrow" />
            </span>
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
  top: 0;
  left: 0;
  z-index: 20;
  display: flex;
  justify-content: center;
  width: 100%;
  overflow: hidden;
  background: linear-gradient(90deg, #658ad4 31.39%, #75a3ff 38.18%, #6128e5 54.98%);
  font-family: Poppins;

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

.top-ticker-bar:hover::after {
  animation: ticker-sweep 2.4s ease-out 0s 1 both;
}

.top-banner-placeholder {
  display: none;
}

.ticker-swiper {
  width: 100%;
  height: 0.42rem;
}

:deep(.swiper-slide) {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.ticker-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.ticker-item {
  display: inline-flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  height: 100%;
  background: transparent;
  line-height: 1;
  border: none;
  color: #fff;
  font-size: 14px;
  overflow: hidden;

  &:hover {
    opacity: 0.8;
  }
}

.icon-broadcast {
  width: 16px;
  height: 16px;
  object-fit: contain;
}

.text {
  flex: 1;
  color: #fff;
  font-size: 18px;
  font-weight: 400;
  text-align: center;
  margin-left: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-style: normal;
  line-height: normal;
}

.cta {
  display: inline-flex;
  align-items: center;
  color: #fff;

  .cta-text {
    font-size: 20px;
    font-weight: 500;
    text-align: center;
    margin-left: 16px;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }
}

.icon-arrow {
  width: 28px;
  height: 28px;
  margin-left: 8px;
  object-fit: contain;
}

// 交互效果：悬停整体轻微放大，cta 发光
.ticker-content:hover .ticker-item {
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

// 响应式优化
@media (width <= 1280px) {
  .top-ticker-bar {
    top: 0; // 顶部固定
  }

  .ticker-swiper {
    height: 0.4rem; // 稍微减小高度
  }

  .text {
    font-size: 0.17rem; // 减小主文本
    margin-left: 0.06rem; // 减小间距
  }

  .cta .cta-text {
    font-size: 0.18rem; // 减小CTA文本
    margin-left: 0.12rem; // 减小间距
  }

  .icon-arrow {
    width: 0.24rem;
    height: 0.24rem;
  }
}

@media (width <= 1024px) {
  .top-ticker-bar {
    top: 0;
  }

  .ticker-swiper {
    height: 0.38rem;
  }

  .text {
    font-size: 0.16rem;
    margin-left: 0.06rem;
  }

  .cta .cta-text {
    font-size: 0.17rem;
    margin-left: 0.1rem;
  }

  .icon-broadcast {
    width: 0.14rem;
    height: 0.14rem;
  }

  .icon-arrow {
    width: 0.22rem;
    height: 0.22rem;
    margin-left: 0.06rem;
  }
}

@media (width <= 640px) {
  .top-ticker-bar {
    top: 0;
  }

  .ticker-swiper {
    height: 0.36rem;
  }

  .ticker-item {
    gap: 0.06rem; // 减小间距
    padding: 0 0.08rem; // 添加左右内边距防止文字贴边
  }

  .text {
    font-size: 0.15rem;
    margin-left: 0.04rem;
    max-width: 60%; // 限制文本宽度，为CTA留出空间
  }

  .cta {
    flex-shrink: 0; // 防止CTA被压缩

    .cta-text {
      font-size: 0.16rem;
      margin-left: 0.08rem;
    }
  }

  .icon-broadcast {
    width: 0.12rem;
    height: 0.12rem;
  }

  .icon-arrow {
    width: 0.2rem;
    height: 0.2rem;
    margin-left: 0.04rem;
  }
}

@media (width <= 480px) {
  .top-ticker-bar {
    top: 0;
  }

  .ticker-swiper {
    height: 0.34rem;
  }

  .ticker-item {
    gap: 0.04rem;
    padding: 0 0.06rem; // 减小内边距
  }

  .text {
    font-size: 0.14rem;
    margin-left: 0.04rem;
    max-width: 55%; // 进一步限制文本宽度
  }

  .cta {
    flex-shrink: 0;

    .cta-text {
      font-size: 0.15rem;
      margin-left: 0.06rem;
    }
  }

  .icon-broadcast {
    width: 0.1rem;
    height: 0.1rem;
  }

  .icon-arrow {
    width: 0.18rem;
    height: 0.18rem;
    margin-left: 0.04rem;
  }
}

@media (width <= 376px) {
  .top-ticker-bar {
    top: 0;
  }

  .ticker-swiper {
    height: 0.32rem;
  }

  .ticker-item {
    gap: 0.04rem;
  }

  .text {
    font-size: 0.13rem;
    margin-left: 0.04rem;
  }

  .cta .cta-text {
    font-size: 0.14rem;
    margin-left: 0.06rem;
  }

  .icon-broadcast {
    width: 0.1rem;
    height: 0.1rem;
  }

  .icon-arrow {
    width: 0.16rem;
    height: 0.16rem;
    margin-left: 0.04rem;
  }
}
</style>
