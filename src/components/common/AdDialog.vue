<template>
  <!-- 广告弹窗 -->
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="true"
    class-name="ad-modal"
  >
    <img class="ad-img" src="@/assets/images/home_ad.jpg" @click="handleGo" />
    <span class="close-btn" @click.stop="show = false"><van-icon name="close" /></span>
  </van-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@constants/routes'
import { useAppsFlyerStore } from '@/stores/appsFlyer'

const { channelCode } = useAppsFlyerStore()

const router = useRouter()

const show = ref(false)

watch(
  channelCode,
  () => {
    if (channelCode === 'vebson') {
      show.value = true
    }
  },
  {
    immediate: true
  }
)

const handleGo = () => {
  router.push({ name: ROUTES.ADD_CHALLENGE })
}
</script>

<style lang="scss" scoped>
.ad-img {
  width: 100%;
}
</style>

<style lang="scss">
.ad-modal {
  background-color: transparent !important;
  .van-dialog__content {
    background-color: transparent;
    position: relative;
  }
  .close-btn {
    position: absolute;
    right: 5px;
    top: 5px;
    font-size: 18px;
    color: $text-white-0;
  }
  .van-dialog__footer {
    display: none;
  }
}
</style>
