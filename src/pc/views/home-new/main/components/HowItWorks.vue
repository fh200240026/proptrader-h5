<template>
  <section class="how-it-works-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      How It Works
    </motion.h2>
    <div class="works-container">
      <!-- Column 1 -->
      <div class="works-column">
        <motion.div
          v-for="item in column1Items"
          :key="item.number"
          :class="['work-item', `work-item--${item.type}`, `work-item--${item.number}`]"
          :style="{ order: item.number, backgroundImage: `url(${item.image})` }"
          :initial="{ opacity: 0, y: 50 }"
          :in-view="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: item.number * 0.1 }
          }"
        >
          <div class="item-content">
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-description">{{ item.description }}</p>
          </div>
          <!-- <div class="item-bg-number">{{ item.number }}</div> -->
        </motion.div>
      </div>
      <!-- Column 2 -->
      <div class="works-column">
        <motion.div
          v-for="item in column2Items"
          :key="item.number"
          :class="['work-item', `work-item--${item.type}`, `work-item--${item.number}`]"
          :style="{ order: item.number, backgroundImage: `url(${item.image})` }"
          :initial="{ opacity: 0, y: 50 }"
          :in-view="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: item.number * 0.1 }
          }"
        >
          <div class="item-content">
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-description">{{ item.description }}</p>
          </div>
          <!-- <div class="item-bg-number">{{ item.number }}</div> -->
        </motion.div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { motion } from 'motion-v'
import howItWorks1 from '@/assets/images/home/how-it-works_1.png'
import howItWorks2 from '@/assets/images/home/how-it-works_2.png'
import howItWorks3 from '@/assets/images/home/how-it-works_3.png'
import howItWorks4 from '@/assets/images/home/how-it-works_4.png'

defineOptions({
  name: 'HowItWorks'
})

const workItems = ref([
  {
    number: 1,
    title: 'Select The Type Of Challenge You Want To Participate In',
    description: 'Use V Proptrader To Help You Trade Successfully And Achieve Maximum Returns',
    image: howItWorks1,
    type: 'short'
  },
  {
    number: 2,
    title: 'Achieve Goals And Pass Challenges',
    description:
      'By Meeting The Risk Requirements And Profit Requirements Needed To Complete The Challenges, You Will Successfully Pass Them',
    image: howItWorks2,
    type: 'long'
  },
  {
    number: 3,
    title: 'Obtain A Real Capital Account',
    description:
      'You Will Obtain A Real Capital Account For Trading Without The Need For Profit Targets',
    image: howItWorks3,
    type: 'long'
  },
  {
    number: 4,
    title: 'Profit Withdrawal And Challenge Fee Refund',
    description:
      'You Can Withdraw At Any Time. We Support Various Methods Such As Digital Currency, Visa, Mastercard, And Local Banks.',
    image: howItWorks4,
    type: 'short'
  }
])

const column1Items = computed(() => workItems.value.filter((_, index) => index % 2 === 0))
const column2Items = computed(() => workItems.value.filter((_, index) => index % 2 !== 0))
</script>

<style lang="scss" scoped>
.how-it-works-section {
  margin: 1rem auto;
  text-align: center;
}

.section-title {
  margin-bottom: 0.8rem;
}

.works-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.48rem;
  max-width: 11.6rem;
  margin: 0 auto;

  @media (width >= 768px) {
    flex-direction: row;
  }
}

.works-column {
  /* On mobile, "unwrap" the columns so items can be ordered freely */
  display: contents;

  /* On desktop, they become actual flex columns */
  @media (width >= 768px) {
    display: flex;
    flex-direction: column;
    flex: 1;
  }
}

