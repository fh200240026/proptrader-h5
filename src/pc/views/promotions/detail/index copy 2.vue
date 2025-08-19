<template>
  <div class="detail-page-wrapper">
    <TheHeader />
    <FreeChallengeDetail v-if="isFreeChallenge" />
    <div v-else-if="activity" class="promotion-detail-container">
      <aside class="toc-sidebar">
        <nav>
          <ul>
            <li
              v-for="item in eventList"
              :key="item.promotionsId"
              class="toc-item"
              :class="{ active: item.promotionsId === route.params.id }"
              @click="switchActivity(item.promotionsId)"
            >
              <a>{{ item.promotionName }}</a>
            </li>
          </ul>
        </nav>
      </aside>
      <main class="content-area">
        <article class="promotion-article">
          <header class="article-header">
            <div class="meta-info">
              <span>{{ formattedDate }}</span>
              <!-- <span class="reading-time"> 3m </span> -->
            </div>
            <h1 class="article-title">{{ activity.promotionName }}</h1>
          </header>
          <div class="article-body">
            <div class="article-content" v-html="activity.content" />
            <div class="participate-button-container">
              <!-- Participate button for marketing events -->
              <button
                v-if="activity.promotionType === 0"
                class="participate-btn"
                :disabled="participateLoading"
                @click="handleParticipate"
              >
                <span v-if="participateLoading">Processing...</span>
                <span v-else>Participate now</span>
              </button>
              <!-- Receive button for coupon events -->
              <button
                v-if="activity.promotionType === 1"
                class="participate-btn"
                :disabled="receiveLoading || !canReceive"
                @click="handleReceive"
              >
                <span v-if="receiveLoading">Processing...</span>
                <span v-else>Receive Coupon</span>
              </button>
            </div>
          </div>
        </article>
      </main>
    </div>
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
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEventListStore } from '@/stores/event-list'
import { storeToRefs } from 'pinia'
import { _formatDateStr } from '@/utils'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import FreeChallengeDetail from './FreeChallengeDetail.vue'
import { useAuthStore } from '@/stores/auth-dialog'
import { joinPromotionsApi } from '@/server/api/join-promotions'
import { checkJoinPromotionsApi } from '@/server/api/check-join-promotions'
import { ElMessage } from 'element-plus'
import { ROUTES } from '@/constants/routes'
import { trackType4 } from '@/server/api/save-event-tracking-log'

defineOptions({
  name: 'PromotionDetail'
})

const FREE_CHALLENGE_ID = '1906535435844386821'

const route = useRoute()
const router = useRouter()
const eventListStore = useEventListStore()
const { eventList, loading } = storeToRefs(eventListStore)
const { checkIsLogin } = useAuthStore()

const activity = ref(null)
const participateLoading = ref(false)
const receiveLoading = ref(false)
const canReceive = ref(false)

const isFreeChallenge = computed(() => route.params.id === FREE_CHALLENGE_ID)

const checkCanReceive = async () => {
  if (!activity.value || activity.value.promotionType !== 1) return
  try {
    const res = await checkJoinPromotionsApi({
      ftmoPromotionsLogId: activity.value?.promotionsId
    })
    canReceive.value = res.code === '0000'
  } catch (error) {
    console.error('Failed to check promotion status:', error)
    canReceive.value = false
  }
}

const findActivity = () => {
  const activityId = route.params.id
  const foundActivity = eventList.value.find(item => item.promotionsId === activityId)
  if (foundActivity) {
    activity.value = foundActivity
    checkCanReceive()
  } else {
    activity.value = null // Reset if not found
  }
}

const fetchActivityDetail = async () => {
  if (eventList.value.length === 0) {
    try {
      await eventListStore.fetchEventList({ page: 1, limit: 100 })
    } catch (error) {
      console.error('Failed to fetch event list:', error)
      return
    }
  }
  findActivity()
}

const formattedDate = computed(() => {
  if (!activity.value || !activity.value.startTime || !activity.value.endTime) {
    return ''
  }
  const startDate = _formatDateStr(activity.value.startTime)
  const endDate = _formatDateStr(activity.value.endTime)
  return `${startDate} - ${endDate}`
})

const handleParticipate = async () => {
  if (participateLoading.value) return
  try {
    // 添加活动详情页participate now埋点
    trackType4._trackParticipateNow(activity.value?.promotionsId)

    if (!checkIsLogin()) return

    participateLoading.value = true
    await router.push({
      name: ROUTES.PC.ADD_CHALLENGE,
      query: {
        balance: String(activity.value?.balance)
      }
    })
  } finally {
    participateLoading.value = false
  }
}

const handleReceive = async () => {
  if (receiveLoading.value || !canReceive.value) return
  try {
    if (!checkIsLogin()) return
    receiveLoading.value = true
    await joinPromotionsApi({
      ftmoPromotionsLogId: activity.value?.promotionsId
    })
    await checkCanReceive() // Re-check status

    ElMessage({
      message: 'Coupon received successfully! Redirecting...',
      type: 'success'
    })

    setTimeout(() => {
      router.push({
        name: ROUTES.PC.ADD_CHALLENGE,
        query: {
          couponId: activity.value?.ftmoCouponsTypeConfigId
        }
      })
    }, 2000)
  } catch (error) {
    console.error('Failed to receive promotion:', error)
    ElMessage({
      message: 'Failed to receive coupon.',
      type: 'error'
    })
  } finally {
    receiveLoading.value = false
  }
}

