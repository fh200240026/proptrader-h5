<template>
  <div class="image-dialog">
    <img
      class="ad-img"
      :src="popupData.picUrl"
      @load="handleImageLoad"
      v-loading="!imageLoaded"
      @click="handleGo"
    />
    <div class="close-btn" v-show="imageLoaded" @click.stop="handleClose">
      <van-icon name="cross" size="14" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  popupData: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close', 'update:canClose'])
const router = useRouter()
const imageLoaded = ref(false)

const handleImageLoad = () => {
  imageLoaded.value = true
  emit('update:canClose', true)
}

const handleClose = () => {
  emit('close')
}

const handleGo = () => {
  const { type, link } = props.popupData
  if (type === 0) {
    // 内部链接跳转
    router.push({ name: link })
  } else if (type === 1) {
    // 外部链接跳转
    window.open(link, '_blank')
  }
  handleClose()
}
</script>

<style lang="scss" scoped>
.image-dialog {
  position: relative;
  width: 100%;
  height: 100%;
}

.ad-img {
  display: block;
  width: 100%;
  height: auto;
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
</style>
