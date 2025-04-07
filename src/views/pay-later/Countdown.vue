<template>
  <div class="countdown">
    <template v-if="Number(formattedCountdown.days) > 0">
      <div class="countdown-group">
        <div class="countdown-value">{{ formattedCountdown.days }}</div>
        <div class="countdown-label">d</div>
      </div>
      <div class="countdown-separator separator-first">:</div>
    </template>
    <div class="countdown-group">
      <div class="countdown-value">{{ formattedCountdown.hours }}</div>
      <div class="countdown-label">h</div>
    </div>
    <div class="countdown-separator separator-second">:</div>
    <div class="countdown-group">
      <div class="countdown-value">{{ formattedCountdown.minutes }}</div>
      <div class="countdown-label">m</div>
    </div>
    <div class="countdown-separator separator-third">:</div>
    <div class="countdown-group">
      <div class="countdown-value">{{ formattedCountdown.seconds }}</div>
      <div class="countdown-label">s</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  time: {
    type: Number,
    default: 0
  },
  enableFlip: {
    type: Boolean,
    default: false
  },
  notStarted: {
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
  // 如果是未开始状态且没有倒计时，显示默认的3天倒计时
  if (props.notStarted && remainingSeconds.value <= 0) {
    return {
      days: '0',
      hours: '2',
      minutes: '03',
      seconds: '03'
    }
  }

  const days = Math.floor(remainingSeconds.value / (60 * 60 * 24))
  const hours = Math.floor((remainingSeconds.value % (60 * 60 * 24)) / (60 * 60))
  const minutes = Math.floor((remainingSeconds.value % (60 * 60)) / 60)
  const seconds = Math.floor(remainingSeconds.value % 60)

  return {
    days: days.toString(),
    hours: hours.toString(),
    minutes: minutes.toString().padStart(2, '0'),
    seconds: seconds.toString().padStart(2, '0')
  }
})

// 启动倒计时
const startCountdown = () => {
  console.log('Countdown开始倒计时, 秒数:', remainingSeconds.value)
  if (timer) clearInterval(timer)

  timer = setInterval(() => {
    if (remainingSeconds.value <= 0) {
      clearInterval(timer)
      console.log('Countdown倒计时结束')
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
    console.log('Countdown检测到time变化:', newTime, '当前剩余秒数:', remainingSeconds.value)

    // 当检测到时间变化，立即停止当前计时器并重置
    if (timer) {
      clearInterval(timer)
      timer = null
    }

    // 重置倒计时值
    remainingSeconds.value = newTime

    // 如果新值有效，则启动新的倒计时
    if (newTime > 0) {
      startCountdown()
    }
  },
  { immediate: true } // 立即执行一次
)

// 组件挂载时启动倒计时
onMounted(() => {
  console.log('Countdown组件挂载, 接收的time:', props.time, 'notStarted:', props.notStarted)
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
.countdown {
  display: flex;
  justify-content: center;
  align-items: center;

  // padding: 0 5px;
  color: #fff;
  gap: 0;

  .countdown-group {
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 28px;
    text-align: center;

    &:first-child {
      text-align: right;
    }

    &:last-child {
      text-align: left;
    }

    // white-space: nowrap;

    .countdown-value {
      font-size: 17px;
      font-weight: 600;
      text-align: center;
      line-height: 1;
    }

    .countdown-label {
      font-size: 17px;
      font-weight: 600;
      line-height: 1;
      text-align: center;
    }
  }

  .countdown-separator {
    width: 8px;
    font-size: 17px;
    font-weight: 600;
    text-align: center;
    line-height: 1;

    // &.separator-first {
    //   margin-left: -2px;
    //   margin-right: -4px;
    // }

    // &.separator-second {
    //   margin-left: -4px;
    //   margin-right: 4px;
    // }

    // &.separator-third {
    //   margin-left: 3px;
    //   margin-right: 0;
    // }
  }
}
</style>
