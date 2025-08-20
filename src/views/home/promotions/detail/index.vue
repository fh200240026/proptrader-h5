<template>
  <div class="promotion-detail">
    <!-- 动态渲染对应的详情页组件 -->
    <component v-if="promotion" :is="currentDetailComponent" :promotion="promotion" />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useEventListStore } from '@/stores/event-list'
import { storeToRefs } from 'pinia'
import { isSpecialActivity } from './componentMapping'
import DefaultDetail from './components/DefaultDetail.vue'
import FreeChallengeDetail from './components/FreeChallengeDetail.vue'

const { t } = useI18n()
const route = useRoute()
const eventListStore = useEventListStore()
const { eventList, loading } = storeToRefs(eventListStore)

const promotion = ref(null)

// 根据活动ID动态获取对应的详情页组件
const currentDetailComponent = computed(() => {
  const activityId = route.params.id
  return isSpecialActivity(activityId) ? FreeChallengeDetail : DefaultDetail
})

const findPromotion = () => {
  const activityId = route.params.id
  const foundPromotion = eventList.value.find(item => item.promotionsId === activityId)
  promotion.value = foundPromotion || null
}

const fetchPromotionDetail = async () => {
  try {
    await eventListStore.fetchEventList({ page: 1, limit: 100 })
    findPromotion()
  } catch (error) {
    console.error('Failed to fetch event list:', error)
  }
}

watch(() => route.params.id, fetchPromotionDetail, { immediate: true })
</script>

<style lang="scss" scoped>
.promotion-detail {
  height: 100%;
  background: linear-gradient(180deg, #000 0%, $bg-dark-1 100%);
  font-family: Poppins;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }
}
</style>
