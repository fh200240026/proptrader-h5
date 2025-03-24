<template>
  <div class="free-account">
    <!-- 背景图片 -->

    <div class="free-account-container">
      <!-- 返回按钮 -->
      <div class="back-button" @click="handleBack">
        <img src="@/assets/images/free-account/free-account-btn-back@2x.png" alt="返回" />
      </div>

      <img
        class="background-image"
        src="@/assets/images/free-account/free-account-background@2x.png"
        alt=""
      />
      <!-- 顶部标题 -->
      <!-- <h1 class="page-title">{{ t('FREE_ACCOUNT.TITLE') }}</h1> -->

      <!-- 上半部分：活动卡片 -->
      <ActivityCard @countdown-end="handleCountdownEnd" @get-now="handleGetNow" />

      <!-- 中间按钮 -->
      <!-- <div class="radeem-button" @click="handleRadeem">
        {{ t('FREE_ACCOUNT.RADEEM_NOW') }}
      </div> -->

      <!-- 下半部分：好友助力区域 -->
      <FriendSupport @invite="handleInvite" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import ActivityCard from './ActivityCard.vue'
import FriendSupport from './FriendSupport.vue'
import { useFreeAccountStore } from '@/stores/free-account'

const { t } = useI18n()
const router = useRouter()
const freeAccountStore = useFreeAccountStore()
const loading = ref(false)

// 返回按钮点击事件
const handleBack = () => {
  router.push('/')
}

// 获取按钮点击事件
const handleGetNow = () => {
  console.log('Parent: Get Now clicked')
}

// 倒计时结束回调
const handleCountdownEnd = () => {
  console.log('Parent: 倒计时结束')
}

// 邀请按钮点击事件
const handleInvite = () => {
  console.log('Parent: Invite Friends clicked')
}

// 获取所有必要数据的方法
const fetchAllData = async () => {
  if (loading.value) return

  loading.value = true
  try {
    // 一次性获取所有需要的数据
    await freeAccountStore.fetchFreeAccountGiveDetail()
  } catch (error) {
    console.error('Failed to fetch required data:', error)
  } finally {
    loading.value = false
  }
}

// 组件挂载时获取数据
onMounted(() => {
  fetchAllData()
})
</script>

<style lang="scss" scoped>
.free-account {
  position: relative;
  height: 100%;
  overflow: hidden;
  font-family: $font-family-sf-ui;
  background-color: #fffdfd;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui;
  }

  //   .scroll-wrapper {
  //     position: absolute;
  //     z-index: 1;
  //     inset: 0;
  //     overflow: hidden auto;
  //     -webkit-overflow-scrolling: touch;
  //     overscroll-behavior: none;
  //     scroll-behavior: auto;
  //     padding-bottom: calc(env(safe-area-inset-bottom) + 45px);

  //     &::-webkit-scrollbar {
  //       display: none;
  //     }
  //   }

  //   .scroll-content {
  //     min-height: 100%;
  //     padding-bottom: 25px;
  //     overscroll-behavior: none;
  //     position: relative;
  //     z-index: 1;

  //     // 背景图片
  //     .background-image {
  //       position: absolute;
  //       top: 0;
  //       left: 0;
  //       z-index: 0;
  //       width: 100%;
  //       object-fit: contain;
  //     }
  //   }

  .free-account-container {
    position: relative;
    z-index: 1;
    width: 100%;
    min-height: 100%;
    padding: 20px;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    scroll-behavior: auto;
    padding-bottom: calc(env(safe-area-inset-bottom) + 45px);

    // 背景图片
    .background-image {
      position: absolute;
      top: -35px;
      left: 0;
      z-index: 0;
      width: 100%;
      object-fit: contain;
    }

    // 返回按钮样式
    .back-button {
      position: absolute;
      top: 40px;
      left: 16px;
      z-index: 100;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 16px;
      height: 12.73px;
      cursor: pointer;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      &:active {
        opacity: 0.8;
      }
    }
  }

  .page-title {
    margin: 10px 0 20px;
    color: #fff;
    font-size: 36px;
    font-weight: 800;
    text-align: center;
    text-shadow: 2px 2px 4px rgb(0 0 0 / 30%);
    -webkit-text-stroke: 2px #fff;
  }

  // 兑换按钮样式
  .radeem-button {
    margin: 15px 0;
    padding: 15px;
    color: #f60;
    font-size: 18px;
    font-weight: 600;
    text-align: center;
    background-color: rgb(255 255 255 / 90%);
    border-radius: 30px;
    box-shadow: 0 5px 15px rgb(0 0 0 / 10%);
  }
}
</style>
