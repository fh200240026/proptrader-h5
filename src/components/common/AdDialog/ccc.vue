<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="true"
    :overlay="!isMinimized && !isOpacity"
    class-name="home-popups-dialog"
    :class="{
      'minimized-dialog': isMinimized,
      'is-opacity': isOpacity,
      'is-hidden': isMinimized && !isVisible
    }"
    @closed="handleDialogClosed"
  >
    <div
      ref="contentRef"
      class="popups-content-wrapper"
      :class="{ 'popups-content-wrapper-minimized': isMinimized }"
    >
      <div
        ref="popupsContentRef"
        class="popups-content"
        v-drag="{
          enabled: isMinimized,
          snapEnabled: true,
          scaleFactor: scaleFactor,
          position: position,
          onClick: handleClick,
          onDragEnd: onDragEnd
        }"
      >
        <div class="popups-title">
          {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.PROMOTIONS_TITLE') }}
        </div>
        <div class="popups-subtitle">
          {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.PROMOTIONS_SUBTITLE') }}
        </div>

        <div class="popup-cards">
          <!-- 先用后付的待付款弹窗 -->
          <template v-if="payLaterAccountList.length > 0">
            <div
              v-for="(account, index) in [...payLaterAccountList, ...payLaterAccountList]"
              :key="`pay-later-${index}`"
              class="popup-card-item"
              @click="handlePayLaterAccountPay(account)"
            >
              <div class="card-content">
                <div class="card-info">
                  <div class="card-title">
                    {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.PAY_LATER_ACCOUNT_PAY.TITLE') }}
                  </div>
                  <div class="card-desc">
                    {{
                      t('AD_DIALOG.HOME_POPUPS_DIALOG.PAY_LATER_ACCOUNT_PAY.DESC_SIMPLE', {
                        accountSize: account.accountSize
                      })
                    }}
                  </div>
                </div>
                <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
              </div>
            </div>
          </template>

          <!-- 1k账户首次$6.99弹窗 -->
          <div
            v-if="hasPopUp(POPUP_NAMES.FIRST_1000)"
            class="popup-card-item"
            @click="handleFirst1000"
          >
            <div class="card-content">
              <div class="card-info">
                <div class="card-title">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FIRST_1000.TITLE') }}
                </div>
                <div class="card-desc">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FIRST_1000.DESC') }}
                </div>
              </div>
              <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
            </div>
          </div>

          <!-- 先用后付领取弹窗 -->
          <div
            v-if="hasPopUp(POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE)"
            class="popup-card-item"
            @click="handlePayLaterAccountGive"
          >
            <div class="card-content">
              <div class="card-info">
                <div class="card-title">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.PAY_LATER_ACCOUNT_GIVE.TITLE') }}
                </div>
                <div class="card-desc">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.PAY_LATER_ACCOUNT_GIVE.DESC_SIMPLE') }}
                </div>
              </div>
              <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
            </div>
          </div>

          <!-- 免费500弹窗 -->
          <div v-if="hasPopUp(POPUP_NAMES.FREE_500)" class="popup-card-item" @click="handleFree500">
            <div class="card-content">
              <div class="card-info">
                <div class="card-title">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FREE_FUNDED_ACCOUNT.TITLE') }}
                </div>
                <div class="card-desc">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FREE_FUNDED_ACCOUNT.DESC') }}
                </div>
              </div>
              <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
            </div>
          </div>

          <!-- 注册组合券 -->
          <div
            v-if="hasPopUp(POPUP_NAMES.COMBINED_COUPON)"
            class="popup-card-item"
            @click="handleCombinedCoupon"
          >
            <div class="card-content">
              <div class="card-info">
                <div class="card-title">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.COMBINED_COUPON.TITLE') }}
                </div>
                <div class="card-desc">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.COMBINED_COUPON.DESC') }}
                </div>
              </div>
              <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
            </div>
          </div>

          <!-- 2k账户首次购买 -->
          <div
            v-if="hasPopUp(POPUP_NAMES.FIRST_2000)"
            class="popup-card-item"
            @click="handleFirst2000"
          >
            <div class="card-content">
              <div class="card-info">
                <div class="card-title">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FIRST_2000.TITLE') }}
                </div>
                <div class="card-desc">
                  {{ t('AD_DIALOG.HOME_POPUPS_DIALOG.FIRST_2000.DESC') }}
                </div>
              </div>
              <div class="get-btn">{{ t('AD_DIALOG.HOME_POPUPS_DIALOG.GET_IT') }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="dialog-close-btn" @click="handleClose">
        <van-icon name="cross" size="16" />
      </div>
    </div>
  </van-dialog>
  <div class="debug-info">
    <div>isVisible: {{ isVisible }}</div>
    <div>isMinimized: {{ isMinimized }}</div>
    <div>isScaling: {{ isScaling }}</div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHomeNewStore } from '@/stores/home-new'
import { POPUP_NAMES, POPUP_CODE } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import gsap from 'gsap'
// 导入自定义缩放Composable
import useElementScale from '@/composables/useElementScale'

// 获取store、router和i18n
const homeNewStore = useHomeNewStore()
const router = useRouter()
const { t } = useI18n()

// 弹窗显示状态
const show = ref(false)
const contentRef = ref(null)
const popupsContentRef = ref(null)
const isOpacity = ref(false)
const scaleFactor = ref(0.2)
// 拖动相关状态 - 简化为单一坐标
const position = ref({ x: 0, y: 0 })

// 初始化缩放Composable
const {
  isMinimized,
  isScaling,
  lastPosition,
  isVisible,
  scaleOut: elementScaleOut,
  scaleIn: elementScaleIn,
  setLastPosition
} = useElementScale({
  initialOptions: {
    toScale: scaleFactor.value, // 目标缩放比例
    fromScale: 1, // 初始缩放比例
    // 不设置默认位置，每次缩放时动态传入
    transformOrigin: '0% 0%', // 变换原点统一为左上角
    duration: 0.5, // 动画持续时间
    scrollVisibilityOptions: {
      enabled: true,
      containerSelector: '.scroll-wrapper',
      threshold: 30,
      hideDelay: 150
    },
    onScaleEnd: (direction, pos) => {
      if (direction === 'out') {
        // 缩小完成
        position.value = { ...pos }
      } else {
        // 恢复完成
        position.value = { x: 0, y: 0 }
      }
    }
  }
})

// 弹窗缩放相关方法 - 使用Composable
const popupDialogPopOut = () => {
  // 获取内容元素
  const contentElement = popupsContentRef.value

  if (!contentElement) {
    console.warn('缩小失败: 内容元素不存在')
    return
  }

  // 设置目标位置
  const targetPosition = { x: 0, y: 800 }

  console.log('开始缩小弹窗，元素状态:', {
    computed: window.getComputedStyle(contentElement).transform,
    position: position.value,
    lastPosition: lastPosition.value
  })

  // 调用Composable方法执行缩小，传入当前弹窗类型对应的位置
  const success = elementScaleOut(contentElement, {
    defaultPosition: targetPosition,
    transformOrigin: '0% 0%' // 统一变换原点为左上角
  })

  if (success) {
    console.log('缩小操作已启动，目标位置:', targetPosition)
  } else {
    console.warn('缩小操作未能启动')
  }
}

// 恢复到原来的位置 - 使用Composable
const popupDialogPopIn = () => {
  // 获取内容元素
  const contentElement = popupsContentRef.value

  if (!contentElement) {
    console.warn('放大失败: 内容元素不存在')
    return
  }

  console.log('开始放大弹窗，元素状态:', {
    computed: window.getComputedStyle(contentElement).transform,
    // position: position.value
    position: { x: 50, y: -50 }
  })

  // 调用Composable方法执行放大
  const success = elementScaleIn(contentElement)

  if (success) {
    console.log('放大操作已启动')
  } else {
    console.warn('放大操作未能启动')
  }
}

// 获取后付费账户列表
const payLaterAccountList = computed(() => {
  return homeNewStore.homeData?.payLaterAccountList || []
})

// 获取弹窗列表
const popUps = computed(() => {
  return homeNewStore.homeData?.popUps || []
})

// 检查特定弹窗类型是否存在
const hasPopUp = popupName => {
  return popUps.value.includes(popupName)
}

// 处理弹窗关闭
const handleClose = () => {
  popupDialogPopOut()
}

// 处理弹窗完全关闭后的行为
const handleDialogClosed = () => {
  // 弹窗完全关闭后的逻辑
}

// 添加点击处理函数，处理缩小状态下的点击
const handleClick = () => {
  // 仅当处于最小化状态时，才执行放大操作
  if (isMinimized.value) {
    popupDialogPopIn()
    return true
  }
  return false
}

// 处理先用后付的待付款弹窗点击
const handlePayLaterAccountPay = account => {
  // 如果处于缩小状态，点击事件已在handleClick中处理
  if (isMinimized.value) {
    return
  }

  const ftmoChallengeOrderId = account.ftmoChallengeOrderId || ''
  // 准备查询参数
  const query = {
    popupCode: POPUP_CODE.PAY_LATER_ACCOUNT_PAY
  }
  // 如果存在挑战订单ID，添加到查询参数中
  if (ftmoChallengeOrderId) {
    query.ftmoChallengeOrderId = ftmoChallengeOrderId
  }
  // 跳转到购买挑战页面
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query
  })
  show.value = false
}

// 处理1k账户首次$6.99弹窗点击
const handleFirst1000 = () => {
  // 如果处于缩小状态，点击事件已在handleClick中处理
  if (isMinimized.value) {
    return
  }

  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      type: POPUP_NAMES.FIRST_1000,
      balance: 1000
    }
  })
  show.value = false
}

