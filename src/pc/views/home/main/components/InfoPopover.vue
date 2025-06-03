<template>
  <div class="info-popover-wrapper" :class="{ 'info-visible': localVisible }">
    <div v-show="localVisible" ref="popoverRef" class="pc-info-popover" :style="popoverStyle">
      <div class="el-popover__title" v-if="title">{{ title }}</div>
      <div class="pc-popover-close" @click.stop="closePopover">
        <van-icon name="cross" />
      </div>
      <div class="pc-popover-content" v-html="content"></div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted, nextTick, onUnmounted } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: ''
  },
  content: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'long'
  },
  triggerEl: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['update:visible'])

// 创建本地状态来跟踪visible的值
const localVisible = ref(props.visible)
// 弹窗DOM引用
const popoverRef = ref(null)
// 弹窗样式
const popoverStyle = ref({
  width: '320px',
  position: 'absolute',
  top: '0px',
  left: '0px',
  zIndex: '2000',
  transformOrigin: 'center left',
  display: 'none'
})

// 监听props.visible的变化，更新本地状态
watch(
  () => props.visible,
  newValue => {
    localVisible.value = newValue

    if (newValue) {
      // 显示弹窗时，首先应用宽度
      nextTick(() => {
        // 先设置宽度和内容
        popoverStyle.value = {
          ...popoverStyle.value,
          width: calculateWidth(),
          display: 'block'
        }

        // 内容渲染后再计算位置
        nextTick(() => {
          updatePopoverPosition()
        })
      })
    }
  }
)

// 监听triggerEl的变化
watch(
  () => props.triggerEl,
  newEl => {
    if (newEl && localVisible.value) {
      // 延迟一帧，确保DOM已更新
      requestAnimationFrame(() => {
        updatePopoverPosition()
      })
    }
  }
)

// 专门用于关闭按钮的方法
const closePopover = () => {
  localVisible.value = false
  emit('update:visible', false)
}

// 计算弹窗宽度
const calculateWidth = () => {
  const contentLength = props.content?.length || 0
  if (contentLength > 500) {
    return '500px'
  } else if (contentLength > 300) {
    return '400px'
  } else {
    return '320px'
  }
}

// 更新弹窗位置
const updatePopoverPosition = () => {
  if (!props.triggerEl || !popoverRef.value) return

  // 获取触发元素位置
  const triggerRect = props.triggerEl.getBoundingClientRect()

  // 确保弹窗已经渲染并有正确的尺寸
  const popoverRect = popoverRef.value.getBoundingClientRect()
  const popoverWidth = popoverRect.width || parseInt(calculateWidth())
  const popoverHeight = popoverRect.height

  // 默认显示在问号图标右侧
  const gap = 12 // 间隙

  // 计算相对于文档的绝对位置
  const container = document.querySelector('.pc-account-size-container')
  const containerRect = container ? container.getBoundingClientRect() : { left: 0, top: 0 }

  let left = triggerRect.right + gap - containerRect.left
  let top = triggerRect.top + triggerRect.height / 2 - popoverHeight / 2 - containerRect.top

  // 检查是否会超出容器右侧
  const containerWidth = container ? container.offsetWidth : window.innerWidth
  if (left + popoverWidth > containerWidth) {
    // 如果超出右侧，则显示在左侧
    left = triggerRect.left - popoverWidth - gap - containerRect.left
  }

  // 确保弹窗不会超出顶部
  if (top < 0) {
    top = 10
  }

  // 确保弹窗不会超出底部
  const containerHeight = container ? container.offsetHeight : window.innerHeight
  if (top + popoverHeight > containerHeight) {
    top = containerHeight - popoverHeight - 10
  }

  // 更新样式
  popoverStyle.value = {
    ...popoverStyle.value,
    position: 'absolute',
    top: `${top}px`,
    left: `${left}px`
  }
}

// 处理窗口大小改变事件
const handleResize = () => {
  if (localVisible.value && props.triggerEl) {
    // 延迟一点时间让布局稳定
    setTimeout(() => {
      updatePopoverPosition()
    }, 100)
  }
}

// 监听窗口大小改变
onMounted(() => {
  window.addEventListener('resize', handleResize)
})

// 清除事件监听
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

// 根据内容长度计算宽度
const width = computed(() => {
  return calculateWidth()
})
</script>

<style lang="scss" scoped>
.info-popover-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2000;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.info-visible {
}

.pc-info-popover {
  padding: 24px;
  background: linear-gradient(180deg, #e25728 0%, #064854 100%);
  color: #fff;
  box-sizing: border-box;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgb(0 0 0 / 12%);
  pointer-events: auto;

  .el-popover__title {
    color: #fff;
    font-size: 18px;
    font-weight: 600;
    line-height: 24px;
    text-align: center;
    margin-bottom: 16px;
    padding-right: 20px;
  }

  .pc-popover-content {
    color: #fff;
    font-size: 14px;
    line-height: 1.6;
    overflow-y: auto;
    max-height: 65vh;
    opacity: 0.9;
    padding-right: 4px;
  }

  .pc-popover-close {
    position: absolute;
    top: 16px;
    right: 16px;
    z-index: 10;
    padding: 5px;
    color: #fff;
    font-size: 18px;
    cursor: pointer;
    opacity: 0.8;

    &:hover {
      opacity: 1;
    }
  }
}
</style>
