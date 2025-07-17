<template>
  <motion.div class="faq-card" :initial="props.motionInitial" :in-view="props.motionInView">
    <motion.div
      class="header"
      :initial="{ opacity: 0, y: 20 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.1 } }"
    >
      {{ data.faqType }}
    </motion.div>
    <motion.div
      :class="['content', { 'overflow-auto': props.isOverflow }]"
      :initial="{ opacity: 0, y: 30 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
    >
      <!-- 移动端布局 -->
      <template v-if="props.isMobile">
        <motion.div
          v-for="(item, index) in data.list"
          :key="item.id"
          class="mobile-question-wrapper"
          :initial="{ opacity: 0, x: -30 }"
          :in-view="{
            opacity: 1,
            x: 0,
            transition: {
              duration: 0.4,
              delay: index * 0.05,
              ease: 'easeOut'
            }
          }"
        >
          <div
            :class="{ active: item.question === props.activeQuestion }"
            class="faq-item"
            @click="handleItemClick(item)"
          >
            <div class="question-text">{{ item.question }}</div>
          </div>
          <!-- 移动端展开详情 -->
          <div v-if="item.question === props.activeQuestion" class="mobile-detail">
            <div class="detail-content" v-html="item.content"></div>
          </div>
        </motion.div>
      </template>
      <!-- 桌面端布局 -->
      <template v-else>
        <motion.div
          v-for="(item, index) in data.list"
          :key="item.id"
          :class="{ active: item.question === props.active }"
          class="faq-item"
          :initial="{ opacity: 0, x: 0 }"
          :in-view="{
            opacity: 1,
            x: 0,
            transition: {
              duration: 0.4,
              delay: index * 0.05,
              ease: 'easeOut'
            }
          }"
          @click="handleItemClick(item)"
        >
          <div class="question-text">{{ item.question }}</div>
        </motion.div>
      </template>
    </motion.div>
  </motion.div>
</template>

<script setup>
import { motion } from 'motion-v'

const props = defineProps({
  data: {
    type: Object,
    default: () => {}
  },
  active: {
    type: String,
    default: ''
  },
  isOverflow: {
    type: Boolean,
    default: false
  },
  isMobile: {
    type: Boolean,
    default: false
  },
  activeQuestion: {
    type: String,
    default: ''
  },
  motionInitial: {
    type: Object,
    default: () => ({})
  },
  motionInView: {
    type: Object,
    default: () => ({})
  }
})

const emits = defineEmits(['change'])

const handleItemClick = item => {
  emits('change', {
    faqType: props.data.faqType,
    ...item
  })

  // 在移动端，展开后滚动到合适位置
  if (props.isMobile && item.question !== props.activeQuestion) {
    setTimeout(() => {
      // 找到当前展开的详情内容
      const activeWrapper = document
        .querySelector('.mobile-question-wrapper .faq-item.active')
        ?.closest('.mobile-question-wrapper')
      if (activeWrapper) {
        const detailElement = activeWrapper.querySelector('.mobile-detail')
        if (detailElement) {
          detailElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'nearest'
          })
        }
      }
    }, 450)
  }
}
</script>

