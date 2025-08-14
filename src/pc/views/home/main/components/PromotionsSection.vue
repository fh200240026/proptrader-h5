<template>
  <section class="promotions-section">
    <div class="section-header">
      <motion.h2
        class="section-title"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
      >
        Promotions
      </motion.h2>
      <motion.p
        class="section-subtitle"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
      >
        Once You Meet The Trading Objectives, <br />
        You'll Unlock A Funded Account And Start Earning Your Share Of The Profits.
      </motion.p>
    </div>

    <motion.div
      class="promotions-list"
      v-loading="loading"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }"
    >
      <div
        v-for="promotion in promotions"
        :key="promotion.promotionsId"
        class="promotion-card"
        :style="{ backgroundImage: `url(${promotion.picUrl})` }"
        @click="handleGoToDetail(promotion)"
      ></div>
    </motion.div>

    <div class="button-wrapper">
      <ActionButton text="Learn More" :to="ROUTES.PC.PROMOTIONS" @click="handleLearnMoreClick" />
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { motion } from 'motion-v'
import { storeToRefs } from 'pinia'
import { useEventListStore } from '@/stores/event-list'
import { ROUTES } from '@/constants/routes'
import ActionButton from '@/pc/components/common/ActionButton.vue'
import { trackType3 } from '@/server/api/save-event-tracking-log'

defineOptions({
  name: 'PromotionsSection'
})

const router = useRouter()
const eventListStore = useEventListStore()
const { loading } = storeToRefs(eventListStore)
const promotionList = ref([])

const promotions = computed(() => {
  return promotionList.value.map(item => ({
    promotionsId: item.promotionsId,
    coverUrl: item.coverUrl,
    picUrl: item.picUrl
  }))
})

const fetchPromotions = async () => {
  if (eventListStore.eventList?.length) {
    promotionList.value = eventListStore.eventList.slice(0, 3)
    return
  }
  try {
    const result = await eventListStore.fetchEventList({
      page: 1,
      limit: 3
    })
    promotionList.value = result.data
  } catch (error) {
    console.error('Failed to fetch event list:', error)
  }
}

const handleGoToDetail = promotion => {
  // 添加活动列表点击埋点
  trackType3._trackActivityList(`${promotion.promotionsId}`)

  router.push({
    name: ROUTES.PROMOTION_DETAIL,
    params: { id: String(promotion.promotionsId) }
  })
}

const handleLearnMoreClick = () => {
  // 添加活动区域learn more埋点
  trackType3._trackLearnMore()
}

onMounted(() => {
  fetchPromotions()
})
</script>

<style lang="scss" scoped>
.promotions-section {
  margin: 1.4rem auto 1rem;
  text-align: center;
  max-width: 11.6rem;
}

.section-header {
  margin-bottom: 0.6rem;
}

.promotions-list {
  display: flex;
  justify-content: center;
  gap: 0.24rem;

  // overflow-x: auto;
}

.promotion-card {
  width: 3.7rem;
  height: 2rem;
  flex-shrink: 0;
  overflow: hidden;
  cursor: pointer;
  background-size: cover;
  background-position: center;
  border-radius: 0.1rem;
  border: 0.0068rem solid rgb(76 84 100 / 50%);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-0.05rem);
    box-shadow: 0 0.1rem 0.2rem rgb(0 0 0 / 20%);
  }
}

.button-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 0.6rem;
}
</style>
