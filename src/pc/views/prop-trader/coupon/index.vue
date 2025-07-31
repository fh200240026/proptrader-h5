<template>
  <div class="coupon-con">
    <el-tabs v-model="currentTypeTab" class="coupon-tabs">
      <el-tab-pane
        v-for="item in typeTabs"
        :key="item.value"
        :label="item.label"
        :name="item.value"
      ></el-tab-pane>
    </el-tabs>
    <el-card style="margin-bottom: 20px" class="dark-card">
      <div class="coupon-description">{{ currentDescription }}</div>
      <!-- 邀请链接 -->
      <div class="invite-link" v-if="currentTypeTab === COUPON_TYPE.REFERRAL">
        <div class="label">
          {{ t('MY_COUPONS.LABELS.INVITE_LINK') }}
        </div>
        <div class="invite-link-url">
          {{ inviteLink }}
        </div>
        <span>
          <img
            src="@/assets/images/icon_copy@2x.png"
            class="copy-icon"
            v-touch
            v-clipboard="'invite-link-url'"
        /></span>
      </div>
    </el-card>

    <el-radio-group v-model="currentStatusTab" class="coupon-radio">
      <el-radio-button
        v-for="item in statusTabs"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-radio-group>
    <div
      v-el-loading="{
        show: myCouponsLoading,
        background: 'rgba(0, 0, 0, 0.7)'
      }"
      class="coupons-list"
    >
      <el-empty v-if="coupons.length === 0" :image-size="100" />
      <el-row v-else :gutter="20">
        <el-col
          v-for="coupon in coupons"
          :key="coupon.id"
          :span="24"
          :md="12"
          :xxl="8"
          style="margin-bottom: 20px"
        >
          <coupon-card
            :key="index"
            :coupon="coupon"
            :is-expired="currentStatusTab !== COUPON_STATE.VALID"
            @click="handleCouponClick(coupon)"
          />
        </el-col>
      </el-row>
      <div class="coupons-footer">
        <el-pagination
          class="coupons-pagination"
          layout="prev, pager, next"
          :total="pageData.total"
          :page-size="pageData.pageSize"
          v-model:current-page="pageData.current"
          @current-change="fetchCoupons"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { getInviteLinkApi } from '@/server/api/get-invite-link'
import { COUPON_STATE, COUPON_TYPE } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import { useMyCouponsStore } from '@/stores/get-my-coupons'
import CouponCard from './CouponCard.vue'

const router = useRouter()
const { t } = useI18n()

// 优惠券类型标签
const typeTabs = [
  // { label: t('MY_COUPONS.TABS.REFERRAL'), value: COUPON_TYPE.REFERRAL },
  { label: t('MY_COUPONS.TABS.LOYALTY'), value: COUPON_TYPE.LOYALTY },
  { label: t('MY_COUPONS.TABS.VIP'), value: COUPON_TYPE.VIP }
]
const currentTypeTab = ref(typeTabs[0].value)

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

// 状态标签
const statusTabs = [
  { label: t('MY_COUPONS.STATUS.VALID'), value: COUPON_STATE.VALID },
  { label: t('MY_COUPONS.STATUS.USED'), value: COUPON_STATE.USED },
  { label: t('MY_COUPONS.STATUS.EXPIRED'), value: COUPON_STATE.INVALID }
]
const currentStatusTab = ref(COUPON_STATE.VALID)

// 邀请链接
const inviteLink = ref('')

// 获取邀请链接
const fetchInviteLink = async () => {
  try {
    const result = await getInviteLinkApi()
    inviteLink.value = result.data
  } catch (error) {
    console.error('获取邀请链接失败:', error)
  }
}

// 获取优惠券列表
const myCouponsStore = useMyCouponsStore()
const { loading: myCouponsLoading } = storeToRefs(myCouponsStore)
const pageData = ref({
  total: 0,
  current: 1,
  pageSize: 10
})
const coupons = ref([])
const fetchCoupons = async () => {
  const result = await myCouponsStore.fetchMyCoupons({
    page: pageData.value.current,
    limit: pageData.value.pageSize,
    state: currentStatusTab.value,
    type: currentTypeTab.value
  })

  // 更新数据条数
  pageData.value.total = result.dataCount

  // 处理数据合并
  coupons.value = result.data
}

// 处理优惠券点击事件
const handleCouponClick = coupon => {
  // 只有有效的优惠券才能点击跳转
  if (currentStatusTab.value !== COUPON_STATE.VALID) {
    return
  }

  // 根据优惠券适用的挑战类型，选择第一个可用的
  let challengeType = 0 // 默认2步挑战

  // 如果优惠券有challengeType字段，使用该值
  if (coupon.challengeType !== undefined && coupon.challengeType !== null) {
    challengeType = coupon.challengeType
  } else {
    // 否则根据优惠券类型设置默认挑战类型
    switch (coupon.type) {
      case COUPON_TYPE.LOYALTY:
        challengeType = 0 // 2步挑战
        break
      case COUPON_TYPE.VIP:
        challengeType = 1 // 1步挑战
        break
      default:
        challengeType = 0 // 默认2步挑战
    }
  }

  // 跳转到PC购买页面，携带优惠券ID和挑战类型
  router.push({
    name: ROUTES.PC.ADD_CHALLENGE,
    query: {
      couponId: coupon.id,
      challengeType: challengeType,
      // 如果优惠券有适用的账户余额，也传递过去
      ...(coupon.accountSize && { balance: coupon.accountSize })
    }
  })
}

watch([() => currentStatusTab.value, () => currentTypeTab.value], () => {
  pageData.value.current = 1
  fetchCoupons()
})

onMounted(() => {
  fetchInviteLink()
  fetchCoupons()
})
</script>

<style lang="scss" scoped>
.coupon-con {
  padding: 30px;

  :deep(.coupon-radio) {
    background-color: $bg-dark-13;

    .el-radio-button {
      --el-button-bg-color: #131925;
      --el-button-text-color: #fff;
      --el-border: 1px solid #131925;
      --el-radio-button-checked-bg-color: #172542;
      --el-radio-button-checked-border-color: #172542;
    }
  }

  .coupon-description {
    color: #fff;
    font-size: 12px;
  }

  .invite-link {
    display: flex;
    align-items: center;
    margin: 20px 0 0;
    font-weight: bold;
    flex-wrap: wrap;

    .label {
      display: flex;
      align-items: center;
      gap: 5px;
      color: #000;
      font-size: 13px;
      line-height: 20px;
      margin-right: 10px;
    }

    .invite-link-url {
      color: #000;
      font-size: 13px;
      line-height: 20px;
      word-break: break-all;
    }

    .copy-icon {
      width: 13px;
      height: 13px;
      cursor: pointer;
      margin-left: 5px;
    }
  }

  .coupons-list {
    padding-top: 20px;
  }

  .coupons-footer {
    display: flex;
    justify-content: flex-end;

    :deep(.coupons-pagination) {
      > button {
        background-color: transparent;
      }
    }
  }
}
</style>
