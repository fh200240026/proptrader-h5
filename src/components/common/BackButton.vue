<template>
  <div class="back-button" :class="{ invisible: !visible }" @click="handleBack">
    <img class="back-icon" src="@images/icon_back@2x.png" alt="back" />
    <span>{{ TEXTS.BUTTONS.BACK }}</span>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { TEXTS } from '@constants/texts'

const props = defineProps({
  visible: {
    type: Boolean,
    default: true
  },
  goback: {
    type: String,
    default: ''
  }
})

const router = useRouter()

const handleBack = () => {
  if (!props.visible) return

  if (props.goback) {
    router.push({ name: props.goback })
  } else {
    router.back()
  }
}
</script>

<style lang="scss" scoped>
.back-button {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  height: 54px;
  padding: 16px;
  background: linear-gradient(180deg, rgb(0 0 0 / 80%) 0%, rgb(0 0 0 / 0%) 100%);
  gap: 5px;
  cursor: pointer;

  &.invisible {
    visibility: hidden;
    pointer-events: none;
  }

  .back-icon {
    width: 19px;
    height: 10px;
  }

  span {
    color: $primary-color;
    font-size: 14px;
    line-height: 16px;
  }
}
</style>