.work-item {
  position: relative;
  width: 5.56rem;
  margin-bottom: 0.48rem;
  padding: 0.42rem 0.32rem;
  color: #fff;
  text-align: left;
  border-radius: 0.24rem;
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.4s ease;

  &::before {
    position: absolute;
    top: -1.07rem;
    right: -0.77rem;
    z-index: 1;
    width: 2.15rem;
    height: 2.15rem;
    background: linear-gradient(228deg, #f3f7ff 42.55%, #214386 83.23%);
    content: '';
    transform: rotate(2.268deg);
    flex-shrink: 0;
    filter: blur(1.045rem);
    opacity: 0;
    transition: opacity 0.6s ease-in-out;
  }

  &--1 {
    position: relative;

    &::after {
      position: absolute;
      top: 1.4rem;
      left: 0.2rem;
      z-index: 2;
      width: 0.86rem;
      height: 1.79rem;
      background: linear-gradient(
        225deg,
        transparent 20%,
        rgb(255 255 255 / 30%) 40%,
        rgb(255 255 255 / 100%) 50%,
        rgb(255 255 255 / 30%) 60%,
        transparent 80%
      );
      content: '';
      background-size: 300% 300%;
      background-position: 200% 0%;
      mask-image: url('@/assets/images/home/how-it-works_1_number.png');
      mask-size: contain;
      mask-position: center;
      mask-repeat: no-repeat;
      box-shadow: 0 0 20px rgb(255 255 255 / 50%);
      transition:
        background-position 0.8s ease-out,
        box-shadow 0.8s ease-out;
    }

    &:hover {
      &::after {
        background-position: 150% 150%;
        box-shadow:
          0 0 30px rgb(255 255 255 / 80%),
          0 0 60px rgb(255 255 255 / 40%);
      }
    }
  }

  &--2 {
    position: relative;

    &::after {
      position: absolute;
      top: 2.5rem;
      left: 0.2rem;
      z-index: 2;
      width: 1.28rem;
      height: 1.88rem;
      background: linear-gradient(
        225deg,
        transparent 20%,
        rgb(255 255 255 / 30%) 40%,
        rgb(255 255 255 / 100%) 50%,
        rgb(255 255 255 / 30%) 60%,
        transparent 80%
      );
      content: '';
      background-size: 300% 300%;
      background-position: 200% 0%;
      mask-image: url('@/assets/images/home/how-it-works_2_number.png');
      mask-size: contain;
      mask-position: center;
      mask-repeat: no-repeat;
      box-shadow: 0 0 20px rgb(255 255 255 / 50%);
      transition:
        background-position 0.8s ease-out,
        box-shadow 0.8s ease-out;
    }

    &:hover {
      &::after {
        background-position: 150% 150%;
        box-shadow:
          0 0 30px rgb(255 255 255 / 80%),
          0 0 60px rgb(255 255 255 / 40%);
      }
    }
  }

  &--3 {
    position: relative;

    &::after {
      position: absolute;
      top: 2.5rem;
      left: 0;
      z-index: 2;
      width: 1.26rem;
      height: 1.85rem;
      background: linear-gradient(
        225deg,
        transparent 20%,
        rgb(255 255 255 / 30%) 40%,
        rgb(255 255 255 / 100%) 50%,
        rgb(255 255 255 / 30%) 60%,
        transparent 80%
      );
      content: '';
      background-size: 300% 300%;
      background-position: 200% 0%;
      mask-image: url('@/assets/images/home/how-it-works_3_number.png');
      mask-size: contain;
      mask-position: center;
      mask-repeat: no-repeat;
      box-shadow: 0 0 20px rgb(255 255 255 / 50%);
      transition:
        background-position 0.8s ease-out,
        box-shadow 0.8s ease-out;
    }

    &:hover {
      &::after {
        background-position: 150% 150%;
        box-shadow:
          0 0 30px rgb(255 255 255 / 80%),
          0 0 60px rgb(255 255 255 / 40%);
      }
    }
  }

  &--4 {
    position: relative;

    &::after {
      position: absolute;
      top: 1.45rem;
      left: 0.25rem;
      z-index: 2;
      width: 1.23rem;
      height: 1.72rem;
      background: linear-gradient(
        225deg,
        transparent 20%,
        rgb(255 255 255 / 30%) 40%,
        rgb(255 255 255 / 100%) 50%,
        rgb(255 255 255 / 30%) 60%,
        transparent 80%
      );
      content: '';
      background-size: 300% 300%;
      background-position: 200% 0%;
      mask-image: url('@/assets/images/home/how-it-works_4_number.png');
      mask-size: contain;
      mask-position: center;
      mask-repeat: no-repeat;
      box-shadow: 0 0 20px rgb(255 255 255 / 50%);
      transition:
        background-position 0.8s ease-out,
        box-shadow 0.8s ease-out;
    }

    &:hover {
      &::after {
        background-position: 150% 150%;
        box-shadow:
          0 0 30px rgb(255 255 255 / 80%),
          0 0 60px rgb(255 255 255 / 40%);
      }
    }
  }

  &--short {
    min-height: 3.18rem;
  }

  &--long {
    min-height: 4.38rem;
  }

  &:hover {
    &::before {
      opacity: 1;
    }
  }
}

.item-content {
  position: relative;
  z-index: 2;
}

.item-title {
  font-size: 0.2rem;
  font-weight: 600;
  line-height: 120%;
  margin-bottom: 0.16rem;
  max-width: 80%;
}

.item-description {
  color: #a0a0a0;
  font-size: 0.14rem;
  font-weight: 400;

  // max-width: 90%;
  line-height: 120%;
}

.item-bg-number {
  position: absolute;
  right: -0.2rem;
  bottom: -0.4rem;
  z-index: 1;
  color: rgb(255 255 255 / 5%);
  font-size: 2.8rem;
  font-weight: 700;
  user-select: none;
}
</style>
