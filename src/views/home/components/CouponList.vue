<template>
  <div class="coupon-list">
    <h3 class="title">{{ TEXTS.COUPONS.TITLE }}</h3>

    <div class="coupon-container">
      <!-- 推荐优惠券 -->
      <div class="referral-coupon">
        <div class="coupon-title">{{ TEXTS.COUPONS.REFERRAL.TITLE }}</div>
        <div class="coupon-content">
          <div class="left">${{ couponData.referralAmount }}</div>
          <div class="right">
            <div class="free">{{ TEXTS.COUPONS.REFERRAL.FREE }}</div>
            <div class="desc">{{ TEXTS.COUPONS.REFERRAL.ACCOUNT_SIZE }}</div>
          </div>
        </div>
        <div class="copy-link">
          {{ TEXTS.COUPONS.REFERRAL.COPY_LINK }}
          <img src="@/assets/images/icon_jiantoutiaozhuan@2x.png" alt="copy" />
        </div>
      </div>

      <!-- 其他优惠券 -->
      <div class="other-coupons">
        <div v-for="item in otherCoupons" :key="item.type" class="coupon-item">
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
import { ref, computed } from 'vue'
import { TEXTS } from '@/constants/texts'

// 模拟后端数据
const couponData = ref({
  referralAmount: 5000,
  loyaltyCount: 1,
  vipCount: 2
})

// 其他优惠券配置
const otherCoupons = computed(() => [
  {
    type: 'loyalty',
    title: TEXTS.COUPONS.LOYALTY.TITLE,
    count: couponData.value.loyaltyCount,
    toBeUsedText: TEXTS.COUPONS.LOYALTY.TO_BE_USED
  },
  {
    type: 'vip',
    title: TEXTS.COUPONS.VIP.TITLE,
    count: couponData.value.vipCount,
    toBeUsedText: TEXTS.COUPONS.VIP.TO_BE_USED
  }
])

// 实际项目中可能是这样:
// const couponData = ref({})
//
// onMounted(async () => {
//   const response = await getCouponData()
//   couponData.value = response.data
// })
</script>

<style lang="scss" scoped>
.coupon-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 25px;
  background: rgb(255 252 252 / 8%);
  border-radius: 30px;
  padding: 16px;

  .title {
    font-size: 18px;
    font-weight: bold;
    color: #fff;
    margin: 0 16px;
    width: 100%;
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
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 16px;
    background: #fff;
    border-radius: 30px;
  }

  .referral-coupon {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin-bottom: 12px;
    padding: 16px;
    background: #fff;
    border-radius: 30px;

    .coupon-title {
      font-size: 14px;
      font-weight: bold;
      color: #03242a;
      margin-bottom: 8px;
    }

    .coupon-content {
      display: flex;
      justify-content: space-around;
      align-items: center;
      width: 100%;
      height: 60px;
      margin-bottom: 8px;
      background: url('@/assets/images/pic_bg_coupon@2x.png') no-repeat center/100% 100%;

      .left {
        margin-left: -12px;
        font-size: 24px;
        font-weight: bold;
        color: #03242a;
      }

      .right {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        .free {
          color: #fff;
          font-size: 16px;
          font-weight: bold;
        }

        .desc {
          color: #fff;
          font-size: 12px;
        }
      }
    }

    .copy-link {
      color: #ff6b35;
      font-size: 12px;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;

      img {
        margin: 2px 0 0 2px;
        width: 12px;
        height: 7px;
      }
    }
  }

  .other-coupons {
    display: flex;
    gap: 12px;

    .coupon-item {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      flex: 1;
      height: 75px;
      padding: 12px;
      background: rgb(255 252 252 / 8%);
      border-radius: 24px;
      position: relative;
      border: none;

      &::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: 24px;
        border: 1px solid transparent;
        background: linear-gradient(153deg, rgb(246 230 229 / 100%), rgb(242 100 67 / 100%))
          border-box;
        mask:
          linear-gradient(#fff 0 0) padding-box,
          linear-gradient(#fff 0 0);
        mask-composite: exclude;
        z-index: 0;
      }

      .coupon-title {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1;
        font-size: 14px;
        font-weight: bold;
        color: #fff;
        margin-bottom: 8px;
      }

      .usage {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1;
        width: 120px;
        height: 20px;
        gap: 4px;
        color: #f26443;
        font-size: 12px;
        background: #fff;
        border-radius: 10px;

        img {
          margin: 2px 0 0 2px;
          width: 12px;
          height: 7px;
        }
      }
    }
  }
}
</style>
