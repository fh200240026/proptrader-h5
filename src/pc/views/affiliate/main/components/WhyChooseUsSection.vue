<template>
  <section class="why-choose-us-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      Why Choose To Partner With V Proptrader?
    </motion.h2>
    <div class="features-grid">
      <motion.div
        v-for="(feature, index) in features"
        :key="index"
        class="feature-card"
        :class="`feature-card-${index + 1}`"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 * (index + 1) } }"
      >
        <div class="card-background" :style="{ backgroundImage: `url(${feature.bg})` }"></div>
        <div class="card-content">
          <div class="text-content">
            <h3 class="card-title">{{ feature.title }}</h3>
            <p class="card-description">{{ feature.description }}</p>
          </div>
          <div class="card-icon-placeholder">
            <!-- Icons will be added here later based on your assets -->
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
    description: 'Get 30% Higher Commissions Than The Industry Average—Guaranteed',
    bg: bg1
  },
  {
    title: 'No Withdrawal Limits',
    description: 'Withdraw Anytime With No Restrictions',
    bg: bg2
  },
  {
    title: 'Lifetime Commission',
    description:
      "Once You Refer A Client, You'll Earn Commissions On Every Qualifying Payments They Make.",
    bg: bg3
  },
  {
    title: 'Team Commission',
    description: "Earn Up To 50% Extra From Your Sub-Affiliates' Client Commissions.",
    bg: bg4
  }
])
</script>

<style lang="scss" scoped>
.why-choose-us-section {
  margin: 0 auto;
}

.section-title {
  color: #fff;
  font-size: 0.4rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 0.6rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.4rem;
  max-width: 12rem;
  margin: 0 auto;
  justify-items: center;
}

.feature-card {
  position: relative;
  width: 5.56rem;
  height: 3.1rem;
  padding: 0.4rem;
  border-radius: 0.16rem;
  overflow: hidden;
  border: 1px solid rgb(81 109 167 / 50%);
  background: linear-gradient(145deg, #00050e, #130673);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-0.1rem);
    box-shadow: 0 10px 30px rgb(41 98 255 / 20%);
  }

  .card-background {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0.5;
    z-index: 1;
  }

  .card-content {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    height: 100%;
  }

  .card-title {
    font-family: Poppins;
    font-size: 0.5rem;
    font-weight: 400;
    margin-bottom: 0.15rem;
    font-style: normal;
    line-height: 98.7%; /* 49.35px */
    text-transform: capitalize;
  }

  .card-description {
    color: #8297c0;
    font-size: 0.16rem;
    font-weight: 500;
    max-width: 90%;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .card-icon-placeholder {
    position: absolute;
    right: 0.2rem;
    bottom: 0.2rem;
    width: 1.2rem;
    height: 1.2rem;
    opacity: 0.2;
  }
}

.feature-card-1 {
  .card-title {
    background: linear-gradient(235deg, #fff 53.64%, #a0bfff 76.09%, rgb(110 131 255 / 0%) 101.01%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.feature-card-2 {
  .card-title {
    background: linear-gradient(235deg, #fff 53.64%, #a0bfff 76.09%, rgb(110 131 255 / 0%) 101.01%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.feature-card-3 {
  .card-title {
    background: linear-gradient(243deg, #fff 29.65%, #a0bfff 47.99%, rgb(110 131 255 / 0%) 97.96%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.feature-card-4 {
  .card-title {
    background: linear-gradient(243deg, #fff 29.65%, #a0bfff 47.99%, rgb(110 131 255 / 0%) 97.96%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

@media (width <= 1200px) {
  .features-grid {
    grid-template-columns: 1fr;
    gap: 0.2rem;
    padding: 0 0.24rem;
  }

  .feature-card {
    width: 100%;
    max-width: 5.56rem;
    height: auto;
    aspect-ratio: 5.56 / 3.1;
  }
}
</style>
