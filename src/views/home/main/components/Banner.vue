<template>
  <div class="banner-item">
    <van-swipe class="banner-swipe" :autoplay="3000" :show-indicators="true" indicator-color="#fff">
      <van-swipe-item
        v-for="banner in homeData.banners"
        :key="banner.id"
        @click="handleBannerClick(banner)"
        v-loading="{
          show: homeDataLoading || imageLoadingMap[banner.id],
          height: '383px'
        }"
      >
        <img class="banner-img" :src="banner.picUrl" alt="" @load="handleImageLoad(banner.id)" />
        <!-- <img
          class="banner-img"
          src="@/assets/images/home/banner@2x.png"
          alt=""
          @load="handleImageLoad(banner.id)"
        /> -->
      </van-swipe-item>
    </van-swipe>

    <div class="traders">
      <div
        class="avatar-container"
        v-optional-scroll="{
          speed: 5,
          direction: 'left',
          hover: true,
          infinite: true,
          inertia: {
            enabled: false
          }
          // reset: {
          //   enabled: true,
          //   resetStartPauseTime: 1000,
          //   resetEndPauseTime: 1000
          // }
        }"
      >
        <div class="avatar-list">
          <div v-for="(avatar, index) in avatarList" :key="`avatar-${index}`" class="avatar-slot">
            <img :src="avatar.src" class="avatar" alt="" />
          </div>
        </div>
      </div>
      <div class="traders-count">{{ t('HOME.BANNER.JOIN_TRADERS_COUNT') }}</div>
    </div>
  </div>
</template>

<script setup>
import { useHomeNewStore } from '@/stores/home-new'
import { useHomeDataStore } from '@/stores/home-data'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { ref, watch, onMounted, onBeforeUnmount, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const homeNewStore = useHomeNewStore()
const homeDataStore = useHomeDataStore()
const { homeData, loading: homeDataLoading } = storeToRefs(homeNewStore)
const { homeData: detailHomeData, loading: detailHomeDataLoading } = storeToRefs(homeDataStore)
const { t } = useI18n()

const imageLoadingMap = ref({})
const isFirstLoad = ref(true)

// 头像列表数据从API获取
const avatarList = computed(() => {
  // 如果API返回的headData存在且有数据，则使用API数据
  if (detailHomeData.value.headData && detailHomeData.value.headData.length > 0) {
    const headData = detailHomeData.value.headData.map(item => ({
      src: item.picUrl,
      name: item.name,
      countryCode: item.countryCode
    }))
    console.log('headData:#### ', headData)
    return headData
  }

  // 否则使用备用数据
  return [
    // { src: 'https://randomuser.me/api/portraits/men/1.jpg' },
    // { src: 'https://randomuser.me/api/portraits/women/2.jpg' },
    // { src: 'https://randomuser.me/api/portraits/men/3.jpg' },
    // { src: 'https://randomuser.me/api/portraits/women/4.jpg' },
    // { src: 'https://randomuser.me/api/portraits/men/5.jpg' },
    // { src: 'https://randomuser.me/api/portraits/women/6.jpg' },
    // { src: 'https://randomuser.me/api/portraits/men/7.jpg' },
    // { src: 'https://randomuser.me/api/portraits/women/8.jpg' },
    // { src: 'https://randomuser.me/api/portraits/men/9.jpg' }
  ]
})

// 初始化所有banner的loading状态，只在第一次加载时设置
watch(
  () => homeData.value.banners,
  newBanners => {
    if (newBanners && isFirstLoad.value) {
      newBanners.forEach(banner => {
        imageLoadingMap.value[banner.id] = true
      })
    }
  },
  { immediate: true }
)

// 处理图片加载完成
const handleImageLoad = bannerId => {
  if (isFirstLoad.value) {
    imageLoadingMap.value[bannerId] = false
    // 检查是否所有图片都加载完成
    const allLoaded = Object.values(imageLoadingMap.value).every(loading => !loading)
    if (allLoaded) {
      isFirstLoad.value = false
    }
  }
}

const handleBannerClick = banner => {
  if (banner.jumpType === 0) {
    // 内部跳转
    router.push({
      path: banner.url,
      query: { bannerId: banner.id }
    })
  } else if (banner.jumpType === 1) {
    // 外部跳转
    window.open(banner.url, '_blank')
  }
}
</script>

<style lang="scss" scoped>
.banner-item {
  position: relative;
  margin-top: -55px;

  .banner-swipe {
    position: relative;
    z-index: 1;
    height: 383px;

    .banner-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    :deep(.van-swipe__indicators) {
      bottom: 125px;
      display: none;

      .van-swipe__indicator {
        width: 5px;
        height: 5px;
        margin: 0 2px;
        background: rgb(255 255 255 / 40%);
        opacity: 1;

        &--active {
          background: #fff;
        }
      }
    }
  }

  .traders {
    position: absolute;
    bottom: 130px;
    left: 0;
    z-index: 1000;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 8px;
    margin-left: 22px;

    .avatar-container {
      position: relative;
      width: 50px;
      height: 24px;
      border-radius: 45%;
      overflow: hidden;
    }

    .avatar-list {
      position: relative;
      display: flex;
      align-items: center;
      height: 100%;

      .avatar-slot {
        position: relative;
        width: 17px;
        height: 17px;
        margin-left: -4px;
        flex-shrink: 0;

        &:first-child {
          margin-left: 0;
        }

        .avatar {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 1px solid #fff;
          object-fit: cover;
        }
      }
    }

    .traders-count {
      color: #fff;
      font-family: $font-family-sf-medium;
      font-size: 12px;
      font-weight: 600;
      text-shadow: 0 1px 2px rgb(0 0 0 / 50%);
    }
  }
}
</style>
