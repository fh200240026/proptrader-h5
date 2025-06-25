<template>
  <div class="promotions">
    <sub-page-layout title="" v-if="$route.name === ROUTES.PROMOTIONS">
      <div class="tab-container">
        <div
          class="tab-item"
          :class="{ active: currentTab === 'promotions' }"
          @click="switchTab('promotions')"
        >
          {{ t('PROMOTIONS.TITLE') }}
          <div v-if="unParticipateCount > 0" class="badge">{{ unParticipateCount }}</div>
        </div>
        <div
          class="tab-item"
          :class="{ active: currentTab === 'coupons' }"
          @click="switchTab('coupons')"
        >
          {{ t('MY_COUPONS.TITLE') }}
          <div v-if="couponCount > 0" class="badge">{{ couponCount }}</div>
        </div>
      </div>
      <div
        v-show="currentTab === 'promotions'"
        class="promotions-content-container"
        v-loading="loading && !loadingMore"
      >
        <div
          class="promotion-list"
          v-pseudo-class:before="'gradient-bg-header'"
          v-no-data="noListData"
        >
          <!-- 促销活动列表 -->
          <div
            v-for="(promotion, index) in promotionList"
            :key="index"
            :class="['promotion-card', { 'is-expired': promotion.isParticipate === 1 }]"
            @click="handleClickPromotion(promotion, index)"
          >
            <div class="promotion-image">
              <img :src="promotion.picUrl" :alt="promotion.promotionName" />
            </div>
            <div class="promotion-info">
              <div class="promotion-name">
                {{ promotion.promotionName }}
              </div>
              <div class="promotion-time">
                {{ t('PROMOTIONS.PROMOTION.TIME_LABEL') }}
                {{
                  promotion?.durationType === 0
                    ? `${_formatDateStr(promotion?.startTimeStr)}-${_formatDateStr(promotion?.endTimeStr)}`
                    : formatWeekDays(promotion?.weekDays)
                }}
              </div>
            </div>
          </div>
          <!-- 加载更多指示器 -->
          <load-more
            :loading="loadingMore"
            :has-more="hasMore"
            :on-load="handleLoadMore"
            :is-show-no-more="false"
          />
        </div>
      </div>
      <coupons-item v-show="currentTab === 'coupons'" :current-main-tab="currentTab" />
    </sub-page-layout>
  </div>
  <tab-bar />
</template>

