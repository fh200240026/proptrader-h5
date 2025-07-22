<template>
  <div class="promotion-detail">
    <sub-page-layout :title="t('PROMOTIONS.PROMOTION.DETAIL_TITLE')">
      <div class="promotion-detail-content-container" v-pseudo-class="'gradient-bg-header'">
        <!-- 活动卡片 -->
        <div class="promotion-card" v-pseudo-class="'gradient-border-3_2'">
          <!-- 顶部橙色区域 -->
          <div class="card-header">
            <div class="title">{{ promotion?.promotionName }}</div>
            <div class="time">
              {{ t('PROMOTIONS.PROMOTION.TIME_LABEL') }}
              {{
                promotion?.durationType === 0
                  ? `${_formatDateStr(promotion?.startTimeStr)}-${_formatDateStr(promotion?.endTimeStr)}`
                  : formatWeekDays(promotion?.weekDays)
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
          v-if="
            !Boolean(route.query.fromAd) &&
            promotion?.promotionType === 0 &&
            promotion?.isParticipate !== 1
          "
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
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { useEventListStore } from '@/stores/event-list'
import { storeToRefs } from 'pinia'
import { ROUTES } from '@/constants/routes'
import { _formatDateStr } from '@/utils'
import { joinPromotionsApi } from '@/server/api/join-promotions'
import { checkJoinPromotionsApi } from '@/server/api/check-join-promotions'
import { showToast, showLoadingToast, closeToast } from 'vant'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { POPUP_BURIAL_POINT_TYPE } from '@/constants/enums'
import Cookies from 'js-cookie'
import { useAuthStore } from '@/stores/auth-dialog'
const { checkIsLogin } = useAuthStore()

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const eventListStore = useEventListStore()
const { eventList } = storeToRefs(eventListStore)

const promotion = ref(null)
const participateLoading = ref(false)
const receiveLoading = ref(false)
const canReceive = ref(false)
const countdownTimer = ref(null)

// 清理倒计时和toast
const clearCountdownAndToast = () => {
  if (countdownTimer.value) {
    clearInterval(countdownTimer.value)
    countdownTimer.value = null
    closeToast()
  }
}

// 检查是否可以参加领取优惠券
const checkCanReceive = async () => {
  try {
    const res = await checkJoinPromotionsApi({
      ftmoPromotionsLogId: promotion.value?.promotionsId
    })
    canReceive.value = res.code === '0000'
  } catch (error) {
    console.error('Failed to check promotion status:', error)
    canReceive.value = false
  }
}

const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')

// 获取活动详情
const getPromotionDetail = async () => {
  const id = route.params.id
  if (token) {
    // 记录埋点 - 活动详情页访问（非阻塞方式）
    Promise.resolve(
      saveBurialPointLogApi({
        pointType: POPUP_BURIAL_POINT_TYPE.EVENT_DETAIL_SHOW,
        remark: String(id || '')
      })
    )
  }
  promotion.value = eventListStore.getEventDetail(id)

  // 如果数据不存在，重新获取列表数据
  if (!promotion.value) {
    await eventListStore.fetchEventList({
      page: 1,
      limit: 10
    })
    promotion.value = eventListStore.getEventDetail(id)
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
    if (!checkIsLogin()) return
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
    if (!checkIsLogin()) return
    receiveLoading.value = true
    await joinPromotionsApi({
      ftmoPromotionsLogId: promotion.value?.promotionsId
    })
    await checkCanReceive()

    // 清除可能存在的旧定时器
    clearCountdownAndToast()

    // 显示倒计时 Toast
    const countdownSeconds = 8
    const toast = showLoadingToast({
      duration: 0,
      forbidClick: false,
      message: t('PROMOTIONS.DETAIL.RECEIVE_SUCCESS_WITH_COUNTDOWN', { seconds: countdownSeconds })
    })

    let second = countdownSeconds
    countdownTimer.value = setInterval(() => {
      second--
      if (second) {
        toast.message = t('PROMOTIONS.DETAIL.RECEIVE_SUCCESS_WITH_COUNTDOWN', { seconds: second })
      } else {
        clearCountdownAndToast()
        // 倒计时结束后跳转
        router.push({
          name: ROUTES.ADD_CHALLENGE,
          query: {
            couponId: promotion.value?.ftmoCouponsTypeConfigId
          }
        })
      }
    }, 1000)
  } catch (error) {
    console.error('Failed to receive promotion:', error)
    showToast(t('PROMOTIONS.DETAIL.RECEIVE_FAILED'))
  } finally {
    receiveLoading.value = false
  }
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

onMounted(() => {
  getPromotionDetail()
})

// 组件卸载前清理定时器和toast
onBeforeUnmount(() => {
  clearCountdownAndToast()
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
    border-radius: 12px;

    .promotion-card {
      position: relative;
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100%;
      padding: 4px;
      border-radius: 12px;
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
        border-radius: 12px 12px 0 0;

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
        flex: 1;
        padding: 16px;
        background: $bg-dark-3;
        border-radius: 0 0 12px 12px;
        color: $text-white-0;
        font-size: 14px;
        text-align: left;
        line-height: 21px;
        overflow-y: auto;

        :deep(.rich-text-content) {
          /* 基础文本样式 */
          color: $text-white-0;
          font-size: 14px;
          line-height: 1.6;
          word-break: break-word;

          /* 段落和标题间距 */
          > * {
            margin-bottom: 16px;

            &:last-child {
              margin-bottom: 0;
            }
          }

          /* 标题样式 */
          h1,
          h2,
          h3,
          h4,
          h5,
          h6 {
            color: $primary-color;
            font-family: $font-family-bold;
            margin-top: 24px;
            margin-bottom: 16px;
            line-height: 1.4;
          }

          h1 {
            font-size: 24px;
          }

          h2 {
            font-size: 20px;
          }

          h3 {
            font-size: 18px;
          }

          h4 {
            font-size: 16px;
          }

          h5,
          h6 {
            font-size: 14px;
          }

          /* 段落样式 */
          p {
            margin-bottom: 16px;
            line-height: 1.6;
          }

          /* 列表样式 */
          ul,
          ol {
            margin-bottom: 16px;
            padding-left: 24px;

            li {
              margin-bottom: 8px;
              line-height: 1.6;

              &:last-child {
                margin-bottom: 0;
              }
            }
          }

          ul {
            list-style-type: disc;

            ul {
              list-style-type: circle;
            }
          }

          ol {
            list-style-type: decimal;
          }

          /* 图片样式 */
          img {
            display: block;
            height: auto;
            margin: 16px 0;
            max-width: 100%;
            border-radius: 8px;
          }

          /* 链接样式 */
          a {
            color: $primary-color;
            text-decoration: none;
            transition: opacity 0.2s ease;

            &:hover,
            &:active {
              opacity: 0.8;
            }
          }

          /* 引用样式 */
          blockquote {
            margin: 16px 0;
            padding: 12px 20px;
            background: rgb(255 255 255 / 5%);
            border-left: 4px solid $primary-color;
            border-radius: 4px;
            font-style: italic;
          }

          /* 代码样式 */
          pre,
          code {
            background: rgb(0 0 0 / 20%);
            font-family: monospace;
            border-radius: 4px;
          }

          pre {
            margin: 16px 0;
            padding: 16px;
            overflow-x: auto;

            code {
              padding: 0;
              background: none;
            }
          }

          code {
            padding: 2px 6px;
          }

          /* 表格样式 */
          table {
            width: 100%;
            margin: 16px 0;
            border-collapse: collapse;
            font-size: 14px;

            th,
            td {
              padding: 12px 8px;
              border: 1px solid rgb(255 255 255 / 10%);
              text-align: center;
              vertical-align: middle;
              word-break: break-word;
              hyphens: auto;
            }

            th {
              background: rgb(255 255 255 / 5%);
              font-size: 13px;
              font-weight: bold;
              line-height: 1.3;
            }

            td {
              font-size: 14px;
              line-height: 1.4;
              font-weight: 500;

              p {
                margin: 0;
                padding: 0;
                text-align: center !important;
              }
            }

            tr:nth-child(even) {
              background: rgb(255 255 255 / 2%);
            }

            /* 移动端优化 */
            @media (width <= 480px) {
              margin: 12px 0;
              font-size: 12px;

              th,
              td {
                padding: 10px 4px;
                font-size: 11px;
                line-height: 1.2;
              }

              th {
                font-size: 10px;
                font-weight: 600;
              }

              /* 第一列 - Product */
              th:nth-child(1),
              td:nth-child(1) {
                width: 28%;
                padding: 8px 2px;
                font-size: 10px;
              }

              /* 第二列 - Original Price */
              th:nth-child(2),
              td:nth-child(2) {
                width: 22%;
                font-size: 11px;
              }

              /* 第三列 - Discounted Price */
              th:nth-child(3),
              td:nth-child(3) {
                width: 26%;
                font-size: 11px;
              }

              /* 第四列 - off% */
              th:nth-child(4),
              td:nth-child(4) {
                width: 24%;
                font-size: 11px;
                font-weight: 600;
              }
            }

            /* 超小屏幕优化 */
            @media (width <= 360px) {
              th,
              td {
                padding: 8px 2px;
                font-size: 10px;
              }

              th {
                font-size: 9px;
              }

              th:nth-child(1),
              td:nth-child(1) {
                font-size: 9px;
              }
            }
          }

          /* 分割线样式 */
          hr {
            margin: 24px 0;
            border: none;
            border-top: 1px solid rgb(255 255 255 / 10%);
          }

          /* 强调文本样式 */
          strong,
          b {
            font-weight: bold;
          }

          em,
          i {
            font-style: italic;
          }

          /* 删除线和下划线 */
          del {
            text-decoration: line-through;
            opacity: 0.7;
          }

          u {
            text-decoration: underline;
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
      border-radius: 12px;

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
