<template>
  <div v-if="activity" class="promotion-detail-container" :style="{ height: containerHeight }">
    <PromotionDetailSidebar
      title="Related Events"
      :current-activity-id="activityId"
      @activity-change="$emit('activity-change', $event)"
      @toggle="handleSidebarToggle"
    />
    <main class="content-area" ref="contentRef">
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
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { _formatDateStr } from '@/utils'
import PromotionDetailSidebar from './PromotionDetailSidebar.vue'
import { useAuthStore } from '@/stores/auth-dialog'
import { joinPromotionsApi } from '@/server/api/join-promotions'
import { checkJoinPromotionsApi } from '@/server/api/check-join-promotions'
import { ElMessage } from 'element-plus'
import { ROUTES } from '@/constants/routes'
import { trackType4 } from '@/server/api/save-event-tracking-log'
import { useStickyContentHeight } from '@/composables/useStickyContentHeight'

defineOptions({
  name: 'DefaultDetail'
})

const props = defineProps({
  activity: {
    type: Object,
    required: true
  },
  activityId: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['activity-change'])

const router = useRouter()
const { checkIsLogin } = useAuthStore()

// 使用内容高度检测组合式函数
const { contentRef, containerHeight, updateHeight } = useStickyContentHeight()

const participateLoading = ref(false)
const receiveLoading = ref(false)
const canReceive = ref(false)

const checkCanReceive = async () => {
  if (!props.activity || props.activity.promotionType !== 1) return
  try {
    const res = await checkJoinPromotionsApi({
      ftmoPromotionsLogId: props.activity?.promotionsId
    })
    canReceive.value = res.code === '0000'
  } catch (error) {
    console.error('Failed to check promotion status:', error)
    canReceive.value = false
  }
}

const formattedDate = computed(() => {
  if (!props.activity || !props.activity.startTime || !props.activity.endTime) {
    return ''
  }
  const startDate = _formatDateStr(props.activity.startTime)
  const endDate = _formatDateStr(props.activity.endTime)
  return `${startDate} - ${endDate}`
})

const handleParticipate = async () => {
  if (participateLoading.value) return
  try {
    // 添加活动详情页participate now埋点
    trackType4._trackParticipateNow(props.activity?.promotionsId)

    if (!checkIsLogin()) return

    participateLoading.value = true
    await router.push({
      name: ROUTES.PC.ADD_CHALLENGE,
      query: {
        balance: String(props.activity?.balance)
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
      ftmoPromotionsLogId: props.activity?.promotionsId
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
          couponId: props.activity?.ftmoCouponsTypeConfigId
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

// 处理侧边栏折叠状态
const handleSidebarToggle = isOpen => {
  console.log('Sidebar toggled:', isOpen)
  // 侧边栏状态变化时重新检测内容高度
  updateHeight()
}

// 监听活动变化，重新检查接收状态
watch(
  () => props.activity,
  () => {
    checkCanReceive()
    updateHeight()
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.promotion-detail-container {
  position: relative;
  display: flex;
  color: #fff;
  padding-top: 1.5rem;
}

.content-area {
  position: absolute;
  height: fit-content;
  margin: 0 auto;
  padding: 1.5rem 0.24rem;
  inset: 0;
  min-width: 0;
  max-width: 11.6rem;
  gap: 0.8rem;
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
