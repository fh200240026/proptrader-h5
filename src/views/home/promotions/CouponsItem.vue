<template>
  <div
    class="my-coupons-content-container"
    v-pseudo-class:before="'gradient-bg-header'"
    v-if="currentMainTab === 'coupons'"
  >
    <!-- 优惠券类型切换 -->
    <div class="coupon-type-tabs">
      <div
        v-for="tab in typeTabs"
        :key="tab.value"
        class="tab"
        :class="{ active: currentTypeTab === tab.value }"
        @click="handleTypeTabChange(tab.value)"
        v-touch
      >
        {{ tab.label }}
      </div>
    </div>

    <!-- 优惠券说明 -->
    <div class="coupon-description" v-pseudo-class:before="'gradient-border-2'">
      {{ currentDescription }}
    </div>

    <!-- 邀请链接 -->
    <div class="invite-link" v-if="currentTypeTab === COUPON_TYPE.REFERRAL">
      <div class="label">
        {{ t('MY_COUPONS.LABELS.INVITE_LINK') }}
        <img
          src="@/assets/images/icon_copy@2x.png"
          class="copy-icon"
          v-touch
          v-clipboard="'invite-link-url'"
        />
        <van-icon name="qr" class="qr-icon" size="16" @click="showQRCodeDialog = true" />
      </div>
      <div class="invite-link-url">
        {{ inviteLink }}
      </div>
    </div>

    <!-- 状态切换 -->
    <div class="status-tabs">
      <div
        v-for="tab in statusTabs"
        :key="tab.value"
        class="tab"
        :class="{ active: currentStatusTab === tab.value }"
        @click="handleStatusTabChange(tab.value)"
        v-touch
      >
        {{ tab.label }}
      </div>
    </div>

    <!-- 优惠券列表 -->
    <!-- <div
      class="coupons-list"
      v-loading="myCouponsLoading && !loadingMore"
      v-no-data="{ show: noListData, image: noCouponsImage }"
    > -->
    <div class="coupons-list" v-loading="myCouponsLoading && !loadingMore">
      <coupon-card
        v-for="(coupon, index) in coupons"
        :key="index"
        :coupon="coupon"
        :is-expired="currentStatusTab !== COUPON_STATE.VALID"
        @click="handleCouponClick(coupon)"
      />
      <div
        v-if="noListData"
        class="no-data-container"
        v-no-data="{ show: noListData, image: noCouponsImage }"
      >
        <!-- <p class="coupon-text">{{ t('MY_COUPONS.LABELS.COUPON') }}</p> -->
        <p class="no-data-text">{{ t('MY_COUPONS.LABELS.NO_DATA') }}</p>
      </div>

      <!-- 加载更多 -->
      <load-more
        v-if="coupons.length > 0"
        :loading="loadingMore"
        :has-more="hasMore"
        :on-load="handleLoadMore"
        :is-show-no-more="false"
      />
    </div>
  </div>

  <!-- 二维码弹窗 -->
  <InviteQRCodeDialog
    :visible="showQRCodeDialog"
    @update:visible="showQRCodeDialog = $event"
    :invite-url="inviteLink"
  />
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import LoadMore from '@/components/common/LoadMore.vue'
import CouponCard from '@/components/common/CouponCard.vue'
import { useMyCouponsStore } from '@/stores/get-my-coupons'
import { useI18n } from 'vue-i18n'
import { getInviteLinkApi } from '@/server/api/get-invite-link'
import { COUPON_STATE, COUPON_TYPE } from '@/constants/enums'
import { useRoute, useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
// import noCouponsImage from '@/assets/images/no_coupons@2x.png'
import noCouponsImage from '@/assets/images/common/no-data.png'
import { POPUP_CODE } from '@/constants/enums'
import InviteQRCodeDialog from './InviteQRCodeDialog.vue'
import { trackType6 } from '@/server/api/save-event-tracking-log'

// 接收父组件传入的当前主标签
const props = defineProps({
  currentMainTab: {
    type: String,
    default: ''
  }
})

const { t } = useI18n()
const myCouponsStore = useMyCouponsStore()
const { loading: myCouponsLoading } = storeToRefs(myCouponsStore)
const router = useRouter()
const route = useRoute()

// 优惠券类型标签
const typeTabs = [
  // { label: t('MY_COUPONS.TABS.REFERRAL'), value: COUPON_TYPE.REFERRAL },
  { label: t('MY_COUPONS.TABS.LOYALTY'), value: COUPON_TYPE.LOYALTY },
  { label: t('MY_COUPONS.TABS.VIP'), value: COUPON_TYPE.VIP }
]
const currentTypeTab = ref(typeTabs[0].value)

// 状态标签
const statusTabs = [
  { label: t('MY_COUPONS.STATUS.VALID'), value: COUPON_STATE.VALID },
  { label: t('MY_COUPONS.STATUS.USED'), value: COUPON_STATE.USED },
  { label: t('MY_COUPONS.STATUS.EXPIRED'), value: COUPON_STATE.INVALID }
]
const currentStatusTab = ref(COUPON_STATE.VALID)

// 分页参数
const currentPage = ref(1)
const pageSize = ref(5)
const loadingMore = ref(false)

// 二维码弹窗显示控制
const showQRCodeDialog = ref(false)

// 本地维护列表数据
const coupons = ref([])
const dataCount = ref(0)

// 是否有更多数据
const hasMore = computed(() => {
  return coupons.value.length < dataCount.value
})

// 邀请链接
const inviteLink = ref('')

// 获取邀请链接
const fetchInviteLink = async () => {
  try {
    const result = await getInviteLinkApi()
    inviteLink.value = result.data
  } catch (error) {
    console.error('Failed to fetch invite link:', error)
  }
}

// 获取优惠券列表
const fetchCoupons = async (isLoadMore = false) => {
  try {
    if (isLoadMore) {
      loadingMore.value = true
    }
    const result = await myCouponsStore.fetchMyCoupons({
      page: currentPage.value,
      limit: pageSize.value,
      state: currentStatusTab.value,
      type: currentTypeTab.value
    })

    // 更新数据条数
    dataCount.value = result.dataCount

    // 处理数据合并
    if (isLoadMore) {
      coupons.value = [...coupons.value, ...result.data]
    } else {
      coupons.value = result.data
    }
  } finally {
    if (isLoadMore) {
      loadingMore.value = false
    }
  }
}

const noListData = computed(() => {
  return coupons.value.length === 0 && myCouponsLoading.value === false
})

// 切换类型标签
const handleTypeTabChange = tab => {
  if (currentTypeTab.value === tab) return
  currentTypeTab.value = tab
  currentPage.value = 1
  coupons.value = []
  fetchCoupons()
}

// 切换状态标签
const handleStatusTabChange = tab => {
  if (currentStatusTab.value === tab) return
  currentStatusTab.value = tab
  currentPage.value = 1
  coupons.value = []
  fetchCoupons()
}

// 加载更多
const handleLoadMore = async () => {
  if (loadingMore.value || !hasMore.value) return
  currentPage.value++
  await fetchCoupons(true)
}

// 获取当前类型的说明文本
const currentDescription = computed(() => {
  switch (currentTypeTab.value) {
    case COUPON_TYPE.REFERRAL:
      return t('MY_COUPONS.DESCRIPTION.REFERRAL')
    case COUPON_TYPE.LOYALTY:
      return t('MY_COUPONS.DESCRIPTION.LOYALTY')
    case COUPON_TYPE.VIP:
      return t('MY_COUPONS.DESCRIPTION.VIP')
    default:
      return t('MY_COUPONS.DESCRIPTION.REFERRAL')
  }
})

// 当主标签切换到优惠券时加载数据
watch(
  () => props.currentMainTab,
  newValue => {
    if (newValue === 'coupons') {
      // 当切换到优惠券标签时重新获取数据
      fetchCoupons()
      fetchInviteLink()
    }
  }
)

// 监听路由参数
watch(
  [() => route.query.type, () => route.query.popupCode, () => route.query.showTab],
  async ([newType, newPopupCode, newShowTab]) => {
    // 当是从组合优惠券弹窗跳转或者从TabBar点击活动按钮跳转时
    if (newPopupCode === POPUP_CODE.COMBINED_COUPON || newShowTab === 'coupons') {
      // 先切换到 LOYALTY 类型
      currentTypeTab.value = COUPON_TYPE.LOYALTY
      currentPage.value = 1
      coupons.value = []
      await fetchCoupons()

      // 如果没有数据，切换到 REFERRAL 类型
      if (coupons.value.length === 0) {
        currentTypeTab.value = COUPON_TYPE.REFERRAL
        currentPage.value = 1
        coupons.value = []
        await fetchCoupons()

        // 如果还是没有数据，切换到 VIP 类型
        if (coupons.value.length === 0) {
          currentTypeTab.value = COUPON_TYPE.VIP
          currentPage.value = 1
          coupons.value = []
          await fetchCoupons()
        }
      }
    } else if (newType !== undefined && newType !== currentTypeTab.value) {
      currentTypeTab.value = Number(newType)
      currentPage.value = 1
      coupons.value = []
      await fetchCoupons()
    }
  },
  { immediate: true }
)

// 处理优惠券点击事件
const handleCouponClick = coupon => {
  // 添加优惠券项目点击埋点
  trackType6._trackCouponItem(coupon.id)

  // 只有有效的优惠券才能点击跳转
  if (currentStatusTab.value === COUPON_STATE.VALID) {
    router.push({
      name: ROUTES.ADD_CHALLENGE,
      query: { couponId: coupon.id }
    })
  }
}

onMounted(() => {
  // 仅在优惠券标签激活时初始化数据
  if (props.currentMainTab === 'coupons') {
    fetchCoupons()
    fetchInviteLink()
  }
})
</script>

<style lang="scss" scoped>
.my-coupons-content-container {
  flex: 1;
  min-height: calc(100% - var(--van-nav-bar-height));
  margin: 10px 20px;
  background: $bg-dark-4;
  border-radius: 12px;
  overflow: hidden;

  .coupon-type-tabs {
    position: sticky;
    top: 0;
    z-index: 2;
    display: flex;
    justify-content: space-between;
    padding: 20px 5px;
    border-radius: 8px;

    .tab {
      color: $text-white-0;
      font-family: $font-family-bold;
      font-size: 13px;
      text-align: center;
      line-height: 15px;
      border-radius: 8px;
      cursor: pointer;

      // 设置不同tab的flex值
      &:nth-child(1) {
        flex: 1.2; // Referral Coupon
      }

      &:nth-child(2) {
        flex: 1.1; // Loyalty Coupon
      }

      &:nth-child(3) {
        flex: 1; // VIP Coupon
      }

      &.active {
        position: relative;
        color: $primary-color;

        &::after {
          position: absolute;
          bottom: -8px;
          left: 50%;
          width: 40px;
          height: 2px;
          content: '';
          transform: translateX(-50%);
          background-color: $primary-color;
          border-radius: 3px;
        }
      }
    }
  }

  .coupon-description {
    margin: 10px 10px 20px;
    padding: 16px;
    background: $bg-dark-3;
    color: $text-white-0;
    font-size: 13px;
    line-height: 20px;
    border-radius: 12px;
  }

  .invite-link {
    margin: 0 20px 20px;

    .label {
      display: flex;
      align-items: center;
      gap: 5px;
      color: $text-white-0;
      font-size: 13px;
      line-height: 20px;
      margin-bottom: 10px;

      .copy-icon {
        width: 13px;
        height: 13px;
        cursor: pointer;
        filter: brightness(0) invert(1);
      }

      .qr-icon {
        width: 16px;
        height: 16px;
        margin-left: 2px;
        color: $text-white-0;
        cursor: pointer;
      }
    }

    .invite-link-url {
      color: $text-white-0;
      font-size: 13px;
      line-height: 20px;
      word-break: break-all;
    }
  }

  .status-tabs {
    display: flex;
    gap: 8px;
    margin: 0 20px;

    .tab {
      display: flex;
      justify-content: center;
      align-items: center;
      min-width: 70px;
      height: 30px;
      padding: 8px 25px;
      background: $bg-dark-3;
      color: $text-white-0;
      font-size: 13px;
      line-height: 15px;
      border-radius: 8px;
      cursor: pointer;

      &.active {
        background: $primary-color;
        color: $text-white-0;
      }
    }
  }

  .coupons-list {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 25px;
    padding: 16px 10px;
    overflow: hidden auto;

    .coupon-card {
      position: relative;
      display: flex;
      height: 110px;
      background: url('@/assets/images/bg_coupon_new.png') no-repeat center/cover;
      border-radius: 12px;
      overflow: hidden;

      &.expired {
        filter: grayscale(100%);
      }

      .left-part {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 55%;
        padding: 15px 0;

        .type {
          background: linear-gradient(105deg, #1900c4 5.36%, #0c005e 86.52%);
          color: $primary-color;
          font-family: $font-family-bold;
          font-family: Poppins;
          font-size: 31.392px;
          font-weight: 700;
          text-align: center;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-style: normal;
          line-height: normal;
        }

        .name {
          position: absolute;
          bottom: 15px;
          color: $text-white-0;
          font-size: 13px;
          line-height: 15px;
          margin-top: 4px;

          &::before,
          &::after {
            position: absolute;
            top: 50%;
            width: 38px;
            height: 1px;
            content: '';
            background: linear-gradient(
              90deg,
              transparent 0%,
              $text-white-0 20%,
              $text-white-0 80%,
              transparent 100%
            );
          }

          &::before {
            right: calc(100% + 8px);
            transform: scaleX(-1);
          }

          &::after {
            left: calc(100% + 8px);
          }
        }
      }

      .right-part {
        display: flex;
        flex-direction: column;
        justify-content: center;
        flex: 1;
        padding: 15px 20px;

        .account-size,
        .expire-time {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 2px;
          margin-bottom: 10px;

          .label {
            color: rgb(255 255 255 / 80%);
            font-size: 10px;
            line-height: 13px;
          }

          .value {
            color: $text-white-0;
            font-size: 10px;
            line-height: 13px;
            text-align: center;
            white-space: nowrap;
          }
        }

        .account-size {
          display: flex;
          align-items: center;
          gap: 5px;

          .value {
            font-family: $font-family-bold;
            font-size: 16px;
            line-height: 19px;
          }
        }

        .expire-time {
          margin-bottom: 0;
        }
      }
    }

    .no-data-container {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 10px;

      .coupon-text {
        position: absolute;
        top: 63%;
        left: 47.5%;
        color: #cd6e5c;
        font-family: $font-family-sf-heavy;
        font-size: 12px;
        font-weight: bold;
        text-align: center;
        max-width: 60px;
        transform: translate(-50%, -50%);
        line-height: 15px;
      }

      .no-data-text {
        position: absolute;
        bottom: 0;
        left: 48%;
        color: rgb(255 255 255 / 80%);
        font-family: $font-family-sf-medium;
        font-size: 12px;
        transform: translate(-50%, -50%);
        line-height: 15px;
      }
    }
  }
}
</style>
