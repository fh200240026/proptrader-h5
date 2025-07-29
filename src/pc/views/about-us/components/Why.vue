<template>
  <section class="prop-store">
    <div class="features-grid">
      <motion.div
        class="text-con"
        :initial="{ opacity: 0, x: -50 }"
        :in-view="{ opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.5 } }"
      >
        <div class="title-con">
          <div class="info-title">
            <span>Why We Wake Up and</span>
          </div>
          <div class="info-title">
            <span>Come to Work Everyday</span>
          </div>
        </div>
        <div class="info-con">
          <div class="sub-title">Expert financial consulting</div>
          <div class="info-text">
            With a professional and diversified business elite team and partners, we are committed
            to providing financial institutions with comprehensive, professional and customized
            business consulting, including but not limited to overseas marketing strategy, brand
            incubation, resource docking, market research and legal compliance consulting services.
          </div>
          <div class="sub-title">Tailored business solutions</div>
          <div class="info-text">
            Despite our different approaches to trading, we mutually agree that professionalism can
            only be achieved through strong discipline in observing one's own rules. By maintaining
            rigorous self-discipline, one reaches a point where team spirit and unobtrusive
            supervision of other traders form the backbone of conscientious and successful trading.
          </div>
        </div>
      </motion.div>
      <motion.div
        :class="['image-con', currentIndex === 1 ? '' : 'left']"
        :initial="{ opacity: 0, x: 50 }"
        :in-view="{ opacity: 1, x: 0, transition: { duration: 0.5, delay: 0 } }"
      >
        <img
          class="arrow-icon"
          src="@/assets/images/aboutus/arrow.png"
          alt=""
          @click="currentIndex = currentIndex === 1 ? 2 : 1"
        />
        <img class="img-main" :src="currentIndex === 1 ? why1 : why2" alt="" />
        <div class="progress-con" @click="currentIndex = currentIndex === 1 ? 2 : 1">
          <div class="actived-con" @click.stop></div>
        </div>
        <div class="next-img-con">
          <img class="next-img" :src="currentIndex === 1 ? why2 : why1" alt="" />
        </div>
      </motion.div>
    </div>

    <div class="meet-grid">
      <motion.div
        class="text-con"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5 } }"
      >
        <div class="info-title">Meet the Team Behind</div>
        <div class="info-desc">
          V Proptrader is a leading trading firm committed to providing unparalleled opportunities
          and resources for traders to excel in the financial market. Our team of industry veterans,
          finandcial experts, and technology enthusiasts work tirelessly to deliver innovative
        </div>
      </motion.div>
      <motion.div
        class="img-list"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5 } }"
      >
        <swiper
          class="img-swiper"
          :modules="[Autoplay, FreeMode]"
          :slides-per-view="'auto'"
          :space-between="24"
          :loop="true"
          :free-mode="{
            enabled: true,
            momentum: true,
            momentumRatio: 0.25,
            momentumBounce: false
          }"
          :autoplay="{
            delay: 0,
            disableOnInteraction: false,
            stopOnLastSlide: false,
            pauseOnMouseEnter: true
          }"
          :speed="10000"
          ref="swiperRef"
        >
          <swiper-slide v-for="(img, index) in imgList" :key="index + 12" class="img-grid-slide">
            <img class="img-item" :src="img" alt="" />
          </swiper-slide>
        </swiper>
      </motion.div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { motion } from 'motion-v'
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, FreeMode } from 'swiper/modules'
// Import Swiper styles
import 'swiper/css'
import 'swiper/css/free-mode'
import why1 from '@/assets/images/aboutus/why1.png'
import why2 from '@/assets/images/aboutus/why2.png'
import itemImg from '@/assets/images/aboutus/box.png'
import itemImg1 from '@/assets/images/aboutus/box1.png'
import itemImg2 from '@/assets/images/aboutus/box2.png'
import itemImg3 from '@/assets/images/aboutus/box3.png'

defineOptions({
  name: 'AboutUsSection'
})
const currentIndex = ref(1)

const imgList = ref([
  itemImg,
  itemImg1,
  itemImg2,
  itemImg3,
  itemImg,
  itemImg1,
  itemImg2,
  itemImg3,
  itemImg,
  itemImg1,
  itemImg2,
  itemImg3
])
</script>

