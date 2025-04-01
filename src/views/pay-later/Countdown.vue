<template>
  <div class="countdown-container">
    <div class="countdown-item" :class="{ 'with-flip': enableFlip }">
      <div class="countdown-value">{{ formattedCountdown.hours }}</div>
      <div class="countdown-label">{{ t('PAY_LATER.HOURS') }}</div>
    </div>
    <div class="countdown-separator">:</div>
    <div class="countdown-item" :class="{ 'with-flip': enableFlip }">
      <div class="countdown-value">{{ formattedCountdown.minutes }}</div>
      <div class="countdown-label">{{ t('PAY_LATER.MINUTES') }}</div>
    </div>
    <div class="countdown-separator">:</div>
    <div class="countdown-item" :class="{ 'with-flip': enableFlip }">
      <div class="countdown-value">{{ formattedCountdown.seconds }}</div>
      <div class="countdown-label">{{ t('PAY_LATER.SECONDS') }}</div>
    </div>
    <div class="countdown-item days" :class="{ 'with-flip': enableFlip }">
      <div class="countdown-value">{{ formattedCountdown.days }}</div>
      <div class="countdown-label">{{ t('PAY_LATER.DAYS') }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = defineProps({
  time: {
    type: Number,
    default: 0
  },
  enableFlip: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['end'])

// 剩余秒数
const remainingSeconds = ref(props.time)
let timer = null

// 格式化倒计时
const formattedCountdown = computed(() => {
  const days = Math.floor(remainingSeconds.value / (60 * 60 * 24))
  const hours = Math.floor((remainingSeconds.value % (60 * 60 * 24)) / (60 * 60))
  const minutes = Math.floor((remainingSeconds.value % (60 * 60)) / 60)
  const seconds = Math.floor(remainingSeconds.value % 60)

  return {
    days: days.toString().padStart(2, '0'),
    hours: hours.toString().padStart(2, '0'),
    minutes: minutes.toString().padStart(2, '0'),
    seconds: seconds.toString().padStart(2, '0')
  }
})

// 启动倒计时
const startCountdown = () => {
  if (timer) clearInterval(timer)

  timer = setInterval(() => {
    if (remainingSeconds.value <= 0) {
      clearInterval(timer)
      emit('end')
      return
    }
    remainingSeconds.value -= 1
  }, 1000)
}

// 监听时间变化
watch(
  () => props.time,
  newTime => {
    remainingSeconds.value = newTime
    if (newTime > 0) {
      startCountdown()
    }
  }
)

// 组件挂载时启动倒计时
onMounted(() => {
  remainingSeconds.value = props.time
  if (props.time > 0) {
    startCountdown()
  }
})

// 组件卸载前清除定时器
onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style lang="scss" scoped>
.countdown-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;

  .countdown-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 32px;
    text-align: center;

    &.days {
      margin-left: 4px;
    }

    .countdown-value {
      width: 28px;
      height: 28px;
      background-color: #06f;
      border-radius: 6px;
      color: #fff;
      font-size: 16px;
      font-weight: bold;
      line-height: 28px;
      box-shadow: 0 1px 3px rgb(0 0 0 / 20%);
    }

    .countdown-label {
      margin-top: 2px;
      color: #333;
      font-size: 10px;
      font-weight: normal;
    }

    &.with-flip {
      .countdown-value {
        position: relative;
        perspective: 300px;
        overflow: hidden;

        &::before {
          position: absolute;
          top: 0;
          right: 0;
          left: 0;
          z-index: 1;
          height: 1px;
          background: rgb(255 255 255 / 30%);
          content: '';
        }
      }
    }
  }

  .countdown-separator {
    height: 28px;
    margin: 0 2px;
    color: #06f;
    font-size: 20px;
    font-weight: bold;
    line-height: 28px;
  }
}
</style>
