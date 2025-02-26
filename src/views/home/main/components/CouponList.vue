<template>
  <div class="coupon-list" v-pseudo-class:before="'gradient-bg-header'">
    <h3 class="title">{{ t('COUPONS.TITLE') }}</h3>

    <div class="coupon-container">
      <!-- 推荐优惠券 -->
      <div class="referral-coupon">
        <div class="coupon-title">{{ t('COUPONS.REFERRAL.TITLE') }}</div>
        <div
          class="coupon-content"
          :class="{ 'has-coupon': firstReferralCoupon }"
          @click="navigateToMyCoupons(COUPON_TYPE.REFERRAL)"
        >
          <template v-if="loading">
            <van-loading type="spinner" color="#F26443" />
          </template>
          <template v-else-if="firstReferralCoupon">
            <div class="left">${{ firstReferralCoupon.accountSize }}</div>
            <div class="right">
              <div class="free">{{ t('COUPONS.REFERRAL.FREE') }}</div>
              <div class="desc">{{ t('COUPONS.REFERRAL.ACCOUNT_SIZE') }}</div>
            </div>
          </template>
          <div v-else class="empty-text">
            {{ t('COUPONS.REFERRAL.EMPTY_TEXT') }}
          </div>
        </div>
        <div class="copy-link" :class="{ disabled: copyLinkLoading }" @click="handleCopyLink">
          {{ t('COUPONS.REFERRAL.COPY_LINK') }}
          <img src="@/assets/images/icon_jiantoutiaozhuan@2x.png" alt="copy" />
        </div>
      </div>

      <!-- 其他优惠券 -->
      <div class="other-coupons">
        <div
          v-for="item in otherCoupons"
          :key="item.type"
          class="coupon-item"
          @click="
            navigateToMyCoupons(item.type === 'loyalty' ? COUPON_TYPE.LOYALTY : COUPON_TYPE.VIP)
          "
        >
          <div class="coupon-title">{{ item.title }}</div>
          <div class="usage">
            {{ item.count }} {{ item.toBeUsedText }}
            <img src="@/assets/images/icon_jiantoutiaozhuan@2x.png" :alt="item.type" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onDeactivated, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import { COUPON_TYPE } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'

const { t } = useI18n()

const props = defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  coupons: {
    type: Object,
    default: () => ({
      type: '',
      typeStr: '',
      discountRate: 0,
      expirationTime: '',
      accountSize: 0,
      invitationLink: '',
      referralNum: 0,
      loyaltyNum: 0,
      vipNum: 0
    })
  }
})

const router = useRouter()
const copyLinkLoading = ref(false)
const localCoupons = ref(props.coupons)

// 监听 props.coupons 的变化
watch(
  () => props.coupons,
  newValue => {
    console.log('CouponList watch coupons - 更新数据')
    localCoupons.value = newValue
  },
  { deep: true }
)

// 获取第一张推荐优惠券
const firstReferralCoupon = computed(() => {
  if (localCoupons.value.referralNum > 0) {
    return {
      accountSize: localCoupons.value.accountSize,
      type: COUPON_TYPE.REFERRAL
    }
  }
  return null
})

// 复制链接
const handleCopyLink = async () => {
  if (copyLinkLoading.value) return

  try {
    copyLinkLoading.value = true
    await navigator.clipboard.writeText(props.coupons.invitationLink || '')
    showToast(t('COMMON.COPY_SUCCESS'))
  } catch (error) {
    showToast(t('ERRORS.COPY.LINK_FAILED'))
  } finally {
    copyLinkLoading.value = false
  }
}

// 其他优惠券配置
const otherCoupons = computed(() => [
  {
    type: 'loyalty',
    title: t('COUPONS.LOYALTY.TITLE'),
    count: props.coupons.loyaltyNum || 0,
    toBeUsedText: t('COUPONS.LOYALTY.TO_BE_USED')
  },
  {
    type: 'vip',
    title: t('COUPONS.VIP.TITLE'),
    count: props.coupons.vipNum || 0,
    toBeUsedText: t('COUPONS.VIP.TO_BE_USED')
  }
])

