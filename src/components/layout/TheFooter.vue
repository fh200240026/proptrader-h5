<template>
  <footer class="site-footer">
    <div class="footer-content">
      <div class="footer-main">
        <!-- Left Column -->
        <motion.div
          class="footer-column about"
          :initial="{ opacity: 0, x: -50 }"
          :in-view="{ opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.2 } }"
        >
          <img
            src="@/assets/images/logo/logo-text-gradient.png"
            alt="V Prop Trader Logo"
            class="footer-logo"
          />
          <p class="about-text">
            V Prop Trader's global multilingual team is on hand to help and service you for an
            unparalleled trading experience
          </p>
          <div class="social-links">
            <a
              v-for="social in socialLinks"
              :key="social.id"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              @click="$event.stopPropagation()"
            >
              <img :src="social.icon" :alt="social.name" />
            </a>
          </div>
          <div class="app-downloads">
            <a
              v-for="app in appButtons"
              :key="app.id"
              :href="app.url"
              target="_blank"
              rel="noopener noreferrer"
              @click="handleAppDownloadClick(app)"
            >
              <img :src="app.icon" :alt="app.alt" />
            </a>
          </div>
        </motion.div>

        <!-- Right Column Group -->
        <div class="footer-column-group">
          <!-- Middle Column -->
          <motion.div
            class="footer-column contact-info"
            :initial="{ opacity: 0, y: 50 }"
            :in-view="{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } }"
          >
            <div class="info-block">
              <h4 class="info-title">Company Name</h4>
              <p class="info-text">VPROP TECHNOLOGY PTE. LTD</p>
            </div>
            <div class="info-block">
              <h4 class="info-title">Contact Us</h4>
              <p class="info-text">support@vproptrader.com</p>
            </div>
            <div class="info-block">
              <h4 class="info-title">Registered Address</h4>
              <p class="info-text">2 VENTURE DRIVE, VISION EXCHANGE, SINGAPORE 608526</p>
            </div>
          </motion.div>

          <!-- Right Column -->
          <motion.div
            class="footer-column links-and-payments"
            :initial="{ opacity: 0, x: 50 }"
            :in-view="{ opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.6 } }"
            style="pointer-events: auto"
          >
            <div class="payment-methods">
              <img v-for="icon in paymentIcons" :key="icon.id" :src="icon.src" :alt="icon.id" />
            </div>
          </motion.div>
        </div>
      </div>

      <div class="footer-divider" />

      <motion.div
        class="footer-bottom"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }"
      >
        <p class="disclaimer">
          All information provided on this site is intended solely for educational purposes related
          to trading on financial markets and does not serve in any way as a specific investment
          recommendation, business recommendation, investment opportunity analysis or similar
          general recommendation regarding the trading of investment instruments. V Prop Trader only
          provides services of simulated trading and educational tools for traders. The information
          on this site is not directed at residents in any country or jurisdiction where such
          distribution or use would be contrary to local laws or regulations. V Prop Trader
          companies do not act as a broker. The offered technical solution for the V Prop Trader
          platforms and data feed is powered by liquidity providers.
        </p>
        <p class="copyright">Copyright © 2025 VPropTrader. All Rights Reserved</p>
      </motion.div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { motion } from 'motion-v'
import { useHomeDataStore } from '@/stores/home-data'
import { trackType4 } from '@/server/api/save-event-tracking-log'
// Payment Icons
import iconMastercard from '@/assets/images/home/icon-mastercard.png'
import iconVisa from '@/assets/images/home/icon-visa.png'
import iconApplePay from '@/assets/images/home/icon-applepay.png'
import iconAstroPay from '@/assets/images/home/icon-astropay.png'
import iconPaysafeCard from '@/assets/images/home/icon-paysafecard.png'
// Social Icons
import iconTwitter from '@/assets/images/home/icon-twitter.png'
import iconDiscord from '@/assets/images/home/icon-discord.png'
import iconFacebook from '@/assets/images/home/icon-facebook.png'
import iconTiktok from '@/assets/images/home/icon-tiktok.png'
import iconLinkedin from '@/assets/images/home/icon-linkedin.png'
import iconInstagram from '@/assets/images/home/icon-instagram.png'
import iconYoutube from '@/assets/images/home/icon-youtube.png'
// App Store Icons
import iconIos from '@/assets/images/home/icon-ios.png'
import iconAndroid from '@/assets/images/home/icon-android.png'

defineOptions({ name: 'TheFooter' })

const homeDataStore = useHomeDataStore()

// 支付方式图标
const paymentIcons = ref([
  { id: 'mastercard', src: iconMastercard },
  { id: 'visa', src: iconVisa },
  { id: 'applepay', src: iconApplePay },
  { id: 'astropay', src: iconAstroPay },
  { id: 'paysafecard', src: iconPaysafeCard }
])

// App 下载按钮
const appButtons = ref([
  {
    id: 'app-store',
    icon: iconIos,
    alt: 'Download on the App Store',
    url: 'https://apps.apple.com/us/app/vproptrader/id6749660179'
  },
  {
    id: 'google-play',
    icon: iconAndroid,
    alt: 'Get it on Google Play',
    url: 'https://play.google.com/store/apps/details?id=com.proptr.proptrader.android'
  }
])

// 处理App下载按钮点击
const handleAppDownloadClick = app => {
  // 添加下载埋点
  if (app.id === 'app-store') {
    trackType4._trackIOSDownload()
  } else if (app.id === 'google-play') {
    trackType4._trackAndroidDownload()
  }
}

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

  return socialMediaData.map(item => ({
    id: item.platform,
    name: item.name,
    icon: getSocialIcon(item.platform),
    url: item.link
  }))
})

