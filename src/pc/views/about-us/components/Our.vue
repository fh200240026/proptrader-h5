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
            <span>Our Mission</span>
          </div>
        </div>
        <div class="info-con">
          <div class="info-text">
            We are continuously developing this project into an international investment company.
            This change will allow us to create a global platform where, at certain points, we will
            be able to offer a unique composition of retail traders trading for our company to
            investors with the possibility to invest in a portfolio of traders of their choice.
          </div>
          <div class="info-text">
            Let's get together to create a global community of successful retail traders and build
            an investment portfolio that has no precedent in the world.
          </div>
        </div>
      </motion.div>
    </div>
    <div class="features-grid right">
      <motion.div
        class="text-con"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5 } }"
      >
        <div class="title-con right">
          <div class="info-title">
            <span>Our Team</span>
          </div>
        </div>
        <div class="info-con">
          <div class="info-text">
            V Prop Trader is a place where talent is cherished and cultivated. Our team is built by
            highly committed professionals, but what truly stands behind the success of V Prop
            Trader is tight cooperation between our teams and the overall friendly spirit that rules
            our company. Thanks to such environment, we're able to grow our skillsets both
            individually and also as a team.
          </div>
          <div class="info-text">
            Every colleague is an expert in their field just as our V Prop Traders are experts in
            trading. With more V Prop Traders, more V Prop Trader Team players are necessary to
            satisfy their trading needs. Providing an A to Z customer care, creating an analytic
            trading environment with the best possible conditions, or providing high-class education
            – all of that is a part of our goal. Trading is our passion.
          </div>
        </div>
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
  padding: 1.2rem 0 0.4rem;
  background-color: #060227;
  .features-grid {
    position: relative;
    width: 11.82rem;
    max-width: 100%;
    margin: 0 auto;
    background-image: url(@/assets/images/aboutus/our1.png);
    background-position: left;
    background-size: cover;
    background-repeat: no-repeat;
    padding-bottom: 1.07rem;
    .text-con {
      width: 6.84rem;
      .title-con {
        font-family: Poppins;
        font-weight: 600;
        font-style: SemiBold;
        font-size: 0.4rem;
        line-height: 1.5;
        letter-spacing: 0%;
        text-transform: capitalize;
        position: relative;
        padding-top: 0.2rem;
        margin-bottom: 0.7rem;
        .info-title {
          display: inline-block;
          position: relative;
          &::before {
            content: '';
            display: block;
            width: 100%;
            height: 0.24rem;
            background-color: $primary-color-pc;
            position: absolute;
            top: 50%;
            left: 0;
            transform: translateY(-40%);
            z-index: 0;
          }
          > span {
            position: relative;
            z-index: 1;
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
          margin-bottom: 0.4rem;
          &:last-child {
            margin-bottom: 0;
          }
        }
      }
    }
    &.right {
      background-image: url(@/assets/images/aboutus/our2.png);
      display: flex;
      justify-content: flex-end;
      background-position: right;
      .text-con {
        .title-con {
          text-align: right;
        }
      }
    }
    @media screen and (max-width: 1182px) {
      background-image: unset;
      &.right {
        background-image: unset;
      }
      .text-con {
        width: 100%;
        padding: 0 20px;
      }
    }
  }
}
</style>
