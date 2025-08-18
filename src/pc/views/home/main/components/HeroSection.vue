<template>
  <!-- Hero Section -->
  <main class="hero-section">
    <motion.div
      class="hero-content"
      :initial="{ y: 50, opacity: 0 }"
      :in-view="{ y: 0, opacity: 1 }"
      :transition="{ duration: 0.8, delay: 0.2 }"
    >
      <!-- Main Heading -->
      <div class="hero-title">
        <div class="main-heading">
          <motion.span
            class="heading-line heading-white"
            :initial="{ y: 30, opacity: 0 }"
            :in-view="{ y: 0, opacity: 1 }"
            :transition="{ duration: 0.8, delay: 0.4, type: 'spring' }"
            >We Fund & You Trade</motion.span
          >
        </div>
        <div class="sub-heading">
          <motion.span
            class="sub-text"
            :initial="{ y: 20, opacity: 0 }"
            :in-view="{ y: 0, opacity: 1 }"
            :transition="{ duration: 0.8, delay: 0.6 }"
            >Trade With Our Money, Change Your Life</motion.span
          >
        </div>
      </div>

      <!-- CTA Button -->
      <!-- <motion.div
        class="btn-main-wrapper"
        :variants="mainButtonVariants"
        initial="initial"
        animate="animate"
        whileHover="hover"
        whileTap="press"
      >
        <div class="btn-main">
          <motion.div class="shine-effect" :variants="shineEffectVariants" />
          <div class="ellipse" />
          <div class="text-wrapper">Join us now</div>
        </div>
      </motion.div> -->
      <div style="display: flex; gap: 0.2rem">
        <FlowButton
          text="Buy Challenge"
          wrapperColor="#5062ca"
          minWidth="1.98rem"
          minHeight="0.47rem"
          @mousemove="handleActionButtonMouseMove"
          @mouseleave="handleMouseLeave"
          @click="handleJoinUsButtonClick(2000)"
        />
        <FlowButton
          v-if="showFree"
          text="Free Challenge"
          wrapperColor="#ffffff"
          backgroundColor="transparent"
          hideShine
          minWidth="1.98rem"
          minHeight="0.47rem"
          @mousemove="handleActionButtonMouseMove"
          @mouseleave="handleMouseLeave"
          @click="handleJoinUsButtonClick(1000)"
        />
      </div>
    </motion.div>

    <div class="constellation-viewport">
      <div class="constellation-scaler">
        <!-- Constellation -->
        <div class="star-constellation star-constellation--1">
          <img
            src="@/assets/images/home/star-map_1_light.png"
            alt="Star map light"
            class="star-map-light"
          />
        </div>

        <div class="star-constellation star-constellation--2">
          <img
            src="@/assets/images/home/star-map_2_light.png"
            alt="Star map light"
            class="star-map-light"
          />
        </div>

        <div class="star-constellation star-constellation--3">
          <img
            src="@/assets/images/home/star-map_3_light.png"
            alt="Star map light"
            class="star-map-light"
          />
        </div>

        <div class="star-constellation star-constellation--4">
          <img
            src="@/assets/images/home/star-map_4_light.png"
            alt="Star map light"
            class="star-map-light"
          />
        </div>

        <div class="star-constellation star-constellation--5">
          <img
            src="@/assets/images/home/star-map_5_light.png"
            alt="Star map light"
            class="star-map-light"
          />
        </div>

        <div class="star-constellation star-constellation--6">
          <img
            src="@/assets/images/home/star-map_6_light.png"
            alt="Star map light"
            class="star-map-light"
          />
        </div>
      </div>
    </div>

    <!-- Interactive Logo -->
    <motion.div
      class="logo-container"
      :initial="{ opacity: 0, scale: 1.1 }"
      :animate="{ opacity: 1, scale: 1 }"
      :transition="{ duration: 1.2, ease: 'easeOut' }"
      @mousemove="handleMouseMove"
      @mouseleave="handleMouseLeave"
      ref="logoContainerRef"
    >
      <div class="logo-image-wrapper" ref="logoImageWrapperRef">
        <img
          src="@/assets/images/logo/logo_dark.png"
          alt="V Prop Trader Logo Dark"
          class="logo-image"
        />
        <img
          src="@/assets/images/logo/logo_light.png"
          alt="V Prop Trader Logo Light"
          class="logo-image logo-light"
          ref="lightLogoRef"
        />
        <img
          src="@/assets/images/common/light-effect-1.png"
          alt="Light effect"
          class="light-effect"
        />
        <!-- <img src="@/assets/images/common/light.gif" alt="Light effect" class="light-gif" /> -->
      </div>
    </motion.div>
    <!-- Bottom overlays -->
    <!-- <div class="logo-shadow"></div> -->
    <div class="bottom-background"></div>
  </main>
</template>

