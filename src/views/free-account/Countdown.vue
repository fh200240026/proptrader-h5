<template>
  <div class="countdown-digits">
    <div class="digit-wrapper">
      <div class="digit-card" ref="hoursFirstDigit">
        <div class="digit-front">{{ displayedDigits.hoursFirst }}</div>
        <div class="digit-back">{{ displayedDigits.hoursFirst }}</div>
      </div>
    </div>
    <div class="digit-wrapper">
      <div class="digit-card" ref="hoursSecondDigit">
        <div class="digit-front">{{ displayedDigits.hoursSecond }}</div>
        <div class="digit-back">{{ displayedDigits.hoursSecond }}</div>
      </div>
    </div>
    <span class="separator">:</span>
    <div class="digit-wrapper">
      <div class="digit-card" ref="minutesFirstDigit">
        <div class="digit-front">{{ displayedDigits.minutesFirst }}</div>
        <div class="digit-back">{{ displayedDigits.minutesFirst }}</div>
      </div>
    </div>
    <div class="digit-wrapper">
      <div class="digit-card" ref="minutesSecondDigit">
        <div class="digit-front">{{ displayedDigits.minutesSecond }}</div>
        <div class="digit-back">{{ displayedDigits.minutesSecond }}</div>
      </div>
    </div>
    <span class="separator">:</span>
    <div class="digit-wrapper">
      <div class="digit-card" ref="secondsFirstDigit">
        <div class="digit-front">{{ displayedDigits.secondsFirst }}</div>
        <div class="digit-back">{{ displayedDigits.secondsFirst }}</div>
      </div>
    </div>
    <div class="digit-wrapper">
      <div class="digit-card" ref="secondsSecondDigit">
        <div class="digit-front">{{ displayedDigits.secondsSecond }}</div>
        <div class="digit-back">{{ displayedDigits.secondsSecond }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { gsap } from 'gsap'

const props = defineProps({
  time: {
    type: Number,
    default: 0,
    validator: value => value >= 0
  },
  enableFlip: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['end'])

// 倒计时状态
const remainingTime = ref(props.time)

// 为了存储实际显示的数字
const displayedDigits = ref({
  hoursFirst: 0,
  hoursSecond: 0,
  minutesFirst: 0,
  minutesSecond: 0,
  secondsFirst: 0,
  secondsSecond: 0
})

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
const flipDigit = (element, newValue, oldValue, digitKey) => {
  if (!element) return

  // 如果不启用翻转效果，直接更新数字无动画
  if (!props.enableFlip) {
    displayedDigits.value[digitKey] = newValue
    return
  }

  // 停止任何正在进行的动画
  gsap.killTweensOf(element)

  // 获取前后面元素
  const frontFace = element.querySelector('.digit-front')
  const backFace = element.querySelector('.digit-back')

  if (!frontFace || !backFace) return

  // 设置初始状态：前面显示旧值，背面显示新值
  frontFace.textContent = oldValue
  backFace.textContent = newValue

  // 重置角度
  gsap.set(element, { rotateX: 0 })

  // 执行真实的翻转动画
  gsap.to(element, {
    rotateX: 180, // 正向翻转180度，这样前面会翻到后面，背面会翻到前面
    duration: 1,
    ease: 'power2.inOut',
    onComplete: () => {
      // 翻转完成后重置状态
      gsap.set(element, { rotateX: 0 })

      // 交换前后面的角色
      frontFace.textContent = newValue // 更新前面为新值

      // 更新响应式数据
      displayedDigits.value[digitKey] = newValue
    }
  })
}

// 更新倒计时
const updateCountdown = () => {
  // 如果剩余时间小于等于0，直接结束
  if (remainingTime.value <= 0) {
    clearInterval(timer)
    emit('end')
    return
  }

  // 保存当前显示的数字作为旧值
  const prevTime = {
    hoursFirst: hoursFirst.value,
    hoursSecond: hoursSecond.value,
    minutesFirst: minutesFirst.value,
    minutesSecond: minutesSecond.value,
    secondsFirst: secondsFirst.value,
    secondsSecond: secondsSecond.value
  }

  // 更新剩余时间
  remainingTime.value--

  // 获取新的数字值
  const newTime = {
    hoursFirst: hoursFirst.value,
    hoursSecond: hoursSecond.value,
    minutesFirst: minutesFirst.value,
    minutesSecond: minutesSecond.value,
    secondsFirst: secondsFirst.value,
    secondsSecond: secondsSecond.value
  }

  // 检查每个位置的数字是否发生变化，如果变化则触发翻转动画
  if (newTime.hoursFirst !== prevTime.hoursFirst)
    flipDigit(hoursFirstDigit.value, newTime.hoursFirst, prevTime.hoursFirst, 'hoursFirst')
  if (newTime.hoursSecond !== prevTime.hoursSecond)
    flipDigit(hoursSecondDigit.value, newTime.hoursSecond, prevTime.hoursSecond, 'hoursSecond')
  if (newTime.minutesFirst !== prevTime.minutesFirst)
    flipDigit(minutesFirstDigit.value, newTime.minutesFirst, prevTime.minutesFirst, 'minutesFirst')
  if (newTime.minutesSecond !== prevTime.minutesSecond)
    flipDigit(
      minutesSecondDigit.value,
      newTime.minutesSecond,
      prevTime.minutesSecond,
      'minutesSecond'
    )
  if (newTime.secondsFirst !== prevTime.secondsFirst)
    flipDigit(secondsFirstDigit.value, newTime.secondsFirst, prevTime.secondsFirst, 'secondsFirst')
  if (newTime.secondsSecond !== prevTime.secondsSecond)
    flipDigit(
      secondsSecondDigit.value,
      newTime.secondsSecond,
      prevTime.secondsSecond,
      'secondsSecond'
    )
}

let timer = null

// 开始倒计时
const startCountdown = () => {
  if (timer) {
    clearInterval(timer)
  }
  remainingTime.value = props.time

  // 初始化显示的数字
  displayedDigits.value = {
    hoursFirst: hoursFirst.value,
    hoursSecond: hoursSecond.value,
    minutesFirst: minutesFirst.value,
    minutesSecond: minutesSecond.value,
    secondsFirst: secondsFirst.value,
    secondsSecond: secondsSecond.value
  }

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
    perspective: 300px;
    margin: 0 1px;

    .digit-card {
      position: relative;
      width: 17px;
      height: 17px;
      transform-style: preserve-3d;
      transform-origin: center center;
      will-change: transform;

      //   box-shadow: 0 2px 5px rgb(0 0 0 / 20%);

      .digit-front,
      .digit-back {
        position: absolute;
        top: 0;
        left: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
        background: rgb(255 255 255 / 90%);
        border-radius: 3px;
        color: #333;
        font-family: $font-family-sf-ui;
        font-size: 12.8px;
        font-weight: bold;
        backface-visibility: hidden;
        transform-style: preserve-3d;
      }

      .digit-front {
        z-index: 2;
      }

      .digit-back {
        transform: rotateX(180deg);
      }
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
