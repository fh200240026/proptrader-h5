<template>
  <section id="activities" class="activities-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      Happening Now
    </motion.h2>
    <div class="activities-grid" v-loading="loading">
      <motion.div
        v-for="(activity, index) in activities"
        :key="activity.promotionsId"
        class="activity-card"
        :style="{
          backgroundImage: activity.coverUrl
            ? `url(${activity.coverUrl})`
            : 'url(@/assets/images/promotion/card-background.png)'
        }"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 * index } }"
        @click="handleClickActivity(activity)"
      >
        <!-- 已参加标志 -->
        <div v-if="activity.participated" class="participated-badge">Participated</div>
        <!-- <div v-if="activity.participated" class="disabled-mask">
          <span class="participated-text">Already Participated</span>
        </div> -->
        <div class="card-content">
          <div class="text-content">
            <!-- <h3 class="card-title">{{ activity.title }}</h3> -->
            <!-- <p class="card-description">{{ activity.description }}</p> -->
          </div>
          <div class="card-image-container">
            <!-- <img
              v-if="activity.picUrl"
              :src="activity.picUrl"
              :alt="activity.title"
              class="card-image"
            /> -->
          </div>
        </div>
        <div class="card-footer">
          <ActionButton
            class="btn-learn-more"
            text="Learn More"
            buttonType="white"
            :disabled="activity.participated"
            min-width="1.2rem"
            min-height="0.4rem"
            :use-custom-click="true"
            @click="() => handleLearnMore(activity)"
          />
        </div>
      </motion.div>
    </div>
    <div v-if="!loading && activities.length === 0" class="no-data">
      <p>No data</p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { motion } from 'motion-v'
import { storeToRefs } from 'pinia'
import ActionButton from '@/pc/components/common/ActionButton.vue'
import { useEventListStore } from '@/stores/event-list'
import { ROUTES } from '@/constants/routes'
import { trackType4 } from '@/server/api/save-event-tracking-log'

defineOptions({
  name: 'ActivitiesSection'
})

const router = useRouter()
const eventListStore = useEventListStore()
const { loading } = storeToRefs(eventListStore)

const promotionList = ref([])

// 计算属性：将API数据转换为组件需要的格式
const activities = computed(() => {
  return promotionList.value.map(item => ({
    promotionsId: item.promotionsId,
    title: item.promotionName || 'New User Benefits',
    description: item.content || 'Invite One Friend To Register And Complete Identity Verification',
    participated: item.isParticipate === 1,
    picUrl: item.picUrl,
    coverUrl: item.coverUrl,
    startTime: item.startTime,
    endTime: item.endTime,
    durationType: item.durationType,
    weekDays: item.weekDays
  }))
})

// 获取促销活动列表
const fetchActivities = async () => {
  try {
    const result = await eventListStore.fetchEventList({
      page: 1,
      limit: 6 // 显示6个活动卡片
    })
    promotionList.value = result.data
  } catch (error) {
    console.error('Failed to fetch event list:', error)
  }
}

// 处理点击活动卡片
const handleClickActivity = activity => {
  // if (activity.participated) return

  // 添加活动页列表埋点
  trackType4._trackList(activity.promotionsId)

  router.push({
    name: ROUTES.PROMOTION_DETAIL,
    params: { id: String(activity.promotionsId) }
  })
}

// 处理Learn More按钮点击
const handleLearnMore = activity => {
  if (activity.participated) return

  // 添加活动页列表埋点
  trackType4._trackList(activity.promotionsId)

  router.push({
    name: ROUTES.PROMOTION_DETAIL,
    params: { id: String(activity.promotionsId) }
  })
}

onMounted(() => {
  fetchActivities()
})
</script>

<style lang="scss" scoped>
.activities-section {
  position: relative;
  z-index: 15;
  margin: 1rem auto;
  padding: 0 0.24rem;
  max-width: 12rem;
  scroll-margin-top: 1rem; /* 为锚点滚动留出顶部间距 */
}

.section-title {
  margin-bottom: 0.6rem;
}

.activities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(3.8rem, 1fr));
  gap: 0.4rem;
  justify-items: center;
}

.activity-card {
  position: relative;
  width: 5.56rem;
  height: 3.1rem;
  padding: 0.3rem;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 0.2rem;
  overflow: hidden;

  // border: 1px solid rgb(59 130 246 / 30%);

  border: 1px solid #516da7;

  // transition: all 0.5s ease;
  cursor: pointer;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 1.13rem;
    width: 1.42rem;
    height: 0.02rem;
    rotate: 180deg;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
    box-shadow: 0 0 12.8px 0 rgb(115 99 255 / 50%);
  }

  &::after {
    content: '';
    position: absolute;
    top: -1.07rem;
    right: -0.77rem;
    z-index: 100;
    width: 2.15rem;
    height: 2.15rem;
    background: linear-gradient(228deg, #f3f7ff 42.55%, #214386 83.23%);
    transform: rotate(2.268deg);
    flex-shrink: 0;
    filter: blur(1.045rem);
    opacity: 0;
    transition: opacity 0.6s ease-in-out;
  }

  &:hover:not(.disabled) {
    // translate: 0 -0.1rem;
    box-shadow: 0 10px 30px rgb(0 0 0 / 20%);

    &::after {
      opacity: 1;
    }
  }

  &.disabled {
    .btn-learn-more {
      background: #4b5563;
      cursor: not-allowed;
    }
  }
}

.participated-badge {
  position: absolute;
  top: 0.2rem;
  right: -1rem;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 3rem;
  height: 0.4rem;
  background: rgb(255 255 255 / 40%);
  color: rgb(161 161 161 / 80%);
  font-size: 0.16rem;
  font-weight: 600;
  text-transform: uppercase;
  border-radius: 0.06rem;
  transform: rotate(35deg);
  backdrop-filter: blur(4px);
  text-shadow: 0 1px 2px rgb(0 0 0 / 20%);
  box-shadow: 0 2px 8px rgb(0 0 0 / 10%);
}

.disabled-mask {
  position: absolute;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  inset: 0;
  background-color: rgb(0 0 0 / 80%);
  border-radius: inherit;
}

.card-content {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.6rem;
  max-width: 2.68rem;
}

.text-content {
  .card-title {
    color: #fff;
    font-size: 0.3rem;
    font-weight: 500;
    margin-bottom: 0.1rem;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .card-description {
    color: $primary-light-blue;
    font-size: 0.18rem;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }
}

.card-image-container {
  width: 1.2rem;
  height: 1.2rem;

  .card-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0.1rem;
  }
}

.card-footer {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-learn-more {
  margin: 0 !important;
}

.participated-text {
  color: #fff;
  font-size: 0.3rem;
  font-weight: 500;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
  white-space: nowrap;
}

.no-data {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 2rem;
  color: $primary-light-blue;
  font-size: 0.24rem;
}

@media (width < 768px) {
  .activities-grid {
    grid-template-columns: 1fr;
    gap: 0.24rem;
  }

  .activity-card {
    width: 100%;
    height: auto;
    aspect-ratio: 5.56 / 3.1;
  }

  .participated-badge {
    top: 0.2rem;
    right: -0.55rem;
    width: 2rem;
    height: 0.32rem;
    font-size: 0.14rem;
  }
}
</style>