// 处理先用后付领取弹窗点击
const handlePayLaterAccountGive = () => {
  // 如果处于缩小状态，点击事件已在handleClick中处理
  if (isMinimized.value) {
    return
  }

  router.push({
    name: ROUTES.PAY_LATER,
    query: {
      type: POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE
    }
  })
  show.value = false
}

// 处理免费500弹窗点击
const handleFree500 = () => {
  // 如果处于缩小状态，点击事件已在handleClick中处理
  if (isMinimized.value) {
    return
  }

  router.push({
    name: ROUTES.FREE_ACCOUNT,
    query: {
      type: POPUP_NAMES.FREE_500
    }
  })
  show.value = false
}

// 处理注册组合券点击
const handleCombinedCoupon = () => {
  // 如果处于缩小状态，点击事件已在handleClick中处理
  if (isMinimized.value) {
    return
  }

  router.push({
    name: ROUTES.PROMOTIONS,
    query: {
      type: POPUP_NAMES.COMBINED_COUPON
    }
  })
  show.value = false
}

// 处理2k账户首次购买点击
const handleFirst2000 = () => {
  // 如果处于缩小状态，点击事件已在handleClick中处理
  if (isMinimized.value) {
    return
  }

  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      type: POPUP_NAMES.FIRST_2000
    }
  })
  show.value = false
}

