<template>
  <section class="social-section">
    <motion.div
      class="social-content"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.8 } }"
    >
      <h2 class="section-title">Social</h2>

      <motion.a
        href="#"
        class="main-logo-link"
        :initial="{ scale: 0.8, opacity: 0 }"
        :in-view="{ scale: 1, opacity: 1, transition: { delay: 0.2, duration: 0.5 } }"
        :while-hover="{ scale: 1.1 }"
      >
        <img :src="socialLogo" alt="Social Logo" class="main-logo" />
      </motion.a>

      <div class="social-links">
        <motion.a
          v-for="(social, index) in socialLinks"
          :key="social.id"
          :href="social.url"
          target="_blank"
          class="social-link"
          :initial="{ opacity: 0, y: 20 }"
          :in-view="{
            opacity: 1,
            y: 0,
            transition: { delay: 0.05 + index * 0.1, duration: 0.5 }
          }"
          :while-hover="{ scale: 1.2, y: -5 }"
        >
          <img :src="social.icon" :alt="social.name" class="social-icon" />
        </motion.a>
      </div>
    </motion.div>
    <div class="background-grid" />
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { motion } from 'motion-v'
import { useHomeDataStore } from '@/stores/home-data'

// Import images
import socialLogo from '@/assets/images/home/social-logo.png'
import iconTwitter from '@/assets/images/home/social-twitter.png'
import iconDiscord from '@/assets/images/home/social-discord.png'
import iconFacebook from '@/assets/images/home/social-facebook.png'
import iconInstagram from '@/assets/images/home/social-instagram.png'
import iconTiktok from '@/assets/images/home/social-tiktok.png'
import iconLinkedin from '@/assets/images/home/social-linkedin.png'
import iconYoutube from '@/assets/images/home/social-youtube.png'

defineOptions({
  name: 'SocialSection'
})

const homeDataStore = useHomeDataStore()

// 社交媒体图标映射
const socialIconMap = {
  facebook: iconFacebook,
  x: iconTwitter,
  instagram: iconInstagram,
  youtube: iconYoutube,
  discord: iconDiscord,
  linkedin: iconLinkedin,
  tiktok: iconTiktok
}

// 获取社交媒体图标
const getSocialIcon = platform => {
  return socialIconMap[platform] || ''
}

// 从接口数据构建社交链接
const socialLinks = computed(() => {
  const socialMediaData = homeDataStore.homeData.socialMediaData || []

  return socialMediaData.map((item, index) => ({
    id: item.platform,
    name: item.name,
    icon: getSocialIcon(item.platform),
    url: item.link
  }))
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
.social-section {
  position: relative;
  margin: 1rem auto;
  padding: 0 0.24rem 1rem;
  text-align: center;
  overflow: hidden;
  isolation: isolate; /* Create a new stacking context */
}

.background-grid {
  position: absolute;
  bottom: 0;
  left: 50%;
  z-index: -1;
  width: 100%;
  height: 50%;
  transform: translateX(-50%);
  background-image: url('@/assets/images/home/social-background.png');
  background-position: center bottom;
  background-repeat: no-repeat;
  background-size: cover;
  pointer-events: none;

  @media (width <= 768px) {
    background-size: 150%;
  }
}

.section-title {
  width: 5.64rem;
  margin: 0 auto;
  text-align: center;
}

.main-logo-link {
  display: inline-block;
}

.main-logo {
  width: 1.5rem;
  height: 1.5rem;

  // filter: drop-shadow(0 0 20px rgb(60 100 255 / 70%));
}

.social-links {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.social-link {
  display: block;
}

.social-icon {
  width: 0.6rem;
  height: 0.6rem;
  object-fit: contain;
  filter: drop-shadow(0 0 10px rgb(150 180 255 / 60%));
  transition: all 0.3s ease;
}
</style>