onMounted(async () => {
  try {
    await homeDataStore.fetchHomeData()
  } catch (error) {
    console.error('Failed to fetch home data in footer:', error)
  }
})
</script>

<style lang="scss" scoped>
.site-footer {
  position: relative;
  margin: 0 auto;
  padding: 1.3rem 0 2rem;

  // background: linear-gradient(
  //   159deg,
  //   rgb(59 118 236 / 7%) 19.77%,
  //   rgb(255 255 255 / 2%) 27.3%,
  //   rgb(153 153 153 / 0%) 86.27%
  // );
  // background: $primary-color-background;
  background: rgba($primary-color, 0.15);
  color: $primary-light-blue;
  font-family: Poppins;
  font-size: 0.14rem;
  overflow: hidden;
  border-top: 1px solid rgb(59 118 236 / 20%);
  line-height: normal;
  pointer-events: auto;

  * {
    font-family: Poppins;
    line-height: normal;
  }

  &::before {
    position: absolute;
    bottom: -6.549rem;

    // right: -3.298rem;
    left: 3.298rem;
    z-index: 1;
    width: 19.898rem;
    height: 12.869rem;
    background: radial-gradient(
      121.54% 65.26% at 67.71% 52.1%,
      #4576fb 0%,
      rgb(41 75 149 / 0%) 100%
    );
    content: '';

    // border-radius: 19.89rem;

    border-radius: 50%;
    opacity: 0.2;
    filter: blur(1.421rem);
    pointer-events: none;
  }
}

.footer-content {
  position: relative;
  z-index: 10;
  margin: 0 auto;
  max-width: 10.4rem;
  pointer-events: auto;
}

.footer-main {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
}

.footer-column {
  // flex: 1;
}

.footer-column-group {
  display: flex;
  justify-content: space-between;
  flex: 2;
  height: 1.8rem;
  gap: 0.6rem;
}

.about {
  max-width: 3.5rem;

  .footer-logo {
    height: 0.4rem;
    margin-bottom: 0.2rem;
  }

  .about-text {
    color: $primary-light-blue;
    font-family: Poppins;
    font-size: 0.15rem;
    font-weight: 400;
    margin-bottom: 0.2rem;
    font-style: normal;
    line-height: 120%; /* 18px */
  }

  .social-links {
    position: relative;
    z-index: 15;
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem;
    margin: 0.33rem 0 0.4rem;

    // 确保社交链接区域可以接收点击事件
    pointer-events: auto;

    a {
      position: relative;
      z-index: 16;
      display: block;
      cursor: pointer;
      transition: opacity 0.3s ease;
      min-width: 0.24rem;
      min-height: 0.24rem;

      // 确保链接本身可以点击
      pointer-events: auto;

      &:hover {
        opacity: 0.8;
        transform: scale(1.1);
      }

      &:active {
        transform: scale(0.95);
      }
    }

    img {
      display: block;
      width: 0.24rem;
      height: 0.24rem;

      // 确保图片不会阻止点击
      pointer-events: none;
    }
  }

  .app-downloads {
    display: flex;
    gap: 0.1rem;
    pointer-events: auto;

    a {
      position: relative;
      z-index: 16;
      display: block;
      cursor: pointer;
      min-width: 0.4rem;
      min-height: 0.4rem;
      pointer-events: auto;

      &:hover {
        opacity: 0.8;
      }

      &:active {
        opacity: 0.8;
      }

      img {
        display: block;
        height: 0.4rem;
        object-fit: contain;
        pointer-events: none;
      }
    }
  }
}

.contact-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 2.55rem;

  .info-title {
    color: $primary-light-blue;
    font-size: 0.12rem;
    font-weight: 300;
    margin-bottom: 0.08rem;
    font-style: normal;
    line-height: 0.19rem;
  }

  .info-text {
    color: #fff;
    font-size: 0.14rem;
    font-weight: 600;
    font-style: normal;
    line-height: 0.19rem;
  }
}

.links-and-payments {
  display: flex;
  flex-direction: column;
  text-align: left;

  // 确保链接可以正常点击
  pointer-events: auto;

  .payment-methods {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    height: 100%;

    img {
      height: 0.2rem;
      object-fit: contain;
    }
  }
}

.footer-divider {
  position: relative;
  height: 1.3rem;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 10.4rem;
    height: 2.815rem;
    background: url('@/assets/images/home/footer-shine-line_tiny.png') center/cover no-repeat;
    background-size: contain;
  }
}

.footer-bottom {
  text-align: center;

  .disclaimer {
    color: $primary-light-blue;
    font-size: 0.12rem;
    font-weight: 400;
    text-align: center;
    margin-bottom: 0.2rem;
    max-width: 10.4rem;
    margin-left: auto;
    margin-right: auto;
    font-style: normal;
    line-height: 0.19rem;
  }

  .copyright {
    color: $primary-light-blue;
    font-size: 0.12rem;
    font-weight: 400;
    text-align: center;
    font-style: normal;
    line-height: 0.19rem;
  }
}

@media (width <= 1024px) {
  .footer-main {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1rem;
  }

  .links-and-payments,
  .contact-info {
    align-items: center;
    text-align: center;
  }

  .about {
    .social-links,
    .app-downloads {
      justify-content: center;
    }
  }

  .footer-column-group {
    flex-direction: column;
    align-items: center;
  }

  .links-and-payments .payment-methods {
    justify-content: center;
    align-items: center;
  }

  .footer-divider {
    margin: 0.4rem 0 0.2rem;
  }
}
</style>