// 跳转到优惠券页面
const navigateToMyCoupons = (type = COUPON_TYPE.REFERRAL) => {
  router.push({
    name: ROUTES.MY_COUPONS,
    query: { type }
  })
}

// 在组件停用时清空数据
onDeactivated(() => {
  console.log('CouponList onDeactivated - 清空数据')
  localCoupons.value = {
    type: '',
    typeStr: '',
    discountRate: 0,
    expirationTime: '',
    accountSize: 0,
    invitationLink: '',
    referralNum: 0,
    loyaltyNum: 0,
    vipNum: 0
  }
})
</script>

<style lang="scss" scoped>
.coupon-list {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 25px;
  padding: 20px 10px;
  border-radius: 30px;

  // background: url('@images/pic_bg_my coupons@2x.png') 100% no-repeat;
  // background-size: 100% 100%;
  background: $bg-dark-4;

  .title {
    width: 100%;
    padding: 0 16px;
    color: #fff;
    font-family: $font-family-bold;
    font-size: 18px;
    text-align: left;
  }

  .coupon-container {
    width: 325px;
    margin: 16px 0 0;
    padding: 0 16px;
  }

  .referral-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 16px;
    background: #fff;
    border-radius: 30px;
  }

  .referral-coupon {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 16px;
    background: #fff;
    margin-bottom: 12px;
    border-radius: 30px;

    .coupon-title {
      color: $text-black-1;
      font-family: $font-family-bold;
      font-size: 14px;
      margin-bottom: 8px;
    }

    .coupon-content {
      display: flex;
      justify-content: space-around;
      align-items: center;
      width: 100%;
      height: 60px;
      margin-bottom: 8px;

      &.has-coupon {
        background: url('@/assets/images/pic_bg_coupon@2x.png') no-repeat center/100% 100%;
      }

      .empty-text {
        width: 100%;
        color: $primary-color;
        font-family: $font-family-bold;
        font-size: 14px;
        text-align: center;
      }

      :deep(.van-loading) {
        color: $primary-color;
      }

      .left {
        color: $text-black-1;
        font-family: $font-family-bold;
        font-size: 24px;
        margin-left: -12px;
      }

      .right {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        .free {
          color: #fff;
          font-family: $font-family-bold;
          font-size: 16px;
        }

        .desc {
          color: #fff;
          font-size: 12px;
        }
      }
    }

    .copy-link {
      display: flex;
      justify-content: center;
      align-items: center;
      color: $primary-color;
      font-size: 12px;
      text-align: center;
      gap: 4px;
      cursor: pointer;

      &.disabled {
        opacity: 0.5;
        pointer-events: none;
      }

      img {
        width: 12px;
        height: 7px;
        margin: 2px 0 0 2px;
      }
    }
  }

  .other-coupons {
    display: flex;
    gap: 12px;

    .coupon-item {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      flex: 1;
      height: 75px;
      padding: 12px;
      background: rgb(255 252 252 / 8%);
      border-radius: 24px;
      border: none;

      &::before {
        position: absolute;
        z-index: 0;
        background: linear-gradient(153deg, rgb(246 230 229 / 100%), rgb(242 100 67 / 100%))
          border-box;
        content: '';
        inset: 0;
        border-radius: 24px;
        border: 1px solid transparent;
        mask:
          linear-gradient(#fff 0 0) padding-box,
          linear-gradient(#fff 0 0);
        mask-composite: exclude;
      }

      .coupon-title {
        position: relative;
        z-index: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #fff;
        font-family: $font-family-bold;
        font-size: 14px;
        margin-bottom: 8px;
      }

      .usage {
        position: relative;
        z-index: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 120px;
        height: 20px;
        background: #fff;
        color: $primary-color-2;
        font-size: 12px;
        gap: 4px;
        border-radius: 10px;

        img {
          width: 12px;
          height: 7px;
          margin: 2px 0 0 2px;
        }
      }
    }
  }
}
</style>