<style lang="scss" scoped>
.prop-store {
  margin: 0 auto;
  padding: 1.4rem 0 2.32rem;

  .features-grid {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 1rem;

    .text-con {
      width: 5.6rem;

      .title-con {
        position: relative;
        font-family: Poppins;
        font-size: 0.4rem;
        font-weight: 600;
        font-style: semibold;
        line-height: 1.5;
        letter-spacing: 0%;
        vertical-align: middle;
        text-transform: capitalize;
        margin-bottom: 0.85rem;
      }

      .info-con {
        font-family: Poppins;
        font-size: 0.16rem;
        font-weight: 400;
        font-style: regular;
        line-height: 1.5;
        letter-spacing: 0%;
        vertical-align: middle;

        .sub-title {
          color: #ececec;
          font-family: Poppins;
          font-size: 0.22rem;
          font-weight: 600;
          font-style: semibold;
          line-height: 1.5;
          letter-spacing: 0%;
          vertical-align: middle;
          margin-bottom: 0.08rem;
        }

        .info-text {
          margin-bottom: 0.34rem;
          color: $primary-light-blue;

          &:last-child {
            margin-bottom: 0;
          }
        }
      }
    }

    .image-con {
      position: relative;
      width: 5rem;

      @media screen and (width <= 1180px) {
        margin-top: 0.5rem;
      }

      .arrow-icon {
        position: absolute;
        top: 50%;
        right: -1.78rem;
        z-index: 99;
        width: 1.2rem;
        cursor: pointer;
        transform: translateY(-50%);

        @media screen and (width <= 1400px) {
          right: -0.4rem;
        }

        @media screen and (width <= 1180px) {
          top: -1.2rem;
          right: -0.4rem;
        }
      }

      .img-main {
        width: 5rem;
      }

      .next-img-con {
        position: absolute;
        top: 50%;
        right: -0.6rem;
        z-index: 1;
        width: 4.4rem;
        height: 4.4rem;
        transform: translate(100%, -50%);

        .next-img {
          height: 100%;
        }

        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(270deg, #000 39.55%, rgb(0 0 0 / 84%) 110.57%);
        }

        @media screen and (width <= 1400px) {
          display: none;
        }
      }

      .progress-con {
        position: relative;
        width: 100%;
        height: 0.08rem;
        background-color: rgb(255 255 255 / 20%);
        margin-top: 0.3rem;
        cursor: pointer;

        .actived-con {
          position: absolute;
          top: 0;
          left: 0;
          width: 50%;
          height: 100%;
          background-color: #516da7;
          transition: left 0.5s ease-in-out;
        }
      }

      &.left {
        .arrow-icon {
          transform: translateY(-50%) rotate(180deg);
          right: unset;
          left: -1rem;

          @media screen and (width <= 1400px) {
            left: -0.4rem;
          }
        }

        .progress-con {
          .actived-con {
            left: 50%;
          }
        }
      }
    }
  }

  .meet-grid {
    .text-con {
      padding-top: 1rem;
      padding-bottom: 0.7rem;
      position: relative;
      width: 10.58rem;
      max-width: 100%;
      margin: 0 auto;

      .info-title {
        font-family: Poppins;
        font-size: 0.6rem;
        font-weight: 600;
        text-align: center;
        font-style: semibold;
        line-height: 1.5;
        letter-spacing: 0%;
        vertical-align: middle;
        text-transform: capitalize;
        margin-bottom: 0.22rem;
      }

      .info-desc {
        font-family: Poppins;
        font-size: 0.18rem;
        font-weight: 400;
        text-align: center;
        font-style: regular;
        line-height: 1.5;
        letter-spacing: 0%;
        vertical-align: middle;
      }

      &::before {
        position: absolute;
        top: -0.91rem;
        left: 50%;
        z-index: 0;
        display: block;
        width: 7.6rem;
        height: 5.88rem;
        content: '';
        background-image: url('@/assets/images/aboutus/pattern.png');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        transform: translateX(-50%);
      }

      &::after {
        position: absolute;
        top: -1.23rem;
        left: 50%;
        z-index: 0;
        display: block;
        width: 6rem;
        height: 6rem;
        content: '';
        background-image: url('@/assets/images/aboutus/ellipse.png');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        transform: translateX(-50%);
      }
    }

    .img-list {
      height: 5.41rem;

      .img-swiper {
        height: 100%;

        :deep(.swiper-wrapper) {
          transition-timing-function: linear; /* 之前是ease-out */
          transition-timing-function: linear;
          transition-timing-function: linear;
          transition-timing-function: linear;
          transition-timing-function: linear;
        }
      }

      .img-grid-slide {
        display: inline-block;
        width: unset;
        height: 100%;

        .img-item {
          height: 100%;
        }
      }
    }
  }
}
</style>