const switchActivity = activityId => {
  router.push({ name: 'PromotionDetail', params: { id: activityId } })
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

.promotion-detail-container {
  display: flex;
  max-width: 11.6rem;
  margin: 0 auto;
  padding: 1.8rem 0.24rem;
  gap: 0.8rem;
  color: #fff;
}

.toc-sidebar {
  position: sticky;
  top: 1.2rem;
  width: 3.18rem;
  padding: 0.24rem;
  flex-shrink: 0;
  align-self: flex-start;
  border-radius: 4px;
  border: 1px solid rgb(81 109 167 / 37%);
  background: rgb(255 255 255 / 4%);
  overflow: hidden;

  &::before {
    position: absolute;
    top: -1.25rem;
    right: -1.92rem;
    z-index: -1;
    width: 3.91rem;
    height: 3.91rem;
    background: #3b76ec;
    content: '';
    border-radius: 3.91rem;
    opacity: 0.3;
    filter: blur(1.82rem);
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
  }
}

.toc-item {
  position: relative;
  padding: 0.2rem 0;
  padding-left: 0.3rem;
  cursor: pointer;

  a {
    color: #fff;
    font-size: 0.16rem;
    font-weight: 300;
    text-decoration: none;
    transition: color 0.3s;
    font-style: normal;
    line-height: 120%; /* 19.2px */
  }

  &::before {
    position: absolute;
    top: 50%;
    left: 0;
    width: 0.12rem;
    height: 0.12rem;
    content: '';
    transform: translateY(-50%);
    border: 1px solid #4b5563;
    transition: all 0.3s;

    // clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    border-radius: 50%;
  }

  &.active a {
    color: $primary-light-blue;
  }

  &.active::before {
    background-color: #516da7;
    border-color: #516da7;
  }

  &:not(:last-child)::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0.3rem;
    height: 1px;
    content: '';
    background-color: rgb(75 85 99 / 40%);
  }
}

.content-area {
  flex: 1;
  min-width: 0;
}

.article-header {
  margin-bottom: 0.4rem;

  .meta-info {
    display: flex;
    align-items: center;
    color: #76808f;
    font-size: 0.16rem;
    font-weight: 600;
    gap: 0.2rem;
    margin-bottom: 0.16rem;
    font-style: normal;
    line-height: normal;
  }

  .reading-time {
    display: flex;
    align-items: center;
    gap: 0.08rem;

    .v-icon {
      font-size: 0.16rem;
    }
  }

  .article-title {
    color: #fff;
    font-size: 0.52rem;
    font-weight: 700;
    margin-bottom: 0.24rem;
    font-style: normal;
    line-height: 120%; /* 62.4px */
    text-transform: capitalize;
  }

  .article-subtitle {
    color: #d1d5db;
    font-size: 0.18rem;
    max-width: 80%;
  }
}

.article-body {
  .main-image {
    width: 100%;
    height: auto;
    border-radius: 0.16rem;
    margin-bottom: 0.3rem;
  }

  .article-content {
    color: #fff;
    font-size: 0.2rem;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;

    :deep(h2) {
      font-size: 0.3rem;
      font-weight: 600;
      margin-top: 0.4rem;
      margin-bottom: 0.2rem;
    }

    :deep(h3) {
      font-size: 0.24rem;
      font-weight: 600;
      margin-top: 0.3rem;
      margin-bottom: 0.15rem;
    }

    :deep(p) {
      font-size: 0.16rem;
      line-height: 1.8;
      margin-bottom: 0.2rem;
    }

    :deep(ul) {
      list-style-position: inside;
      padding-left: 0.2rem;
      margin-bottom: 0.2rem;
    }

    :deep(li) {
      font-size: 0.16rem;
      line-height: 1.8;
      margin-bottom: 0.1rem;
    }

    :deep(strong) {
      font-weight: 600;
    }

    :deep(em) {
      font-style: italic;
    }
  }
}

.participate-button-container {
  display: flex;
  justify-content: center;
  margin-top: 0.6rem;
  padding-bottom: 0.4rem;
}

.participate-btn {
  min-width: 3.2rem;
  height: 0.56rem;
  padding: 0 0.4rem;
  border: none;
  border-radius: 0.04rem;
  background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
  color: #fff;
  font-size: 0.18rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow:
      0 10px 20px rgb(0 0 0 / 20%),
      0 0 15px rgb(59 130 246 / 50%);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
    box-shadow:
      0 5px 10px rgb(0 0 0 / 20%),
      0 0 10px rgb(59 130 246 / 40%);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    filter: grayscale(50%);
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

<style lang="scss">
.article-body {
  .article-content {
    img,
    table {
      max-width: 100%;
    }

    table {
      width: 100% !important;
      max-width: 100%;
      border-collapse: collapse; // 表格的边框合并，如果相邻，则共用一个边框。
      border-spacing: 0; // 设置行与单元格边框的间距。
    }
  }
}
</style>
