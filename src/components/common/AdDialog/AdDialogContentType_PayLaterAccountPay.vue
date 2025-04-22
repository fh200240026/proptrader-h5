<template>
  <div class="pay-later-account-pay-dialog">
    <div class="common-dialog-wrapper">
      <!-- 使用CommonDialog的样式，但不使用组件本身 -->
      <div class="common-dialog-content">
        <!-- 描述文本 -->
        <div class="description" v-html="formattedDescription"></div>

        <!-- 按钮区域 -->
        <div class="buttons">
          <div class="primary-button" @click="handlePay">
            {{ t('AD_DIALOG.PAY_LATER_ACCOUNT_PAY.BUTTON', 'Pay Now') }}
          </div>
        </div>
      </div>

      <!-- type="type2"样式的关闭按钮 -->
      <div class="dialog-close-btn" @click.stop="handleClose">
        <van-icon name="cross" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHomeNewStore } from '@/stores/home-new'
import { ROUTES } from '@/constants/routes'
import { POPUP_CODE } from '@/constants/enums'

// 接收HomePopupDialog传递的props
const props = defineProps({
  popupData: {
    type: Object,
    default: () => ({})
  },
  canClose: {
    type: Boolean,
    default: true
  },
  isMinimized: {
    type: Boolean,
    default: false
  }
})

// 事件
const emit = defineEmits(['update:canClose', 'close', 'click'])
const { t } = useI18n()
const router = useRouter()
const homeNewStore = useHomeNewStore() // 获取homeNewStore

// 获取格式化的账户规模
const formattedAccountSize = computed(() => {
  if (!homeNewStore.homeData?.payLaterAccountList?.length) {
    return '' // 默认值
  }

  // 获取第一个账户的规模（如有多个账户，可根据实际需求调整逻辑）
  const accountSize = homeNewStore.homeData.payLaterAccountList[0].accountSize || 2000

  // 格式化账户规模，添加美元符号和千位分隔符
  return '$' + accountSize.toLocaleString()
})

// 处理文本高亮的方法
const formatHighlightText = text => {
  return text.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="dialog-highlight">$1</span>'
  )
}

// 格式化描述文本
const formattedDescription = computed(() => {
  // 从翻译文件获取带高亮标记的文本，并直接传入账户规模作为参数
  const rawText = t('AD_DIALOG.PAY_LATER_ACCOUNT_PAY.DESC', {
    accountSize: formattedAccountSize.value
  })

  // 应用高亮格式化
  return formatHighlightText(rawText)
})

// 处理支付按钮点击
const handlePay = () => {
  // 获取挑战订单ID
  const ftmoChallengeOrderId =
    homeNewStore.homeData.ftmoChallengeOrderId ||
    homeNewStore.homeData?.payLaterAccountList?.[0]?.ftmoChallengeOrderId ||
    ''

  // 准备查询参数
  const query = {
    popupCode: POPUP_CODE.PAY_LATER_ACCOUNT_PAY
  }

  // 如果存在挑战订单ID，添加到查询参数中
  if (ftmoChallengeOrderId) {
    query.ftmoChallengeOrderId = ftmoChallengeOrderId
  }

  // 直接跳转到购买挑战页面
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query
  })

  emit('close')
}

// 处理关闭按钮点击
const handleClose = () => {
  emit('update:canClose', true)
  emit('close')
}

// 缩小状态下的点击处理方法 - 这是给HomePopupDialog调用的
const handleMinimizedClick = () => {
  // 当弹窗处于最小化状态时点击，直接触发支付流程
  handlePay()
}

// 组件挂载时更新父组件状态
onMounted(() => {
  emit('update:canClose', true)
})

// 暴露方法给父组件
defineExpose({
  handleMinimizedClick
})
</script>

<style lang="scss" scoped>
.pay-later-account-pay-dialog {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  transform-origin: 0% 0%;

  .common-dialog-wrapper {
    position: relative;
    transform-origin: 0% 0%;
  }

  /* 以下样式从CommonDialog.vue复制而来 */
  .common-dialog-content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 294px;
    padding: 24px 18px 16px;
    font-family: $font-family-sf-pro-display;
    text-align: center;
    min-height: 214px;
    border-radius: 8px;

    *:not(.van-icon, .van-icon *) {
      font-family: $font-family-sf-pro-display;
    }

    &::before {
      position: absolute;
      top: 0;
      left: 0;
      z-index: -10;
      width: 100%;
      height: 100%;
      background-color: #fff;
      border-radius: 8px;
      content: '';
    }

    &::after {
      position: absolute;
      top: 0;
      left: 0;
      z-index: -1;
      width: 100%;
      height: 210px;
      border-radius: 8px;
      background: linear-gradient(141deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 42%),
        linear-gradient(
          203deg,
          rgb(255 243 23 / 23.5%) -2%,
          rgb(255 255 255 / 0%) 50%,
          rgb(255 255 255 / 0%) 50%
        ),
        linear-gradient(179deg, #ffd19f -17%, #fff 45%);
      content: '';
    }
  }

  .description {
    margin: 10px 0 0;
    color: rgb(0 0 0 / 80%);
    font-size: 15px;
    font-weight: normal;
    text-align: left;
    margin-bottom: 84px;
    line-height: 20px;
    min-height: 56px;

    // max-height: calc(100% - 125px);
    overflow-y: auto;
    letter-spacing: 0;

    :deep(.dialog-highlight) {
      color: #f15c43;
      font-weight: 700;
    }
  }

  .buttons {
    position: absolute;
    bottom: 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }

  .primary-button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 250px;
    height: 44px;
    margin-bottom: 16px;
    background-color: #f15c43;
    color: white;
    font-size: 18px;
    font-weight: bold;
    line-height: normal;
    border-radius: 22px;
    cursor: pointer;

    &:active {
      opacity: 0.9;
      transform: scale(0.98);
    }
  }

  /* type="type2"样式的关闭按钮 */
  .dialog-close-btn {
    position: absolute;
    top: 8px;
    right: 8px;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 22px;
    height: 22px;
    cursor: pointer;

    :deep(.van-icon) {
      color: #000;
      font-size: 16px;
    }

    &:active {
      opacity: 0.7;
    }
  }
}
</style>
