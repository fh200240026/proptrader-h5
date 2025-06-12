<template>
  <span class="count-down">{{ formattedTime }}</span>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  seconds: {
    type: [Number, String],
    required: true
  },
  showSeconds: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['timeUp'])

const remainingSeconds = ref(
  typeof props.seconds === 'string' ? Number(props.seconds) : props.seconds
)
let timer = null

const formattedTime = computed(() => {
  const days = Math.floor(remainingSeconds.value / (24 * 60 * 60))
  const hours = Math.floor((remainingSeconds.value % (24 * 60 * 60)) / (60 * 60))
  const minutes = Math.floor((remainingSeconds.value % (60 * 60)) / 60)
  const seconds = remainingSeconds.value % 60

  if (props.showSeconds) {
    if (days > 0) {
      return `${days}d ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    }
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  } else {
    if (days > 0) {
      return `${days}d ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
    }
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }
})

const startTimer = () => {
  if (timer) clearInterval(timer)

  timer = setInterval(() => {
    if (remainingSeconds.value > 0) {
      remainingSeconds.value--
    } else {
      clearInterval(timer)
      emit('timeUp')
    }
  }, 1000)
}

watch(
  () => props.seconds,
  newValue => {
    remainingSeconds.value = typeof newValue === 'string' ? Number(newValue) : newValue
    startTimer()
  }
)

onMounted(() => {
  startTimer()
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style lang="scss" scoped>
.count-down {
  display: inline-block;
  color: $primary-color;
  font-family: $font-family-bold;
  font-size: 12px;
  line-height: 14px;
}
</style>
