<template>
  <section v-if="shouldShowComponent" class="recent-highlights-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5 } }"
    >
      Recent <span class="highlight">Highlights</span>
    </motion.h2>

    <motion.div
      class="highlights-wrapper"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
    >
      <div v-if="loading" class="loading-wrapper">
        <div class="loading-text">Loading...</div>
      </div>
      <swiper
        v-else
        class="highlights-swiper"
        :modules="[Autoplay]"
        :slides-per-view="3.5"
        :space-between="24"
        :loop="shouldLoop"
        :loop-additional-slides="3"
        :loop-fill-group-with-blank="false"
        :autoplay="autoplayOptions"
        :speed="5000"
        :allow-touch-move="true"
        :breakpoints="{
          320: { slidesPerView: 1.2, spaceBetween: 16 },
          768: { slidesPerView: 2.5, spaceBetween: 20 },
          1024: { slidesPerView: 3.5, spaceBetween: 24 }
        }"
        ref="swiperRef"
        :key="swiperKey"
      >
        <swiper-slide v-for="highlight in highlights" :key="highlight.uniqueKey">
          <div class="highlight-card" @click="handleNewsClick(highlight)">
            <div class="card-image-wrapper">
              <img
                :src="highlight.coverUrl"
                :alt="highlight.title"
                class="card-image"
                @error="handleImageError"
              />
            </div>
            <div class="card-content">
              <div class="card-header">
                <h3 class="card-title">{{ highlight.title }}</h3>
                <button type="button" class="card-link" @click.stop="handleNewsClick(highlight)">
                  <img :src="linkButtonIcon" alt="Read more" />
                </button>
              </div>
              <span class="card-date">{{ highlight.date }}</span>
            </div>
          </div>
        </swiper-slide>
      </swiper>
    </motion.div>
  </section>
</template>

<script setup>
import { ref, onMounted, computed, nextTick, watch } from 'vue'
import { motion } from 'motion-v'
import { useRouter } from 'vue-router'
import { useNewsReleaseTitleListStore } from '@/stores/news-release-title-list'
import { ROUTES } from '@/constants/routes'
import { _formatDateStr } from '@/utils'
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
// Import Swiper styles
import 'swiper/css'

import linkButtonIcon from '@/assets/images/home/recent-hightlights-link-btn.png'
import highlight2 from '@/assets/images/home/recent-hightlights_2.png'

defineOptions({
  name: 'RecentHighlightsSection'
})

// 使用store和router
const router = useRouter()
const newsStore = useNewsReleaseTitleListStore()

// 添加 Swiper 实例引用
const swiperRef = ref(null)
// 添加 key 用于强制重新渲染
const swiperKey = ref(0)

// 数据少于3条时不需要循环滚动
const shouldLoop = computed(() => {
  const count = newsStore.newsReleaseTitleList?.length || 0
  return count >= 3
})

// 计算属性：将API数据转换为组件需要的格式
const highlights = computed(() => {
  if (!newsStore.newsReleaseTitleList || newsStore.newsReleaseTitleList.length === 0) {
    return []
  }

  const processedData = newsStore.newsReleaseTitleList.map((item, index) => ({
    newsReleaseId: item.newsReleaseId, // 保留原始的 newsReleaseId
    title: item.title,
    coverUrl: item.coverUrl, // 使用接口的 coverUrl 或默认图片
    date: item.dataTime, // 格式化日期
    originalIndex: index // 原始索引，用于生成唯一key
  }))

  // 非循环场景直接返回原始数据，不做复制
  if (!shouldLoop.value) {
    return processedData.map(item => ({
      ...item,
      uniqueKey: `${item.newsReleaseId}-0`
    }))
  }

  // 为了确保无缝循环，如果数据不够多，需要复制数据
  // 至少需要比 slidesPerView 更多的数据
  const minSlides = 12 // 确保有足够的slides进行无缝循环
  if (processedData.length < minSlides) {
    const repeatedData = []
    let copyIndex = 0
    while (repeatedData.length < minSlides) {
      processedData.forEach(item => {
        if (repeatedData.length < minSlides) {
          repeatedData.push({
            ...item,
            uniqueKey: `${item.newsReleaseId}-${copyIndex}` // 为重复数据生成唯一key
          })
        }
      })
      copyIndex++
    }
    return repeatedData
  }

  return processedData.map(item => ({
    ...item,
    uniqueKey: `${item.newsReleaseId}-0` // 原始数据的唯一key
  }))
})

