<template>
  <div class="promotion-detail">
    <sub-page-layout :title="t('PROMOTIONS.PROMOTION.DETAIL_TITLE')">
      <div class="promotion-detail-content-container" v-pseudo-class="'gradient-bg-header'">
        <!-- 活动卡片 -->
        <div class="promotion-card" v-pseudo-class="'gradient-border-1_1'">
          <!-- 顶部橙色区域 -->
          <div class="card-header">
            <div class="title">{{ promotion?.promotionName }}</div>
            <div class="time">
              {{ t('PROMOTIONS.PROMOTION.TIME_LABEL') }}
              {{ _formatDateStr(promotion?.startTimeStr) }}-{{
                _formatDateStr(promotion?.endTimeStr)
              }}
            </div>
          </div>
          <!-- 内容区域 -->
          <div class="card-content">
            <div v-html="promotion?.content" class="rich-text-content"></div>
          </div>
        </div>

        <!-- 参与按钮 - 根据路由参数控制显示 -->
        <van-button
          v-if="!Boolean(route.query.fromAd) && promotion?.promotionType === 0"
          block
          class="participate-btn"
          :loading="participateLoading"
          :disabled="participateLoading"
          @click="handleParticipate"
        >
          {{ t('PROMOTIONS.DETAIL.PARTICIPATE_BTN') }}
        </van-button>

        <!-- 领取按钮 -->
        <van-button
          v-if="promotion?.promotionType === 1"
          block
          class="receive-btn"
          :class="{ 'not-receivable': !canReceive }"
          :loading="receiveLoading"
          :disabled="receiveLoading || !canReceive"
          @click="handleReceive"
        >
          {{ t('PROMOTIONS.DETAIL.RECEIVE_BTN') }}
        </van-button>
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { useEventListStore } from '@/stores/event-list'
import { storeToRefs } from 'pinia'
import { ROUTES } from '@/constants/routes'
import { _formatDateStr } from '@/utils'
import { joinPromotionsApi } from '@/server/api/join-promotions'
import { checkJoinPromotionsApi } from '@/server/api/check-join-promotions'
import { showToast } from 'vant'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const eventListStore = useEventListStore()
const { eventList } = storeToRefs(eventListStore)

const promotion = ref(null)
const participateLoading = ref(false)
const receiveLoading = ref(false)
const canReceive = ref(false)

// 检查是否可以参加领取优惠券
const checkCanReceive = async () => {
  try {
    const res = await checkJoinPromotionsApi({
      ftmoPromotionsLogId: promotion.value?.id
    })
    canReceive.value = res.code === '0000'
  } catch (error) {
    console.error('Failed to check promotion status:', error)
    canReceive.value = false
  }
}

// 获取活动详情
const getPromotionDetail = async () => {
  const index = Number(route.params.index)
  promotion.value = eventListStore.getEventDetail(index)

  // 如果数据不存在，重新获取列表数据
  if (!promotion.value) {
    await eventListStore.fetchEventList({
      page: 1,
      limit: 10
    })
    promotion.value = eventListStore.getEventDetail(index)
  }

  // 检查是否可以参加活动
  if (promotion.value?.promotionType === 1) {
    await checkCanReceive()
  }
}

// 参与活动
const handleParticipate = async () => {
  if (participateLoading.value) return
  console.log('promotion: ', promotion)
  try {
    participateLoading.value = true
    // 跳转到add-challenge页面，并传递当前活动的价
    await router.push({
      name: ROUTES.ADD_CHALLENGE,
      query: {
        balance: String(promotion.value?.balance)
      }
    })
  } finally {
    participateLoading.value = false
  }
}

// 领取活动优惠券
const handleReceive = async () => {
  if (receiveLoading.value) return
  try {
    receiveLoading.value = true
    await joinPromotionsApi({
      ftmoPromotionsLogId: promotion.value?.id
    })
    showToast(t('PROMOTIONS.DETAIL.RECEIVE_SUCCESS'))
  } catch (error) {
    console.error('Failed to receive promotion:', error)
    showToast(t('PROMOTIONS.DETAIL.RECEIVE_FAILED'))
  } finally {
    receiveLoading.value = false
  }
}

onMounted(() => {
  getPromotionDetail()
})
</script>

<style lang="scss" scoped>
.promotion-detail {
  height: 100%;
  background: linear-gradient(180deg, #000 0%, $bg-dark-1 100%);

  .promotion-detail-content-container {
    display: flex;
    flex-direction: column;
    height: calc(100% - var(--van-nav-bar-height) + 20px);

    // height: calc(100vh - var(--van-nav-bar-height) - 20px)
    margin: 10px 20px 0;
    padding: 20px 10px;
    background: $bg-dark-4;
    border-radius: 30px;

    .promotion-card {
      position: relative;
      flex: 1;
      width: 100%;
      padding: 4px;
      border-radius: 30px;
      overflow: hidden;
      margin-bottom: 20px;

      .card-header {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        min-height: 90px;
        padding: 16px 20px;
        background: $bg-white-0;
        text-align: center;
        border-radius: 30px 30px 0 0;

        .title {
          display: -webkit-box;
          width: 100%;
          color: $primary-color;
          font-family: $font-family-bold;
          font-size: 18px;
          line-height: 21px;
          margin-bottom: 12px;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: normal;
        }

        .time {
          color: $primary-color;
          font-size: 13px;
          line-height: 15px;
          opacity: 0.8;
        }
      }

      .card-content {
        height: calc(100% - 100px);
        padding: 16px;
        background: $bg-dark-3;
        border-radius: 0 0 30px 30px;
        color: $text-white-0;
        font-size: 14px;
        text-align: left;
        line-height: 21px;
        overflow-y: auto;

        :deep(.rich-text-content) {
          /* 富文本内容的样式 */
          img {
            max-width: 100%;
            height: auto;
          }

          p {
            margin-bottom: 10px;
          }

          a {
            color: $primary-color;
            text-decoration: none;
          }
        }
      }
    }

    .participate-btn,
    .receive-btn {
      width: 100%;
      height: 44px;
      background: $primary-color;
      color: $text-white-0;
      font-size: 18px;
      border: none;
      border-radius: 22px;

      &:active {
        opacity: 0.9;
      }

      &.not-receivable {
        filter: grayscale(100%);
        opacity: 0.6;
      }
    }
  }
}
</style>
