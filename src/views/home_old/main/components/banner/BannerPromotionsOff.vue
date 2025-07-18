<template>
  <div class="promotions-off-container" :style="{ backgroundImage: `url(${bannerBg})` }">
    <div class="banner-content">
      <p class="sale-title" v-html="formattedTitleText"></p>
      <div class="desc">{{ t('HOME.BANNER.PROMOTIONS_OFF.DESC') }}</div>
      <button class="join-btn" @click="handleStart">
        {{ t('HOME.BANNER.PROMOTIONS_OFF.BUTTON') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'
import { POPUP_CODE } from '@/constants/enums'
import { useHomeNewStore } from '@/stores/home-new'
import bannerBg from '@/assets/images/banner/banner-promotions-off@2x.png'

const emit = defineEmits(['close', 'update:canClose'])
const router = useRouter()
const { t } = useI18n()
const homeStore = useHomeNewStore()

const handleStart = event => {
  // 如果有活动ID，跳转到活动详情页
  if (homeStore.homeData.promotionsLogId) {
    router.push({
      name: ROUTES.PROMOTION_DETAIL,
      params: { id: String(homeStore.homeData.promotionsLogId) }
    })
  } else {
    // 如果没有活动ID，跳转到活动页面
    router.push({
      name: ROUTES.PROMOTIONS,
      query: {
        popupCode: POPUP_CODE.PROMOTIONS_OFF
      }
    })
  }
}

const formattedTitleText = computed(() => {
  // 先处理插值
  const interpolatedText = t('HOME.BANNER.PROMOTIONS_OFF.TITLE')
  // 再处理高亮标签
  return interpolatedText.replace(
    /\[\[large\]\](.*?)\[\[\/large\]\]/g,
    '<span class="large-text">$1</span>'
  )
})
</script>

<style lang="scss" scoped>
.promotions-off-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 20px;
  color: #fff;
  font-family: $font-family-sf-ui-display;
  text-align: center;
  background-size: cover;
  background-position: center;
  box-sizing: border-box;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }
}

.banner-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: -44px;

  .sale-title {
    background: linear-gradient(180deg, #fff 0%, #00f8ff 94%);
    font-size: 34px;
    font-weight: 800;
    text-align: center;
    line-height: 46px;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
    background-clip: text;
    -webkit-text-fill-color: transparent;

    :deep(.large-text) {
      font-size: 44px;
    }
  }

  .desc {
    margin: 10px 0 20px;
    color: #fff;
    font-size: 14px;
    opacity: 0.9;
  }

  .join-btn {
    height: 42px;
    padding: 8px;
    color: white;
    font-size: 16px;
    font-weight: bold;
    font-weight: 500;
    min-width: 134px;
    background-color: $primary-color;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    line-height: 18px;

    &:hover,
    &:active {
      transform: scale(0.98);
      opacity: 0.9;
    }
  }
}
</style>
