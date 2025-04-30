<template>
  <div class="pay-later">
    <!-- 背景图片 -->
    <div class="pay-later-content-container">
      <!-- 导航栏 -->
      <NavBar :title="t('PAY_LATER.TITLE')" :showBack="true" bgColor="transparent" :fixed="false" />

      <img
        class="background-image"
        src="@/assets/images/pay-later/pay-later-background@2x_high.jpg"
        alt=""
      />

      <!-- 上半部分：账户卡片 -->
      <AccountCard />

      <!-- 下半部分：领取时间 -->
      <ClaimTime @claim-now="handleClaimNow" @countdown-end="handleCountdownEnd" />

      <!-- 结果弹窗 -->
      <ReceiveResultDialog
        v-model="showResultDialog"
        :result-type="resultType"
        :selected-account-size="payLaterStore.payLaterData.selectedAccountSize"
        @primary-action="handleResultPrimaryAction"
        @secondary-action="handleResultSecondaryAction"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onActivated } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import NavBar from '@/components/common/NavBar.vue'
import AccountCard from './AccountCard.vue'
import ClaimTime from './ClaimTime.vue'
import ReceiveResultDialog from './ReceiveResultDialog.vue'
import { usePayLaterStore } from '@/stores/pay-later'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { POPUP_BURIAL_POINT_TYPE } from '@/constants/enums'

const { t } = useI18n()
const router = useRouter()
const payLaterStore = usePayLaterStore()
const loading = ref(false)

// 添加结果弹窗状态
const showResultDialog = ref(false)
const resultType = ref(0)

// 领取按钮点击事件
const handleClaimNow = result => {
  resultType.value = result
  showResultDialog.value = true
}

// 倒计时结束回调
const handleCountdownEnd = () => {
  console.log('Parent: 倒计时结束')
  // 倒计时结束后刷新页面数据
  fetchAllData()
}

// 主按钮点击事件
const handleResultPrimaryAction = type => {
  // 根据不同结果类型处理
  if (type === payLaterStore.USER_CLAIM_RESULT.SOLD_OUT) {
    // 已领完逻辑处理
  }
}

// 次要按钮点击事件
const handleResultSecondaryAction = () => {
  // 关闭弹窗即可，不做其他处理
}

// 获取所有必要数据的方法
const fetchAllData = async () => {
  if (loading.value) return

  loading.value = true
  try {
    // 获取所有需要的数据
    await payLaterStore.fetchPayLaterDetail()
  } catch (error) {
    console.error('Failed to fetch required data:', error)
  } finally {
    loading.value = false
  }
}

// 组件挂载时获取数据
onMounted(async () => {
  // 记录页面浏览埋点
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.PAY_LATER_ACCOUNT_GIVE_PAGE_SHOW
    })
  )
  await fetchAllData()
  // 测试用
  // handleClaimNow(payLaterStore.USER_CLAIM_RESULT.SUCCESS)
})
</script>

<style lang="scss" scoped>
.pay-later {
  position: relative;
  height: 100%;
  overflow: hidden;
  font-family: $font-family-sf-pro-display;
  background-color: #fff;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display;
  }

  .van-nav-bar {
    position: relative;
    z-index: 10;

    // padding: 5px 0 0;
    background-color: transparent !important;

    :deep(.van-nav-bar__content) {
      background-color: transparent !important;
    }
  }

  .pay-later-content-container {
    position: relative;
    z-index: 1;
    width: 100%;
    height: calc(100% - env(safe-area-inset-top) + env(safe-area-inset-bottom));
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    padding-top: calc(env(safe-area-inset-top));
    padding-bottom: calc(env(safe-area-inset-bottom));

    // 背景图片
    .background-image {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 0;
      width: 100%;
      object-fit: contain;
    }

    // &::after {
    //   position: absolute;
    //   top: 0;
    //   left: 0;
    //   z-index: -1;
    //   width: 100%;
    //   height: 100%;
    //   content: '';
    //   background-image: url('@/assets/images/pay-later/pay-later-background@2x_high.jpg');
    //   background-size: contain;
    //   background-position: center center;
    //   background-repeat: no-repeat;
    // }
  }
}
</style>
