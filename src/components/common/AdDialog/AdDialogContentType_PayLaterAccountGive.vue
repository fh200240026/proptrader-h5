<template>
  <div class="pay-later-account-give-dialog">
    <div class="bg-wrapper">
      <img
        class="bg-img"
        src="@/assets/images/ad-dialog/popup-pay-later-account-give-dialog@2x.png"
        @load="handleImageLoad"
        v-loading="!imageLoaded"
      />

      <!-- 添加背景礼花装饰 -->
      <img
        class="firework-img bg-element"
        src="@/assets/images/ad-dialog/popup-pay-later-account-give-dialog-firework@2x.png"
      />

      <div class="header-img-wrapper">
        <img
          class="header-img"
          src="@/assets/images/ad-dialog/popup-pay-later-account-give-dialog-header@2x.png"
        />
      </div>

      <div class="dialog-content">
        <!-- 标题文本 -->
        <div class="title">
          {{ t('AD_DIALOG.PAY_LATER_ACCOUNT_GIVE.TITLE', 'You have been selected!') }}
        </div>

        <!-- 描述文本 - 使用v-html显示带高亮的文本 -->
        <div class="desc" v-html="formattedDescription"></div>

        <!-- 按钮 -->
        <div class="claim-btn" @click="handleStart">
          {{ t('AD_DIALOG.PAY_LATER_ACCOUNT_GIVE.BUTTON', 'Claim Now') }}
        </div>
      </div>
    </div>

    <div class="close-btn" v-show="imageLoaded" @click.stop="handleClose">
      <van-icon name="cross" size="14" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { POPUP_NAMES } from '@/constants/enums'
import { useI18n } from 'vue-i18n'
import { useHomeNewStore } from '@/stores/home-new'

const emit = defineEmits(['close', 'update:canClose'])
const router = useRouter()
const imageLoaded = ref(false)
const { t } = useI18n()
const homeNewStore = useHomeNewStore()

// 获取格式化的账户规模
const formattedAccountSize = computed(() => {
  // if (!homeNewStore.homeData?.payLaterAccountList?.length) {
  //   return '' // 默认值
  // }

  // // 获取第一个账户的规模（如有多个账户，可根据实际需求调整逻辑）
  // const accountSize = homeNewStore.homeData.payLaterAccountList[0].accountSize || 2000

  // // 格式化账户规模，添加美元符号和千位分隔符
  // return '$' + accountSize.toLocaleString()

  // 暂时先写死
  return '$2,000'
})

// 处理文本高亮的方法
const formatHighlightText = text => {
  return text.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="dialog-highlight">$1</span>'
  )
}

// 计算格式化后的描述文本
const formattedDescription = computed(() => {
  // 从翻译文件获取带高亮标记的文本，并直接传入账户规模作为参数
  const rawText = t('AD_DIALOG.PAY_LATER_ACCOUNT_GIVE.DESC', {
    accountSize: formattedAccountSize.value
  })
  // 应用高亮格式化
  return formatHighlightText(rawText)
})

onMounted(() => {})

const handleImageLoad = () => {
  imageLoaded.value = true
  emit('update:canClose', true)
}

const handleStart = () => {
  router.push({
    name: ROUTES.PAY_LATER,
    query: {
      popupCode: POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE
    }
  })
  emit('close')
}

const handleClose = () => {
  emit('close')
}

// 缩小状态下的点击处理方法
const handleMinimizedClick = () => {
  // 复用原有的点击处理逻辑
  handleStart()
}

// 暴露方法给父组件
defineExpose({
  handleMinimizedClick
})
</script>

<style lang="scss" scoped>
.pay-later-account-give-dialog {
  position: relative;
  width: 292px;
  height: 331px;
  overflow: visible;
  font-family: $font-family-sf-pro-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display;
  }

  .bg-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  .bg-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .firework-img {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: -1;
    width: 352px;
    height: 225px;
    margin-top: -118px;
    transform: translate(-50%, -50%);
    object-fit: contain;
    opacity: 0.8;
  }

  .header-img-wrapper {
    position: absolute;
    top: -85px;
    left: 50%;
    transform: translateX(-50%);
    z-index: -1;

    .header-img {
      width: 271px;
      height: 111px;
    }
  }

  .dialog-content {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100%;
    padding: 25px 20px 20px;
    color: #03242a;
    text-align: center;

    .title {
      margin: 15px 0;
      color: #ec421d;
      font-size: 24px;
      font-weight: 900;
      line-height: 28px;
    }

    .desc {
      padding: 20px 18px;
      color: #333;
      font-family: $font-family-sf-medium;
      font-size: 15px;
      font-weight: 500;
      line-height: 20px;
      text-align: left;
      min-height: calc(100% - 145px);

      :deep(.dialog-highlight) {
        color: #ff6060;
        font-weight: 700;
      }
    }

    .claim-btn {
      width: 212px;
      height: 48px;
      background: url('@/assets/images/ad-dialog/popup-pay-later-account-give-dialog-btn@2x.png')
        center/cover no-repeat;
      color: #fff;
      font-family: $font-family-sf-medium;
      font-size: 18px;
      font-weight: 500;
      line-height: 48px;
      border-radius: 22px;
      cursor: pointer;
      text-shadow: 0 2px 4px rgb(0 0 0 / 20%);
      margin-top: auto;
      margin-bottom: 20px;

      &:active {
        opacity: 0.9;
      }
    }
  }

  .close-btn {
    position: absolute;
    top: -50px;
    right: 0;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 24px;
    height: 24px;
    background: transparent;
    border-radius: 50%;
    border: 1px solid #fff;
    cursor: pointer;

    :deep(.van-icon) {
      color: #fff;
      padding-left: 1px;
    }

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