<script setup>
import { ref, onMounted, computed, onActivated, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import LoadMore from '@/components/common/LoadMore.vue'
import { useEventListStore } from '@/stores/event-list'
import { useHomeNewStore } from '@/stores/home-new'
import { storeToRefs } from 'pinia'
import { ROUTES } from '@/constants/routes'
import { POPUP_CODE } from '@/constants/enums'
import CouponsItem from './CouponsItem.vue'
import TabBar from '@/components/common/TabBar.vue'
import { _formatDateStr } from '@/utils'
import { useAuthStore } from '@/stores/auth-dialog'
const { checkIsLogin } = useAuthStore()
const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const eventListStore = useEventListStore()
const homeStore = useHomeNewStore()
const { loading } = storeToRefs(eventListStore)
const { loading: homeLoading } = storeToRefs(homeStore)

const promotionList = ref([])
const dataCount = ref(0)
const loadingMore = ref(false)
const currentPage = ref(1)
const pageSize = ref(5)

const currentTab = ref('promotions')

// 获取优惠券数量
const couponCount = computed(() => homeStore.homeData.couponCount || 0)
// 待使用优惠卷
const unParticipateCount = computed(() => homeStore.homeData.unParticipateCount || 0)

// 切换标签
const switchTab = tab => {
  if (tab === 'coupons' && !checkIsLogin()) return
  currentTab.value = tab
}

// 计算属性：是否显示无数据状态
const noListData = computed(() => {
  return promotionList.value.length === 0 && !loading.value
})

// 是否有更多数据
const hasMore = computed(() => {
  return promotionList.value.length < dataCount.value
})

// 获取促销活动列表
const fetchPromotionList = async (isLoadMore = false) => {
  try {
    if (isLoadMore) {
      loadingMore.value = true
    }
    const result = await eventListStore.fetchEventList({
      page: currentPage.value,
      limit: pageSize.value
    })

    // 更新总数据条数
    dataCount.value = result.dataCount

    // 处理数据合并
    if (isLoadMore) {
      promotionList.value = [...promotionList.value, ...result.data]
    } else {
      promotionList.value = result.data
    }
  } finally {
    if (isLoadMore) {
      loadingMore.value = false
    }
  }
}

// 加载更多数据
const handleLoadMore = async () => {
  if (loadingMore.value || !hasMore.value) return

  currentPage.value++
  await fetchPromotionList(true)
}

// 初始化数据
const initData = async () => {
  try {
    // 直接获取homeStore的最新数据
    await homeStore.fetchHomeData()
  } catch (error) {
    console.error('获取首页数据失败:', error)
  }

  currentPage.value = 1
  await fetchPromotionList()
}

onMounted(() => {
  initData()
})

// 组件激活时重新获取列表数据
onActivated(() => {
  // 获取最新的homeStore数据
  homeStore.fetchHomeData()

  // 重置页码并重新获取列表
  currentPage.value = 1
  fetchPromotionList()
})

// 点击活动卡片
const handleClickPromotion = (promotion, index) => {
  router.push({
    name: ROUTES.PROMOTION_DETAIL,
    params: { id: String(promotion.promotionsId) },
    query: route.query.fromAd ? { fromAd: true } : undefined
  })
}

// 格式化每周几的显示
const formatWeekDays = weekDays => {
  if (!weekDays) return '--'

  const weekMap = {
    1: t('PROMOTIONS.PROMOTION.MONDAY'),
    2: t('PROMOTIONS.PROMOTION.TUESDAY'),
    3: t('PROMOTIONS.PROMOTION.WEDNESDAY'),
    4: t('PROMOTIONS.PROMOTION.THURSDAY'),
    5: t('PROMOTIONS.PROMOTION.FRIDAY'),
    6: t('PROMOTIONS.PROMOTION.SATURDAY'),
    7: t('PROMOTIONS.PROMOTION.SUNDAY')
  }

  // 将星期几按照数字大小排序（从小到大）
  return weekDays
    .split(',')
    .map(day => Number(day))
    .sort((a, b) => a - b)
    .map(day => weekMap[day] || day)
    .join(',')
}

// 监听路由参数
watch(
  [() => route.query.popupCode, () => route.query.showTab],
  ([newPopupCode, newShowTab]) => {
    if (newPopupCode === POPUP_CODE.COMBINED_COUPON || newShowTab === 'coupons') {
      currentTab.value = 'coupons'
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.promotions {
  height: 100%;
  background: $bg-dark-1;
  padding-bottom: calc(env(safe-area-inset-bottom) + 55px);

  .tab-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 40px;
    margin-bottom: 24px;
    padding: 6px 0 0;

    .tab-item {
      position: relative;
      color: rgba($text-white-0, 0.5);
      font-size: 18px;
      line-height: 21px;
      padding-bottom: 8px;
      cursor: pointer;

      .badge {
        position: absolute;
        top: -5px;
        right: -15px;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 24px;
        height: 12px;
        padding: 0 4px;
        background: $primary-color;
        color: #fff;
        font-size: 10px;
        font-weight: 500;
        text-align: center;
        border-radius: 8px;
        line-height: 24px;
      }

      &.active {
        color: $primary-color;
        font-family: $font-family-bold;

        &::after {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 18px;
          height: 3px;
          content: '';
          transform: translateX(-50%);
          background-color: $primary-color;
          border-radius: 3px;
        }
      }
    }
  }

  .promotions-content-container {
    height: calc(100% - var(--van-nav-bar-height));

    // margin: 10px 20px 25px;

    .promotion-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin: 10px 20px 25px;

      // min-height: calc(100vh - var(--van-nav-bar-height) - 35px);
      min-height: calc(100% - var(--van-nav-bar-height) + 50px);
      padding: 20px 10px 25px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 12px;
    }

    .promotion-card {
      position: relative;
      width: 100%;
      border-radius: 20px;

      .promotion-image {
        position: relative;
        width: 100%;
        height: 178px;
        border-radius: 12px;
        background: $bg-dark-3;
        overflow: hidden;

        &::before {
          content: '';
          position: absolute;
          inset: 0;
          background: $bg-dark-3;
          border-radius: 30px;
        }

        img {
          position: relative;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity 0.3s ease;

          &[src] {
            opacity: 1;
          }
        }
      }

      .promotion-info {
        padding: 7px 13px;
        font-family: $font-family-sf-ui-display;

        .promotion-name {
          color: $text-white-0;
          font-size: 15px;
          line-height: 17px;
          margin-bottom: 8px;
        }

        .promotion-time {
          color: $text-gray-2;
          font-size: 12px;
          line-height: 14px;
          word-break: break-all;
        }
      }
      &.is-expired {
        .promotion-image {
          background-color: rgba(0, 0, 0, 0.5);
          position: relative;
          &::before {
            content: 'Participated';
            position: absolute;
            left: calc(100% - 91px);
            top: 12px;
            width: 118.32px;
            height: 26.02px;
            transform: rotate(37.4deg);
            background: rgba(255, 255, 255, 0.4);
            border-radius: 4px;
            opacity: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            color: rgba(161, 161, 161, 0.8);
            z-index: 9999;
            font-size: 13px;
            font-weight: bold;
          }
        }
        opacity: 0.6;
      }
    }
  }
}
</style>
