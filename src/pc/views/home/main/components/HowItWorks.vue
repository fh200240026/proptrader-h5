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
import howItWorks1 from '@/assets/images/home/how-it-works_new_1.webp'
import howItWorks2 from '@/assets/images/home/how-it-works_new_2.webp'
import howItWorks3 from '@/assets/images/home/how-it-works_new_3.webp'
import howItWorks4 from '@/assets/images/home/how-it-works_new_4.webp'

defineOptions({
  name: 'HowItWorks'
})

const workItems = ref([
  {
    number: 1,
    title: 'Select Your Challenge',
    description:
      'Choose a challenge that aligns with your trading preferences. We offer multiple options, including 1-step and 2-step evaluations, as well as direct access to real funded accounts with no challenge required.',
    image: howItWorks1,
    type: 'short'
  },
  {
    number: 2,
    title: 'Pass the Challenge',
    description:
      'Successfully complete the challenge by achieving the specified profit target while adhering to the risk management rules.',
    image: howItWorks2,
    type: 'long'
  },
  {
    number: 3,
    title: 'Receive a Real Funded Trading Account',
    description:
      'Upon successful completion, you will be granted a real funded account with no ongoing profit targets—allowing you to focus solely on consistent trading.',
    image: howItWorks3,
    type: 'long'
  },
  {
    number: 4,
    title: 'Withdraw Profits and Refund of Your Challenge Fee',
    description:
      'Withdraw your profits at any time through a variety of payment methods, including cryptocurrencies, Visa, Mastercard, and local bank transfers. Your initial challenge fee will also be refunded.',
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
  background: linear-gradient(91deg, #fff 34.23%, #93b7ff 51.88%, #fff 66.89%);
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.8rem;
}

.works-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.48rem;
  max-width: 11.6rem;
  margin: 0 auto;
  scale: 0.88;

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
  width: 5.68rem;
  padding: 0.22rem 0.32rem;
  background: #100a37;
  color: #fff;
  text-align: left;
  margin-bottom: 0.48rem;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.4s ease;
  border-radius: 0.2rem;
  border: 1px solid rgb(76 84 100 / 50%);
  background-origin: border-box;
  box-sizing: border-box;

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
    min-height: 3.23rem;

    &::after {
      position: absolute;
      inset: 0;
      z-index: 2;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        225deg,
        transparent 20%,
        rgb(255 255 255 / 30%) 40%,
        rgb(255 255 255 / 100%) 50%,
        rgb(255 255 255 / 30%) 60%,
        transparent 80%
      );
      content: '';
      background-size: 100% 100%;
      background-position: 100% 0%;
      mask-image: url('@/assets/images/home/how-it-works_new_1_number.webp');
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
        background-size: 300% 300%;
        background-position: 200% 0%;
        box-shadow:
          0 0 30px rgb(255 255 255 / 80%),
          0 0 60px rgb(255 255 255 / 40%);
      }
    }
  }

  &--2 {
    position: relative;
    min-height: 2.71rem;

    &::after {
      position: absolute;
      inset: 0;
      z-index: 2;
      background: linear-gradient(
        225deg,
        transparent 20%,
        rgb(255 255 255 / 30%) 40%,
        rgb(255 255 255 / 100%) 50%,
        rgb(255 255 255 / 30%) 60%,
        transparent 80%
      );
      content: '';
      background-size: 100% 100%;
      background-position: 100% 0%;
      mask-image: url('@/assets/images/home/how-it-works_new_2_number.webp');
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
        background-size: 300% 300%;
        background-position: 200% 0%;
        box-shadow:
          0 0 30px rgb(255 255 255 / 80%),
          0 0 60px rgb(255 255 255 / 40%);
      }
    }
  }

  &--3 {
    position: relative;
    min-height: 2.84rem;

    &::after {
      position: absolute;
      inset: 0;
      z-index: 2;
      background: linear-gradient(
        225deg,
        transparent 20%,
        rgb(255 255 255 / 30%) 40%,
        rgb(255 255 255 / 100%) 50%,
        rgb(255 255 255 / 30%) 60%,
        transparent 80%
      );
      content: '';
      background-size: 100% 100%;
      background-position: 100% 0%;
      mask-image: url('@/assets/images/home/how-it-works_new_3_number.webp');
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
        background-size: 300% 300%;
        background-position: 200% 0%;
        box-shadow:
          0 0 30px rgb(255 255 255 / 80%),
          0 0 60px rgb(255 255 255 / 40%);
      }
    }
  }

  &--4 {
    position: relative;
    min-height: 3.36rem;

    &::after {
      position: absolute;
      inset: 0;
      z-index: 2;
      background: linear-gradient(
        225deg,
        transparent 20%,
        rgb(255 255 255 / 30%) 40%,
        rgb(255 255 255 / 100%) 50%,
        rgb(255 255 255 / 30%) 60%,
        transparent 80%
      );
      content: '';
      background-size: 100% 100%;
      background-position: 100% 0%;
      mask-image: url('@/assets/images/home/how-it-works_new_4_number.webp');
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
        background-size: 300% 300%;
        background-position: 200% 0%;
        box-shadow:
          0 0 30px rgb(255 255 255 / 80%),
          0 0 60px rgb(255 255 255 / 40%);
      }
    }
  }

  // &--short {
  //   min-height: 3.18rem;
  // }

  // &--long {
  //   min-height: 4.38rem;
  // }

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

@media (width < 768px) {
  .works-container {
    padding: 0 0.16rem;
    gap: 0.24rem;
  }

  .work-item {
    width: 100%;
    height: auto;
    margin-bottom: 0;
    padding: 0.24rem;

    &--1::after {
      top: 45%;
      left: 4%;
      width: 15%;
      height: 56%;
    }

    &--2::after {
      top: 57%;
      left: 4%;
      width: 23%;
      height: 43%;
    }

    &--3::after {
      top: 57%;
      left: 1%;
      width: 23%;
      height: 42%;
    }

    &--4::after {
      top: 45%;
      left: 5%;
      width: 22%;
      height: 54%;
    }
  }

  // .work-item--short {
  //   min-height: unset;
  //   aspect-ratio: 5.56 / 3.18;
  // }

  // .work-item--long {
  //   min-height: unset;
  //   aspect-ratio: 5.56 / 4.38;
  // }

  .work-item--1 {
    min-height: 3.23rem;
    aspect-ratio: 5.68 / 3.23;
  }

  .work-item--2 {
    min-height: 2.71rem;
    aspect-ratio: 5.68 / 2.71;
  }

  .work-item--3 {
    min-height: 2.84rem;
    aspect-ratio: 5.68 / 2.84;
  }

  .work-item--4 {
    min-height: 3.36rem;
    aspect-ratio: 5.68 / 3.36;
  }

  .item-title {
    font-size: 0.18rem;
  }

  .item-description {
    font-size: 0.13rem;
  }
}
</style>