<script setup>
import { motion } from 'motion-v'
import { ref } from 'vue'
import FlowButton from '@/pc/components/common/FlowButton.vue'
import { useAuthStore } from '@/stores/auth-dialog'
import router from '@/router'
import { ROUTES } from '@/constants/routes'
import { storeToRefs } from 'pinia'
import { useHomeNewStore } from '@/stores/home-new'
import { trackType3 } from '@/server/api/save-event-tracking-log'
const { checkIsLogin } = useAuthStore()

defineOptions({
  name: 'HeroSection'
})

const homeNewStore = useHomeNewStore()
const { homeData } = storeToRefs(homeNewStore)
// 是否展示free
const showFree = computed(() => {
  return homeData.value?.banners?.some(item => item.id === '1928326217374760961')
})

const logoContainerRef = ref(null)
const logoImageWrapperRef = ref(null)
const lightLogoRef = ref(null)

const handleMouseMove = event => {
  const imageWrapper = logoImageWrapperRef.value
  const lightLogo = lightLogoRef.value
  if (!imageWrapper || !lightLogo) return

  const rect = imageWrapper.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top

  lightLogo.style.setProperty('--mouse-x', `${x}px`)
  lightLogo.style.setProperty('--mouse-y', `${y}px`)
  lightLogo.style.opacity = '1'
}

const handleMouseLeave = () => {
  const lightLogo = lightLogoRef.value
  if (lightLogo) {
    lightLogo.style.opacity = '0'
  }
}

const handleActionButtonMouseMove = event => {
  const imageWrapper = logoImageWrapperRef.value
  const lightLogo = lightLogoRef.value
  if (!imageWrapper || !lightLogo) return

  const rect = imageWrapper.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top

  lightLogo.style.setProperty('--mouse-x', `${x}px`)
  lightLogo.style.setProperty('--mouse-y', `${y}px`)
  lightLogo.style.opacity = '1'
}

const handleJoinUsButtonClick = balance => {
  if (!checkIsLogin()) return

  // 添加挑战埋点
  if (balance === 1000) {
    // 免费挑战
    trackType3._trackFreeChallenge()
  } else {
    // 付费挑战
    trackType3._trackPaidChallenge()
  }

  router.push({
    name: ROUTES.PC.ADD_CHALLENGE,
    query: {
      balance
    }
  })
}
</script>

<style lang="scss" scoped>
// Hero 区域
.hero-section {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 10.8rem;
}

.hero-content {
  position: relative;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
  padding: 2.59rem 0.24rem;
  text-align: center;
  max-width: 9.15rem;
  gap: 0.6rem;
  pointer-events: none;
}

.hero-content > * {
  pointer-events: auto;
}

.hero-title {
  margin-bottom: 0;
}

.main-heading {
  font-size: 0.36rem;
  line-height: 0.4rem;
  font-weight: 500;
}

