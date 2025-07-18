<template>
  <div class="banner-item">
    <van-swipe
      class="banner-swipe"
      :autoplay="3000"
      :show-indicators="true"
      indicator-color="#fff"
      @change="handleSwiperChange"
    >
      <!-- 第一个固定banner -->
      <!-- <van-swipe-item @click="handleDefaultBannerClick">
        <img
          class="banner-img"
          src="@/assets/images/home/home-banner@2x.png"
          alt=""
          @load="handleImageLoad('default')"
        />
        <div class="banner-content">
          <h1 class="banner-title">
            <span class="normal-text">{{ t('HOME.BANNER.NORMAL_TEXT') }}</span
            ><span class="bold-text">{{ t('HOME.BANNER.BOLD_TEXT') }}</span>
          </h1>
          <p class="banner-subtitle">
            {{ t('HOME.BANNER.SUBTITLE') }}
          </p>
          <div class="challenge-btn-wrapper">
            <start-challenge-button type="icon" />
          </div>

          <div class="traders">
            <div
              class="avatar-container"
              v-optional-scroll="{
                speed: 8,
                direction: 'left',
                hover: true,
                infinite: true,
                inertia: {
                  enabled: false
                }
              }"
            >
              <div class="avatar-list">
                <div
                  v-for="(avatar, index) in avatarList"
                  :key="`avatar-${index}`"
                  class="avatar-slot"
                >
                  <img :src="avatar.src" class="avatar" alt="" />
                </div>
              </div>
            </div>
            <div class="traders-count">{{ t('HOME.BANNER.JOIN_TRADERS_COUNT') }}</div>
          </div>
        </div>
      </van-swipe-item> -->

      <!-- 活动banner -->
      <van-swipe-item
        v-for="banner in homeData.banners"
        :key="banner.id"
        v-loading="{
          show: homeDataLoading,
          height: '535px'
        }"
      >
        <component
          :is="resolveBannerComponent(banner.id)"
          :banner-data="banner"
          @handleBannerClick="handleBannerClick"
        />
      </van-swipe-item>
    </van-swipe>
  </div>
</template>

<script setup>
import { useHomeNewStore } from '@/stores/home-new'
import { useHomeDataStore } from '@/stores/home-data'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import {
  ref,
  watch,
  onMounted,
  onBeforeUnmount,
  computed,
  nextTick,
  defineAsyncComponent
} from 'vue'
import { useI18n } from 'vue-i18n'
import StartChallengeButton from './StartChallengeButton.vue'
import { useThemeColor } from '@/composables/useThemeColor'
import { useAuthStore } from '@/stores/auth-dialog'
import { asyncWindowOpen } from '@/utils/window-utils'

const router = useRouter()
const homeNewStore = useHomeNewStore()
const homeDataStore = useHomeDataStore()
const { homeData, loading: homeDataLoading } = storeToRefs(homeNewStore)
const { homeData: detailHomeData, loading: detailHomeDataLoading } = storeToRefs(homeDataStore)
const { checkIsLogin } = useAuthStore()
const { t } = useI18n()

const imageLoadingMap = ref({})
const isFirstLoad = ref(true)
const currentBannerIndex = ref(0)

// 使用 useThemeColor hook
const { setThemeColor } = useThemeColor()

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
  return []
})

const BannerAffiliate = defineAsyncComponent(() => import('./banner/BannerAffiliate.vue'))
const BannerFree2000 = defineAsyncComponent(() => import('./banner/BannerFree2000.vue'))
const BannerBuy1Get1 = defineAsyncComponent(() => import('./banner/BannerBuy1Get1.vue'))
const BannerService = defineAsyncComponent(() => import('./banner/BannerService.vue'))
const BannerFree1000 = defineAsyncComponent(() => import('./banner/BannerFree1000.vue'))
const BannerFunded2000 = defineAsyncComponent(() => import('./banner/BannerFunded.vue'))
const BannerStarForm = defineAsyncComponent(() => import('./banner/BannerStarForm.vue'))
const BannerPromotionsOff = defineAsyncComponent(() => import('./banner/BannerPromotionsOff.vue'))

const bannerIdToComponentMap = {
  '1917420858330189825': BannerAffiliate,
  '1909187405554044930': BannerFree2000,
  '1920761522598105089': BannerBuy1Get1,
  '1923254591629246465': BannerService,
  '1928326217374760961': BannerFree1000,
  '1928324181300215810': BannerFunded2000,
  '1934116029532934146': BannerStarForm,
  '1897842354458652674': BannerPromotionsOff
}

const resolveBannerComponent = bannerId => {
  const component = bannerIdToComponentMap[bannerId]
  if (!component) {
    console.warn(
      `Banner.vue: No component mapped for banner ID: ${bannerId}. Please check bannerIdToComponentMap.`
    )
  }
  return component || null // Return null if no mapping or fallback, van-swipe-item will be empty
}