// 从store中获取loading和error状态
const loading = computed(() => newsStore.loading)
const error = computed(() => newsStore.error)

// 计算属性：控制组件是否显示
const shouldShowComponent = computed(() => {
  // 正在加载时显示组件（显示loading状态）
  if (loading.value) {
    return true
  }

  // 有数据时显示组件
  if (highlights.value.length > 0) {
    return true
  }

  // 其他情况（无数据或错误）不显示组件
  return false
})

// 自动播放配置：数据少于3条则关闭
const autoplayOptions = computed(() => {
  if (!shouldLoop.value) return false
  return {
    delay: 0,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
    reverseDirection: false,
    waitForTransition: true
  }
})

// 处理新闻点击事件
const handleNewsClick = highlight => {
  router.push({
    name: ROUTES.PC.NEWS_DETAIL,
    params: { id: String(highlight.newsReleaseId) }
  })
}

// 处理图片加载错误
const handleImageError = event => {
  console.warn('Image failed to load:', event.target.src)
  // 设置默认图片
  event.target.src = highlight2
}

// 重新启动 autoplay 的方法
const restartAutoplay = () => {
  nextTick(() => {
    if (swiperRef.value && swiperRef.value.swiper) {
      const swiper = swiperRef.value.swiper
      if (shouldLoop.value && swiper.autoplay) {
        swiper.autoplay.stop()
        swiper.autoplay.start()
      }
    }
  })
}

// 监听新闻数据变化
watch(
  () => newsStore.newsReleaseTitleList,
  newData => {
    if (newData && newData.length > 0) {
      // 更新 key 强制重新渲染
      swiperKey.value++
      // 数据更新后重新启动 autoplay
      nextTick(() => {
        setTimeout(() => {
          restartAutoplay()
        }, 300)
      })
    }
  },
  { immediate: true, deep: true }
)

// 组件挂载时获取数据
onMounted(async () => {
  try {
    await newsStore.fetchNewsReleaseTitleList()
  } catch (err) {
    console.error('Failed to fetch news release title list:', err)
  }

  // 启动 autoplay
  restartAutoplay()
})
</script>

<style lang="scss" scoped>
.recent-highlights-section {
  max-width: 11.6rem;
  margin: 1rem auto;
  padding: 0.24rem;
  color: #fff;
}

.section-title {
  font-size: 0.48rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 0.6rem;

  .highlight {
    color: #93b7ff;
  }
}

.highlights-wrapper {
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    width: 0.4rem;
    height: 100%;
    background: linear-gradient(to right, rgb(0 0 0 / 80%) 0%, transparent 100%);
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    z-index: 2;
    width: 0.4rem;
    height: 100%;
    background: linear-gradient(to left, rgb(0 0 0 / 80%) 0%, transparent 100%);
    pointer-events: none;
  }
}

.highlights-swiper {
  width: 100%;
  overflow: hidden;

  :deep(.swiper-slide) {
    width: 3.6rem !important;
    flex-shrink: 0;
  }
}

.highlight-card {
  overflow: hidden;
  transition: transform 0.3s ease;
  cursor: pointer;
  height: auto;
  border-radius: 0.1rem;

  &:hover {
    transform: translateY(-0.05rem);

    .card-title {
      color: #93b7ff;
      transition: color 0.3s ease;
    }
  }
}

.card-image-wrapper {
  width: 3.6rem;
  height: 2rem;
  border-radius: 0.1rem;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-content {
  padding: 0.2rem 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.1rem;
  margin-bottom: 0.2rem;
}

.card-title {
  color: #fff;
  font-size: 0.18rem;
  font-weight: 500;
  font-style: normal;
  line-height: 100.2%;
  text-transform: capitalize;
  transition: color 0.3s ease;
}

.card-date {
  display: flex;
  align-items: center;
  color: #94a3b8;
  font-size: 0.14rem;

  &::before {
    content: '';
    display: inline-block;
    width: 0.16rem;
    height: 0.16rem;
    margin-right: 0.1rem;
    background-image: url('@/assets/images/home/date-clock.png');
    background-size: contain;
    background-repeat: no-repeat;
  }
}

.card-link {
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;

  img {
    width: 0.44rem;
    height: 0.44rem;
    transition: transform 0.3s ease;

    &:hover {
      transform: scale(1.1);
    }
  }
}

// 状态样式

.loading-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  color: #94a3b8;
  font-size: 0.16rem;
  min-height: 3rem;
}

.loading-text {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.5;
  }
}
</style>
