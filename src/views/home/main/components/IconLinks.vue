<template>
  <div class="icon-links-container">
    <div class="icon-row social-media-icons">
      <a
        v-for="social in socialLinks"
        :key="social.platform"
        :href="social.link"
        target="_blank"
        class="icon-link"
      >
        <img :src="getSocialMediaIcon(social.platform)" :alt="social.name" />
      </a>
    </div>
    <div class="icon-row payment-icons">
      <a href="javascript:void(0);" class="icon-link payment-icon">
        <img src="@/assets/images/home/home-link-visa@2x.png" alt="Visa" />
      </a>
      <a href="javascript:void(0);" class="icon-link payment-icon">
        <img src="@/assets/images/home/home-link-astropay@2x.png" alt="AstroPay" />
      </a>
      <a href="javascript:void(0);" class="icon-link payment-icon">
        <img src="@/assets/images/home/home-link-applepay@2x.png" alt="ApplePay" />
      </a>
      <a href="javascript:void(0);" class="icon-link payment-icon">
        <img src="@/assets/images/home/home-link-mastercard@2x.png" alt="Mastercard" />
      </a>
      <a href="javascript:void(0);" class="icon-link payment-icon">
        <img src="@/assets/images/home/home-link-paysafecard@2x.png" alt="Paysafecard" />
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useHomeDataStore } from '@/stores/home-data'

// Import social media icons
import iconFacebook from '@/assets/images/home/home-link-facebook@2x.png'
import iconX from '@/assets/images/home/home-link-x@2x.png'
import iconInstagram from '@/assets/images/home/home-link-instagram@2x.png'
import iconYoutube from '@/assets/images/home/home-link-youtube@2x.png'
import iconDiscord from '@/assets/images/home/home-link-discord@2x.png'
import iconLinkedin from '@/assets/images/home/home-link-linkedin@2x.png'
import iconTiktok from '@/assets/images/home/home-link-tiktok@2x.png'

defineOptions({
  name: 'IconLinks'
})

const homeDataStore = useHomeDataStore()

// 社交媒体图标映射
const socialMediaIconMap = {
  facebook: iconFacebook,
  x: iconX,
  instagram: iconInstagram,
  youtube: iconYoutube,
  discord: iconDiscord,
  linkedin: iconLinkedin,
  tiktok: iconTiktok
}

// 获取社交媒体图标
const getSocialMediaIcon = platform => {
  return socialMediaIconMap[platform] || ''
}

// 获取社交媒体链接
const socialLinks = computed(() => {
  return homeDataStore.homeData.socialMediaData || []
})

// 初始化数据
onMounted(async () => {
  if (!homeDataStore.homeData.socialMediaData?.length) {
    try {
      await homeDataStore.fetchHomeData()
    } catch (error) {
      console.error('Failed to fetch home data:', error)
    }
  }
})
</script>

<style lang="scss" scoped>
.icon-links-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 56px 0;
  gap: 20px;
  overflow: hidden;

  .icon-row {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 0 8px;
    flex-wrap: wrap;
    box-sizing: border-box;
  }

  .icon-link img {
    display: block;
    width: auto;
    height: 30px;
    object-fit: contain;
    border-radius: 50%;
  }

  .payment-icons img {
    border-radius: 0;
  }

  .social-media-icons {
    gap: 18px;
  }

  .payment-icons {
    flex-wrap: nowrap;
    justify-content: flex-start;
    gap: 16px;
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .payment-icons .icon-link img[alt*='Visa'] {
    height: 20px;
  }

  .payment-icons .icon-link img[alt*='AstroPay'] {
    height: 21px;
  }

  .payment-icons .icon-link img[alt*='ApplePay'] {
    height: 20px;
  }

  .payment-icons .icon-link img[alt*='Mastercard'] {
    height: 36px;
  }

  .payment-icons .icon-link img[alt*='Paysafecard'] {
    height: 13px;
  }
}
</style>
