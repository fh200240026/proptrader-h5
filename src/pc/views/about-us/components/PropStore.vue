<template>
  <section class="prop-store">
    <div class="features-grid">
      <motion.div
        class="text-con"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5 } }"
      >
        <div class="title-con">
          <div class="info-title">
            <span>V Prop Trader</span>
            <img class="vector-img" src="@/assets/images/aboutus/vector.png" alt="" />
          </div>
          <div class="info-title">
            <img class="vector-img" src="@/assets/images/aboutus/vector.png" alt="" />
            <span>Store</span>
          </div>
        </div>
        <div class="info-con">
          <div class="info-text">
            We were contributing to each other's trading system as well as bringing up different
            ideas about money and risk management.
          </div>
          <div class="info-text">
            Despite our different approaches to trading, we mutually agree that professionalism can
            only be achieved through strong discipline in observing one's own rules. By maintaining
            rigorous self-discipline, one reaches a point where team spirit and unobtrusive
            supervision of other traders form the backbone of conscientious and successful trading.
          </div>
        </div>
      </motion.div>
      <motion.div
        class="image-con"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0 } }"
      >
        <img class="img-top" src="@/assets/images/aboutus/store.png" alt="" />
        <img class="img-main" src="@/assets/images/aboutus/store-main.png" alt="" />
      </motion.div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { motion } from 'motion-v'
import bg1 from '@/assets/images/affiliate/card-background-1_tiny.png'
import bg2 from '@/assets/images/affiliate/card-background-2_tiny.png'
import bg3 from '@/assets/images/affiliate/card-background-3_tiny.png'
import bg4 from '@/assets/images/affiliate/card-background-4_tiny.png'

defineOptions({
  name: 'WhyChooseUsSection'
})

const features = ref([
  {
    title: '30% More',
    description: 'Get 30% higher commissions than the industry average—guaranteed',
    bg: bg1
  },
  {
    title: 'No Withdrawal Limits',
    description: 'Withdraw anytime with no restrictions',
    bg: bg2
  },
  {
    title: 'Lifetime Commission',
    description:
      "Once you refer a client, you'll earn commissions on every qualifying payments they make.",
    bg: bg3
  },
  {
    title: 'Team Commission',
    description: "Earn up to 50% extra from your sub-affiliates' client commissions.",
    bg: bg4
  }
])
</script>

<style lang="scss" scoped>
.prop-store {
  margin: 0 auto;
  padding: 2.15rem 0 1.4rem;
  .features-grid {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.53rem;
    .text-con {
      width: 4.89rem;
      .title-con {
        font-family: Poppins;
        font-weight: 600;
        font-style: SemiBold;
        font-size: 0.4rem;
        line-height: 1.5;
        letter-spacing: 0%;
        text-align: center;
        vertical-align: middle;
        text-transform: capitalize;
        position: relative;
        padding-top: 0.49rem;
        margin-bottom: 0.62rem;
        &::before {
          content: '';
          display: block;
          width: 1.18rem;
          height: 1.18rem;
          background-image: url(@/assets/images/aboutus/store1.png);
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          position: absolute;
          top: 0.089rem;
          left: 0;
        }
        .info-title {
          display: flex;
          align-items: center;
          gap: 0.07rem;
          margin-bottom: 0.06rem;
          &:last-child {
            margin-bottom: 0;
          }
          .vector-img {
            height: 0.35rem;
          }
          &:first-child {
            padding-left: 0.7rem;
          }
        }
      }
      .info-con {
        font-family: Poppins;
        font-weight: 400;
        font-style: Regular;
        font-size: 0.18rem;
        line-height: 1.5;
        letter-spacing: 0%;
        vertical-align: middle;
        .info-text {
          margin-bottom: 0.2rem;
          &:last-child {
            margin-bottom: 0;
          }
        }
      }
    }
    .image-con {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      .img-top {
        height: 0.98rem;
        margin-bottom: 0.12rem;
      }
      .img-main {
        height: 4.34rem;
      }
    }
  }
}
</style>