// 拖拽结束的处理函数
const onDragEnd = pos => {
  console.log('拖拽结束，最终位置:', pos)
  // 使用Composable的方法更新位置
  setLastPosition(pos)
  // 更新位置状态
  position.value = { ...pos }
}

// 打开弹窗的方法
const openDialog = () => {
  show.value = true
}

// 监听 homeNewStore 中的 popUps 数据变化
watch(
  () => homeNewStore.homeData,
  newData => {
    if (
      newData?.popUps?.length ||
      (newData?.payLaterAccountList && newData.payLaterAccountList.length > 0)
    ) {
      show.value = true
    }
  },
  { immediate: true }
)

watch(isMinimized, newVal => {
  if (newVal) {
    isOpacity.value = false
  }
})

// 暴露方法给父组件
defineExpose({
  openDialog
})
</script>

<style lang="scss" scoped>
.popups-content-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  transform-origin: 0% 0%; /* 统一变换原点为左上角 */
}

.popups-content-wrapper-minimized {
  display: flex;
  width: 100%;
  height: 100%;
  transform-origin: 0% 0%; /* 统一变换原点为左上角 */
  will-change: transform, opacity;
  backface-visibility: hidden;
  pointer-events: auto;
  touch-action: none; /* 防止触摸设备上的默认行为 */
}

:deep(.popup-minimized) {
  position: absolute; /* 使用绝对定位 */
  top: 0; /* 确保靠上 */
  left: 0; /* 确保靠左 */
  z-index: 2001;
  cursor: move; /* 改为move光标 */
  overflow: visible;
  transform-origin: 0% 0%; /* 统一变换原点为左上角 */
  transform: translateZ(0);
  pointer-events: auto;
  user-select: none; /* 防止拖动时选中文本 */

  .close-btn {
    display: none;
  }

  .bg-element {
    display: none;
  }
}
</style>

<style lang="scss" scoped>
.popups-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 375px;
  height: 573px;
  padding: 24px 16px;
  border-radius: 12px;
  max-height: 80vh;
  overflow-y: auto;
  background-color: transparent;
  font-family: $font-family-sf-pro-display;
  transform-origin: 0% 0%; /* 统一变换原点为左上角 */

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display;
  }

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    content: '';
    border-radius: 12px;
  }

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    content: '';
    background-image: url('@/assets/images/ad-dialog/home-popups-dialog_background@2x.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border-radius: 12px;
  }
}

