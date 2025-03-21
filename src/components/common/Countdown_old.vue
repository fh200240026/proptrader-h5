<template>
  <div class="countdown-digits">
    <div class="digit-wrapper">
      <div class="digit" ref="hoursFirstDigit">{{ hoursFirst }}</div>
    </div>
    <div class="digit-wrapper">
      <div class="digit" ref="hoursSecondDigit">{{ hoursSecond }}</div>
    </div>
    <span class="separator">:</span>
    <div class="digit-wrapper">
      <div class="digit" ref="minutesFirstDigit">{{ minutesFirst }}</div>
    </div>
    <div class="digit-wrapper">
      <div class="digit" ref="minutesSecondDigit">{{ minutesSecond }}</div>
    </div>
    <span class="separator">:</span>
    <div class="digit-wrapper">
      <div class="digit" ref="secondsFirstDigit">{{ secondsFirst }}</div>
    </div>
    <div class="digit-wrapper">
      <div class="digit" ref="secondsSecondDigit">{{ secondsSecond }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { gsap } from 'gsap'

const props = defineProps({
  time: {
    type: Number,
    default: 0
  },
  enableFlip: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['end'])

// 倒计时状态
const remainingTime = ref(props.time)

// 数字元素引用
const hoursFirstDigit = ref(null)
const hoursSecondDigit = ref(null)
const minutesFirstDigit = ref(null)
const minutesSecondDigit = ref(null)
const secondsFirstDigit = ref(null)
const secondsSecondDigit = ref(null)

// 计算显示的数字
const hoursFirst = computed(() => Math.floor(remainingTime.value / 3600 / 10))
const hoursSecond = computed(() => Math.floor(remainingTime.value / 3600) % 10)
const minutesFirst = computed(() => Math.floor((remainingTime.value % 3600) / 60 / 10))
const minutesSecond = computed(() => Math.floor((remainingTime.value % 3600) / 60) % 10)
const secondsFirst = computed(() => Math.floor((remainingTime.value % 60) / 10))
const secondsSecond = computed(() => Math.floor(remainingTime.value % 60) % 10)

// 翻页动画效果
const flipDigit = element => {
  if (!element || !props.enableFlip) return

  gsap.to(element, {
    rotateX: -180,
    duration: 0.3,
    onComplete: () => {
      gsap.set(element, { rotateX: 0 })
    }
  })
}

// 更新倒计时
const updateCountdown = () => {
  const prevTime = {
    hoursFirst: hoursFirst.value,
    hoursSecond: hoursSecond.value,
    minutesFirst: minutesFirst.value,
    minutesSecond: minutesSecond.value,
    secondsFirst: secondsFirst.value,
    secondsSecond: secondsSecond.value
  }

  remainingTime.value--

  // 检查每个位置的数字是否发生变化，如果变化则触发翻转动画
  if (hoursFirst.value !== prevTime.hoursFirst) flipDigit(hoursFirstDigit.value)
  if (hoursSecond.value !== prevTime.hoursSecond) flipDigit(hoursSecondDigit.value)
  if (minutesFirst.value !== prevTime.minutesFirst) flipDigit(minutesFirstDigit.value)
  if (minutesSecond.value !== prevTime.minutesSecond) flipDigit(minutesSecondDigit.value)
  if (secondsFirst.value !== prevTime.secondsFirst) flipDigit(secondsFirstDigit.value)
  if (secondsSecond.value !== prevTime.secondsSecond) flipDigit(secondsSecondDigit.value)

  if (remainingTime.value <= 0) {
    clearInterval(timer)
    emit('end')
  }
}

let timer = null

// 开始倒计时
const startCountdown = () => {
  if (timer) {
    clearInterval(timer)
  }
  remainingTime.value = props.time
  timer = setInterval(updateCountdown, 1000)
}

// 监听时间变化
watch(
  () => props.time,
  () => {
    startCountdown()
  }
)

onMounted(() => {
  startCountdown()
})

onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style lang="scss" scoped>
.countdown-digits {
  display: flex;
  align-items: center;

  .digit-wrapper {
    perspective: 400px;
    margin: 0 1px;

    .digit {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 17px;
      height: 17px;
      background: rgb(255 255 255 / 90%);
      border-radius: 3px;
      color: #333;
      font-family: $font-family-sf-ui;
      font-size: 12.8px;
      font-weight: bold;
      backface-visibility: hidden;
      transform-origin: 50% 50%;
    }
  }

  .separator {
    margin: 0 2px;
    color: #333;
    font-size: 12.8px;
    font-weight: bold;
  }
}
</style>