<style lang="scss" scoped>
.faq-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 4.5rem;
  box-sizing: border-box;

  // border-radius: 0.16rem;
  overflow: hidden;

  .header {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 0.6rem;
    background: rgb(255 255 255 / 11%);
    color: #fff;
    font-size: 0.2rem;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    box-sizing: border-box;
    word-wrap: break-word;
    overflow-wrap: break-word;
  }

  .content {
    flex: 1;
    padding: 0.2rem 0;
    background: rgb(255 255 255 / 8%);
    box-sizing: border-box;

    &.overflow-auto {
      max-height: 4.4rem;
      overflow-y: auto;
    }

    .faq-item {
      position: relative;
      display: flex;
      align-items: center;
      min-height: 0.8rem;
      padding: 0 0.32rem 0 0.6rem;
      color: #fff;
      font-size: 0.16rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      box-sizing: border-box;

      &::before {
        position: absolute;
        top: 50%;
        left: 0.32rem;
        width: 0.08rem;
        height: 0.08rem;
        content: '';
        transform: translateY(-50%);
        border-radius: 50%;
        background-color: #3b76ec;
      }

      &::after {
        position: absolute;
        bottom: 0;
        left: 0.32rem;
        width: calc(100% - 0.64rem);
        height: 0;
        content: '';
        border-bottom: 1px solid rgb(160 191 255 / 20%);
      }

      &:hover {
        color: #a0bfff;
      }

      &.active {
        background: rgb(160 191 255 / 20%);
        color: #a0bfff;
        transition: all 0.3s ease;

        &::after {
          display: none;
        }
      }

      .question-text {
        flex: 1;
        word-wrap: break-word;
        overflow-wrap: break-word;
        hyphens: auto;
      }

      .mobile-question-wrapper {
        width: 100%;

        .mobile-detail {
          margin-top: 0.12rem;
          padding: 0.15rem 0.12rem;
          background: rgb(255 255 255 / 5%);
          border-left: 0.03rem solid #a0bfff;
          border-radius: 0.04rem;
          animation: slideDown 0.4s ease-out;

          .detail-content {
            color: #fff;
            font-size: 0.12rem;
            line-height: 1.5;
            white-space: pre-wrap;

            :deep(br) {
              display: block;
              margin: 0.05rem 0;
            }
          }
        }
      }

      // 移动端特殊样式
      @media (width <= 768px) {
        display: flex;
        align-items: center;
        height: auto;
        min-height: 0.6rem;
        padding: 0.15rem 0.2rem 0.15rem 0.4rem;

        &::before {
          top: 50%;
          transform: translateY(-50%);
        }

        .question-text {
          flex: 1;
        }
      }
    }
  }

  // 平板响应式
  @media (width <= 1200px) {
    width: 100%;
    max-width: 4rem;

    .header {
      height: 0.5rem;
      font-size: 0.18rem;
    }

    .content {
      padding: 0.15rem 0;

      &.overflow-auto {
        max-height: 3.8rem;
      }

      .faq-item {
        height: 0.7rem;
        padding: 0 0.25rem 0 0.5rem;
        font-size: 0.14rem;

        &::before {
          left: 0.25rem;
          width: 0.06rem;
          height: 0.06rem;
        }

        &::after {
          left: 0.25rem;
          width: calc(100% - 0.5rem);
        }
      }
    }
  }

  // 手机响应式
  @media (width <= 768px) {
    width: 100%;
    max-width: 6rem;

    .header {
      height: 0.45rem;
      font-size: 0.16rem;
    }

    .content {
      padding: 0.12rem 0;

      &.overflow-auto {
        max-height: none; // 移动端不限制高度，允许展开
      }

      .mobile-question-wrapper {
        margin-bottom: 0.1rem;

        &:last-child {
          margin-bottom: 0;
        }

        .faq-item {
          display: flex;
          align-items: center;
          padding: 0 0.2rem 0 0.4rem;
          font-size: 0.13rem;
          min-height: 0.6rem;
          transition: all 0.3s ease;

          &::before {
            left: 0.2rem;
            width: 0.05rem;
            height: 0.05rem;
          }

          &::after {
            left: 0.2rem;
            width: calc(100% - 0.4rem);
          }

          &:hover {
            color: #a0bfff;
          }

          &.active {
            background: rgb(160 191 255 / 20%);
            color: #a0bfff;

            &::after {
              display: none;
            }
          }
        }

        .mobile-detail {
          margin-top: 0.08rem;
          padding: 0.12rem 0.15rem;
          background: linear-gradient(
            135deg,
            rgb(255 255 255 / 10%) 0%,
            rgb(255 255 255 / 6%) 100%
          );
          border-left: 0.03rem solid #a0bfff;
          border-radius: 0.04rem;
          animation: slideDown 0.4s ease-out;
          margin-left: 0.4rem;
          margin-right: 0.2rem;
          box-shadow: 0 0.02rem 0.04rem rgb(0 0 0 / 10%);

          .detail-content {
            color: #fff;
            font-size: 0.12rem;
            line-height: 1.6;

            :deep(br) {
              display: block;
              margin: 0.05rem 0;
            }
          }
        }
      }

      .faq-item {
        display: flex;
        align-items: center;
        padding: 0 0.2rem 0 0.4rem;
        font-size: 0.13rem;
        min-height: 0.6rem;
        transition: all 0.3s ease;

        &::before {
          left: 0.2rem;
          width: 0.05rem;
          height: 0.05rem;
        }

        &::after {
          left: 0.2rem;
          width: calc(100% - 0.4rem);
        }
      }
    }
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-0.05rem);
    max-height: 0;
    padding-top: 0;
    padding-bottom: 0;
  }

  to {
    opacity: 1;
    transform: translateY(0);
    max-height: 10rem;
    padding-top: 0.12rem;
    padding-bottom: 0.12rem;
  }
}
</style>