.popups-title {
  width: 297px;
  background: #ffbb32;
  color: #692700;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  margin-top: 110px;
  margin-bottom: 8px;

  // -webkit-text-stroke: 0.5px #ffbb32;
  -webkit-text-stroke: 1px transparent;
  background-clip: text;
}

.popups-subtitle {
  width: 252px;
  color: #692700;
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  margin-bottom: 16px;
  line-height: 16px;
}

.popup-cards {
  height: 257px;
  overflow: hidden auto;
}

.popup-card-item {
  position: relative;
  z-index: 1;
  width: 252px;
  height: 79px;
  padding: 16px 8px;
  cursor: pointer;
  transition: transform 0.2s;
  background-color: transparent;
  overflow: hidden;

  &:not(:last-child) {
    margin-bottom: 10px;
  }

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    content: '';
    background-color: #ffaf59;
    border-radius: 8px;
  }

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    content: '';
    background-image: url('@/assets/images/ad-dialog/popup-item_background@2x.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border-radius: 8px;
  }

  &:active {
    transform: scale(0.98);
  }
}

.card-content {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
}

.card-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 12px;
}

.card-title {
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  line-height: 16px;
  margin-bottom: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 230px;
}

.card-desc {
  display: -webkit-box;
  width: 168px;
  color: #fff;
  font-size: 11px;
  font-weight: normal;
  margin-right: 8px;
  line-height: 14px;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.get-btn {
  position: absolute;
  right: 3px;
  bottom: -3px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  width: 52px;
  height: 24px;
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
  line-height: 14px;
  background-color: transparent;
  border-radius: 12px;
  border: 0.5px solid #fff;
}

.dialog-close-btn {
  position: absolute;
  bottom: -18px;
  left: 50%;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 30px;
  height: 30px;
  background: transparent;
  transform: translateX(-50%);
  border-radius: 50%;
  border: 1px solid #fff;
  cursor: pointer;

  :deep(.van-icon) {
    color: #fff;
  }

  &:active {
    opacity: 0.8;
  }
}

.debug-info {
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 2002;
  padding: 10px;
  background: rgb(0 0 0 / 70%);
  color: white;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1.5;
}
</style>

<style lang="scss">
.home-popups-dialog {
  position: relative;
  z-index: 2001;
  width: 100% !important;
  height: 100%;
  max-width: 100% !important;
  background-color: transparent !important;
  pointer-events: auto;
  overflow: visible !important;
  transform: translateZ(0); // 强制使用GPU加速
  // .van-dialog__content {
  //   padding: 0;
  //   overflow: visible;
  // }

  &.is-hidden {
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 0.2s ease,
      visibility 0.2s ease;
  }

  &.minimized-dialog {
    position: absolute; // 改用absolute定位
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none; // 确保整个弹窗容器允许点击穿透
    overflow: visible;

    // 确保容器在最小化时不会干扰内容定位
    .van-dialog__content {
      width: 100%;
      height: 100%;
      background-color: transparent;
      overflow: visible;
      pointer-events: none; // 允许点击穿透到内容以外的区域
      will-change: transform;
      transform: none;

      // 确保内部实际内容区域可接收点击
      .popups-content {
        position: relative;
        width: 100%;
        height: 100%;
        pointer-events: none; // 确保popups-content也允许点击穿透

        // 只有实际的弹窗内容可以接收点击
        > * {
          pointer-events: auto; // 只有实际内容区域接收点击
          position: relative; // 确保内容保持在正确的层级
          z-index: 2001; // 保持内容在最上层
        }
      }
    }

    &:not(.is-hidden) {
      opacity: 1;
      visibility: visible;
      transition:
        opacity 0.2s ease,
        visibility 0.2s ease;
    }
  }

  &.is-opacity {
    opacity: 0;
  }

  .van-dialog__content {
    position: relative;
    width: 100%;
    height: 100%;
    background-color: transparent;
    pointer-events: auto;
    overflow: visible;
  }

  .van-dialog__footer {
    display: none;
  }

  .van-dialog__indicator {
    width: 6px;
    height: 6px;
    background-color: rgb(255 255 255 / 40%);
    border: 1px solid rgb(0 0 0 / 10%);
    opacity: 1;
    border-radius: 50%;
    transition: all 0.3s;

    &--active {
      background-color: $primary-color;
    }
  }
}
</style>