.heading-line {
  display: block;
  background: linear-gradient(90deg, #86aeff 0.22%, #e8e4ff 44.02%, #fff 107.17%);
  font-size: 0.8rem;
  font-weight: 600;
  text-align: center;
  min-height: 0.5rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.sub-heading {
  margin-top: 0.2rem;
}

.sub-text {
  display: block;
  color: $primary-light-blue;
  font-size: 0.2rem;
  font-weight: 400;
  text-align: center;
  line-height: 1.4;
}

.logo-container {
  position: absolute;
  top: 5.93rem;
  left: 50%;
  translate: -50% -50%;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 3.9265rem;
  height: 3.181rem;
  cursor: pointer;
}

.logo-image-wrapper {
  position: relative;
  width: 100%;
}

.logo-image {
  position: absolute;
  width: 100%;
  object-fit: contain;
}

.logo-light {
  z-index: 2;
  opacity: 0;
  transition: opacity 0.3s ease-out;
  mask-image: radial-gradient(
    ellipse 5.5rem 4.5rem at var(--mouse-x, -5.5rem) var(--mouse-y, -4.5rem),
    black 0%,
    transparent 90%
  );
}

.light-effect {
  position: absolute;
  top: 0.75rem;
  left: 50%;
  z-index: 10;
  width: 1.874rem;
  height: 1.35rem;
  transform: translateX(-50%);
  mix-blend-mode: screen;
  pointer-events: none;
}

.light-gif {
  position: absolute;
  top: 0.35rem;
  left: 50%;
  width: 3.6rem;
  height: 3.6rem;
  transform: translateX(-50%);
  mix-blend-mode: screen;
  pointer-events: none;
}

.logo-shadow {
  position: absolute;
  top: 7.75rem;
  left: 50%;
  z-index: 5;
  width: 5.84rem;
  height: 2.51rem;
  margin: 0 auto;
  transform: translateX(-50%);
  background-image: url('@/assets/images/home/banner-logo_shadow.png');
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
}

// .bottom-background {
//   position: absolute;
//   top: calc(10.8rem - 5.26rem);
//   left: 50%;
//   z-index: 4;
//   width: 100%;
//   height: 5.26rem;
//   max-width: 19.2rem;
//   transform: translateX(-50%);
//   background-image: url('@/assets/images/home/banner-background_bottom.webp');
//   background-size: cover;
//   background-position: bottom center;
//   background-repeat: no-repeat;
//   pointer-events: none;
// }

.bottom-background {
  position: absolute;

  // top: calc(10.8rem - 5.26rem);
  top: 0;
  left: 50%;
  z-index: 4;
  width: 100%;

  // height: 5.26rem;
  height: 10.8rem;
  max-width: 19.2rem;
  transform: translateX(-50%);
  background-image: url('@/assets/images/home/banner-background_bottom_tiny.png');
  background-size: cover;
  background-position: bottom center;
  background-repeat: no-repeat;
  pointer-events: none;
}

.constellation-viewport {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 10.8rem;
  margin: 0 auto;
  max-width: 19.2rem;
  pointer-events: none;
  overflow: hidden;
}

.constellation-scaler {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: all;
}

/* When viewport is NARROWER or has the same aspect ratio as the image (16/9) */
@media (aspect-ratio <= 16/9) {
  .constellation-scaler {
    width: calc(10.8rem * 16 / 9); /* e.g., 19.2rem */
    height: 100%; /* e.g., 10.8rem */
  }
}

/* When viewport is WIDER than the image */
@media (aspect-ratio >= 16/9) {
  .constellation-scaler {
    width: 100%;
    aspect-ratio: 16 / 9;
  }
}

.star-constellation {
  position: absolute;
  pointer-events: all;

  &--1 {
    top: 1.33rem;
    left: 0.95rem;
    width: 2.58rem;
  }

  &--2 {
    top: 0.2rem;
    left: 4.73rem;
    width: 2.18rem;
  }

  &--3 {
    top: 2.57rem;
    left: 4.75rem;
    width: 1.82rem;
  }

  &--4 {
    top: 0.48rem;
    right: 6.08rem;
    width: 1.82rem;
  }

  &--5 {
    top: 1.33rem;
    right: 3.06rem;
    width: 1.82rem;
  }

  &--6 {
    top: 1.4rem;
    right: 0.68rem;
    width: 1.58rem;
  }

  img {
    display: block;
    width: 100%;
    height: auto;
  }

  .star-map-light {
    position: absolute;
    border-width: 0.07rem;
    opacity: 0;
    transition: opacity 0.4s ease-in-out;
  }

  &:hover .star-map-light {
    opacity: 1;
  }
}

// .btn-main-wrapper {
//   display: flex;
//   justify-content: center;
//   width: fit-content;
//   margin: 0 auto;
//   padding: 0.025rem;
//   border-radius: 0.14rem;
//   border: 0.01rem solid #5062ca;
// }

// .btn-main {
//   position: relative;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   min-width: 1.98rem;
//   min-height: 0.47rem;
//   padding: 0.1rem 0.2rem;
//   background: #3b76ec;
//   border-color: transparent;
//   border-radius: 0.1rem;
//   gap: 0.1rem;
//   overflow: hidden;
//   cursor: pointer;

//   .shine-effect {
//     position: absolute;
//     top: 0;
//     left: 0;
//     z-index: 1;
//     display: none;
//     width: 100%;
//     height: 100%;
//     background: linear-gradient(90deg, transparent, rgb(255 255 255 / 20%), transparent);
//   }

//   .ellipse {
//     position: absolute;
//     top: 0.4rem;
//     left: 0;
//     width: 100%;
//     height: 1.5rem;
//     background-color: #fff;
//     border-radius: 0.75rem;
//     filter: blur(0.21rem);
//   }

//   .text-wrapper {
//     position: relative;
//     width: fit-content;
//     color: #fff;
//     font-size: 0.18rem;
//     font-weight: 400;
//     text-align: center;
//     letter-spacing: 0;
//     line-height: normal;
//   }
// }

// 响应式布局
@media (width <= 1024px) {
  .heading-line {
    font-size: 0.5rem;
  }
}

// 640px以上的屏幕 (小屏幕/平板)
@media (width >= 640px) {
  .main-heading {
    font-size: 0.48rem;
    line-height: 1;
  }
}

// 1024px以上的屏幕 (桌面端)
@media (width >= 1024px) {
  .hero-section {
    // padding: 1.28rem 0.24rem;
  }

  .main-heading {
    font-size: 0.6rem;
    line-height: 1;
  }
}

// 1280px以上的屏幕 (大桌面端)
@media (width >= 1280px) {
  .main-heading {
    font-size: 0.72rem;
    line-height: 1;
  }
}
</style>
