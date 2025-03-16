<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="canCloseOnOverlay"
    class-name="ad-modal"
    @closed="handleDialogClosed"
  >
    <div v-if="currentPopUp" class="ad-content">
      <component
        :is="getPopupComponent(currentPopUp.name)"
        :popup-data="currentPopUp"
        v-model:canClose="popupCanClose"
        @close="handleClose"
      />
    </div>
  </van-dialog>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { POPUP_EVENTS } from '@/constants/enums'
import AdDialogContentType4 from './AdDialogContentType_4.vue'
import AdDialogContentType5 from './AdDialogContentType_5.vue'
import AdDialogContentType6 from './AdDialogContentType_6.vue'
import { ROUTES } from '@/constants/routes'
import {
  addPopupListener,
  removePopupListener,
  triggerPopup,
  triggerPopupClosed
} from '@/utils/popup-event'

const emit = defineEmits(['closed', 'update:show'])
const router = useRouter()

// 弹窗类型与组件的映射
const POPUP_COMPONENTS = {
  [POPUP_EVENTS.FREE_TRIAL_CONGRATULATION]: AdDialogContentType5,
  [POPUP_EVENTS.PAY_SUCCESS_CONGRATULATION]: AdDialogContentType6,
  [POPUP_EVENTS.ACCOUNT_DISCOUNT]: AdDialogContentType4,
  [POPUP_EVENTS.ACCOUNT_BUY_ONE_GET_ONE]: AdDialogContentType6
}

// 弹窗类型映射配置
const POPUP_TYPE_MAP = {
  [POPUP_EVENTS.FREE_TRIAL_CONGRATULATION]: {
    name: POPUP_EVENTS.FREE_TRIAL_CONGRATULATION,
    linkType: 0,
    link: ROUTES.ADD_CHALLENGE
  },
  [POPUP_EVENTS.PAY_SUCCESS_CONGRATULATION]: {
    name: POPUP_EVENTS.PAY_SUCCESS_CONGRATULATION,
    linkType: 0,
    link: ROUTES.ADD_CHALLENGE
  },
  [POPUP_EVENTS.ACCOUNT_DISCOUNT]: {
    name: POPUP_EVENTS.ACCOUNT_DISCOUNT,
    linkType: 0,
    link: ROUTES.ADD_CHALLENGE
  },
  [POPUP_EVENTS.ACCOUNT_BUY_ONE_GET_ONE]: {
    name: POPUP_EVENTS.ACCOUNT_BUY_ONE_GET_ONE,
    linkType: 0,
    link: ROUTES.ADD_CHALLENGE
  }
}

const show = ref(false)
const currentPopUp = ref(null)
const popupCanClose = ref(false)
const popupQueue = ref([])

// 是否允许点击遮罩层关闭
const canCloseOnOverlay = computed(() => {
  return popupCanClose.value
})

// 根据弹窗name获取对应的组件
const getPopupComponent = name => {
  return POPUP_COMPONENTS[name] || null
}

// 显示下一个弹窗
const showNextPopup = () => {
  if (popupQueue.value.length > 0) {
    const nextPopup = popupQueue.value[0]
    currentPopUp.value = POPUP_TYPE_MAP[nextPopup]
    show.value = true
    emit('update:show', true)
  }
}

// 显示即时弹窗
const showInstantPopup = popupName => {
  console.log('Showing instant popup:', popupName)
  if (!POPUP_TYPE_MAP[popupName]) return

  // 将弹窗添加到队列
  popupQueue.value.push(popupName)

  // 如果当前没有显示弹窗，则显示队列中的第一个
  if (!show.value) {
    showNextPopup()
  }
}

// 弹窗事件处理映射
const POPUP_HANDLERS_MAP = {
  [POPUP_EVENTS.FREE_TRIAL_CONGRATULATION]: {
    event: POPUP_EVENTS.FREE_TRIAL_CONGRATULATION
  },
  [POPUP_EVENTS.PAY_SUCCESS_CONGRATULATION]: {
    event: POPUP_EVENTS.PAY_SUCCESS_CONGRATULATION
  },
  [POPUP_EVENTS.ACCOUNT_DISCOUNT]: {
    event: POPUP_EVENTS.ACCOUNT_DISCOUNT
  },
  [POPUP_EVENTS.ACCOUNT_BUY_ONE_GET_ONE]: {
    event: POPUP_EVENTS.ACCOUNT_BUY_ONE_GET_ONE
  }
}

// 存储事件处理函数的引用
const eventHandlers = new Map()

// 通用的事件处理函数创建器
const createEventHandler = config => {
  const handler = () => {
    console.log(config.log)
    showInstantPopup(config.event)
  }
  return handler
}

// 监听弹窗事件
onMounted(() => {
  Object.entries(POPUP_HANDLERS_MAP).forEach(([event, config]) => {
    const handler = createEventHandler(config)
    eventHandlers.set(event, handler)
    addPopupListener(event, handler)
  })
})

onBeforeUnmount(() => {
  eventHandlers.forEach((handler, event) => {
    removePopupListener(event, handler)
  })
  eventHandlers.clear()
})

// 处理弹窗关闭
const handleClose = () => {
  show.value = false
  emit('update:show', false)
}

// 弹窗完全关闭后的回调
const handleDialogClosed = () => {
  // 移除当前弹窗
  popupQueue.value.shift()
  currentPopUp.value = null
  popupCanClose.value = false
  emit('closed')
  // 触发全局关闭事件
  triggerPopupClosed()

  // 显示队列中的下一个弹窗
  setTimeout(() => {
    showNextPopup()
  }, 300)
}
</script>

<style lang="scss" scoped>
.ad-content {
  width: 100%;
  height: 100%;
}
</style>

<style lang="scss">
.ad-modal {
  top: 50% !important;
  z-index: 2001;
  display: flex;
  align-items: center;
  width: 100% !important;
  height: 100%;
  margin: 0;

  // max-width: calc(100% - 40px) !important;
  max-width: 100% !important;
  background-color: transparent !important;
  pointer-events: none;

  .van-dialog__content {
    position: relative;
    width: 100%;
    background-color: transparent;
    pointer-events: auto;
  }

  .van-dialog__footer {
    display: none;
  }
}
</style>