// 处理轮播切换事件
const handleSwiperChange = async index => {
  currentBannerIndex.value = index
  // if (homeData.value.banners && homeData.value.banners[index]) {
  //   updateBannerThemeColor(homeData.value.banners[index].id);
  // }
}

// 根据banner id更新主题色
// const updateBannerThemeColor = bannerId => {
//   // 这里根据banner id设置不同的颜色，可由用户在此处提供实际的颜色值
//   const themeColors = {
//     default: '#082536', // 默认banner的颜色，用户可以修改此值
//     '1889994941626826753': '#282224',
//     '1889995309895106561': '#003942',
//     '1897639122125926401': '#191919',
//     '1897842354458652674': '#111717',
//     '1906562605190934529': '#f1295e'
//     // 其他banner的颜色可以通过id进行映射
//     // 例如: 'banner-id-1': '#2c5282'
//   }

//   // 根据bannerId获取颜色
//   const color = themeColors[bannerId] || themeColors.default
//   setThemeColor(color)
// }

// 初始化所有banner的loading状态，只在第一次加载时设置
watch(
  () => homeData.value.banners,
  newBanners => {
    if (newBanners && isFirstLoad.value) {
      // 添加默认banner的loading状态
      imageLoadingMap.value['default'] = true

      // 添加其他banner的loading状态
      newBanners.forEach(banner => {
        imageLoadingMap.value[banner.id] = true
      })
    }
  },
  { immediate: true }
)

// 处理图片加载完成
const handleImageLoad = async bannerId => {
  if (isFirstLoad.value) {
    imageLoadingMap.value[bannerId] = false
    // 检查是否所有图片都加载完成
    const allLoaded = Object.values(imageLoadingMap.value).every(loading => !loading)
    if (allLoaded) {
      isFirstLoad.value = false
    }
  }

  // 如果是当前显示的banner，则更新主题色
  // if (
  //   (bannerId === 'default' && currentBannerIndex.value === 0) ||
  //   homeData.value.banners.findIndex(banner => banner.id === bannerId) ===
  //     currentBannerIndex.value - 1
  // ) {
  //   updateBannerThemeColor(bannerId)
  // }
}

// 测试用
// const handleDefaultBannerClick = () => {
//   router.push('/pay-later')
// }

const handleBannerClick = banner => {
  const whiteList = ['1923254591629246465']
  if (!whiteList.includes(banner.id)) {
    const isLogin = checkIsLogin()
    if (!isLogin) return
  }
  if (banner.jumpType === 0) {
    // 内部跳转
    router.push({
      path: banner.url,
      query: { bannerId: banner.id }
    })
  } else if (banner.jumpType === 1) {
    // 外部跳转
    // window.open(banner.url, '_blank')
    asyncWindowOpen(banner.url)
  }
}

// 在组件挂载时初始化第一张轮播图的主题色
onMounted(() => {
  // if (homeData.value.banners && homeData.value.banners.length > 0) {
  //   const firstBanner = homeData.value.banners[0]
  //   updateBannerThemeColor(firstBanner.id)
  // }
})

watch(
  () => homeData.value.banners,
  newBanners => {
    if (newBanners && newBanners.length > 0) {
      console.log('Banner data updated:', newBanners)
    }
  },
  { immediate: true, deep: true }
)
</script>

<style lang="scss" scoped>
.banner-item {
  position: relative;

  // margin-top: -44px;
}

.banner-swipe {
  position: relative;
  z-index: 1;

  // height: 383px;

  height: 535px;
  background: $bg-dark-12;

  .banner-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .banner-content {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: start;
    width: 100%;
    height: 100%;
    padding: 0 14px;

    .banner-title {
      display: flex;
      margin: 100px 0 10px;
      color: #fff;
      font-size: 24px;
      line-height: 30px;

      .normal-text {
        font-family: $font-family-sf-ui-display;
        font-weight: 500;
      }

      .bold-text {
        font-family: $font-family-sf-ui-display;
        font-weight: 800;
      }
    }

    .banner-subtitle {
      margin: 0;
      color: #fff;
      opacity: 0.8;
      font-family: $font-family-sf-ui-display;
      font-size: 12px;
      font-weight: normal;
      line-height: 16px;
      letter-spacing: 0;
      max-width: 252px;
    }

    .challenge-btn-wrapper {
      margin-top: 20px;
    }

    // 修改traders样式以适应新的位置
    .traders {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      gap: 7px;
      margin-top: 10px;

      .avatar-container {
        position: relative;
        width: 38px;
        height: 24px;
        border-radius: 50%;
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
        font-size: 9px;
        font-weight: 600;
        text-shadow: 0 1px 2px rgb(0 0 0 / 50%);
      }
    }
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
</style>
