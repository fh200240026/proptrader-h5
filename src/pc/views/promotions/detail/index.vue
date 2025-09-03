<template>
  <div class="detail-page-wrapper">
    <TheHeader />
    <!-- 动态渲染对应的详情页组件 -->
    <component
      v-if="activity"
      :is="currentDetailComponent"
      :activity="activity"
      :activity-id="route.params.id"
      @activity-change="handleActivityChange"
    />
    <div v-else-if="loading" class="loading-container">
      <p>Loading...</p>
    </div>
    <div v-else class="not-found-container">
      <p>Activity not found.</p>
    </div>
    <TheFooter />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useEventListStore } from '@/stores/event-list'
import { storeToRefs } from 'pinia'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import { getDetailComponent } from './componentMapping'

defineOptions({
  name: 'PromotionDetail'
})

const route = useRoute()
const eventListStore = useEventListStore()
const { eventList, loading } = storeToRefs(eventListStore)

const activity = ref(null)

// 根据活动ID动态获取对应的详情页组件
const currentDetailComponent = computed(() => {
  return getDetailComponent(route.params.id)
})

const findActivity = () => {
  const activityId = route.params.id
  console.log('activityId: ', activityId)
  const foundActivity = eventList.value.find(item => item.promotionsId === activityId)
  console.log('foundActivity: ', foundActivity)
  // activity.value = foundActivity || null
  activity.value = foundActivity || {}
  console.log('activity.value: ', activity.value)
}

const fetchActivityDetail = async () => {
  try {
    await eventListStore.fetchEventList({ page: 1, limit: 100 })
    findActivity()
  } catch (error) {
    console.error('Failed to fetch event list:', error)
    return
  }
}

// 处理活动切换
const handleActivityChange = activityData => {
  console.log('Activity changed:', activityData)
  // 可以在这里处理活动切换后的逻辑
}

watch(() => route.params.id, fetchActivityDetail, { immediate: true })
</script>

<style lang="scss" scoped>
.detail-page-wrapper {
  background: $primary-color-background;
  font-family: Poppins;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }
}

.loading-container,
.not-found-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  color: #fff;
  font-size: 0.2rem;
}
</style>
