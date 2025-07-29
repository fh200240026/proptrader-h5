<template>
  <div class="terms-container">
    <TheHeader />
    <div class="scroll-wrapper" ref="keepScrollWrapper">
      <div class="scroll-content">
        <div class="content">
          <div class="layout-title">{{ t('HOME.TERMS.TERMS_OF_USE') }}</div>
          <div class="title">{{ t('HOME.FREE1K.FREE1K') }}</div>
          <div class="info-directory">
            <div
              v-for="item in directoryList"
              :key="item"
              class="info-directory-item"
              :class="{ active: item === selectedDirectory }"
              @click="selectedDirectory = item"
            >
              {{ t(`HOME.FREE1K.${item}`) }}
            </div>
          </div>
          <div class="info-title">{{ t(`HOME.FREE1K.${selectedDirectory}`) }}</div>
          <div class="info-content" v-html="currentContent"></div>
        </div>
        <TheFooter />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import { ref, computed } from 'vue'

const { t } = useI18n() // 添加i18n的t函数

const directoryList = [
  'free1kMessageTitle1',
  'free1kMessageTitle2',
  'free1kMessageTitle3',
  'free1kMessageTitle4',
  'free1kMessageTitle5',
  'free1kMessageTitle6'
]

const contentList = {
  free1kMessageTitle1: t('HOME.FREE1K.free1kMessageContent1'),
  free1kMessageTitle2: t('HOME.FREE1K.free1kMessageContent2'),
  free1kMessageTitle3: t('HOME.FREE1K.free1kMessageContent3'),
  free1kMessageTitle4: t('HOME.FREE1K.free1kMessageContent4'),
  free1kMessageTitle5: t('HOME.FREE1K.free1kMessageContent5'),
  free1kMessageTitle6: t('HOME.FREE1K.free1kMessageContent6')
}

const selectedDirectory = ref(directoryList[0])

const currentContent = computed(() => {
  return contentList[selectedDirectory.value]
})
</script>

<style lang="scss" scoped>
.terms-container {
  position: relative;
  width: 100%;
  height: 100%;
  margin-top: 0;
  background: #000;
  overflow: hidden;
  touch-action: none;
  overscroll-behavior: none;

  .content {
    width: 100%;
    margin: 1.4rem auto;
    padding: 0 0 0.64rem;
    color: #fff;
    max-width: 12rem;

    .layout-title {
      font-size: 0.48rem;
      line-height: 1.5;
      font-weight: bold;
      text-align: center;
    }

    .title {
      padding: 0.16rem 0 0.32rem;
      font-size: 0.18rem;
      font-weight: bold;
      text-align: center;
      line-height: 0.24rem;
    }

    // 阶段选择器
    .phase-selector {
      position: relative;
      display: flex;
      justify-content: center;
      width: 3rem;
      height: 0.44rem;
      margin: 0 auto 0.16rem;
      padding: 0.02rem;
      background: rgba(#fff, 10%);
      border-radius: 0.12rem;
      overflow: visible;
      margin-bottom: 0.32rem;

      .popular-tag {
        position: absolute;
        top: -0.1rem;
        left: -0.02rem;
        z-index: 1;

        .popular-icon {
          width: 0.55rem;
          height: 0.18rem;
          object-fit: contain;
        }
      }

      .phase-option {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;
        height: 0.4rem;
        font-family: $font-family-sf-ui-display;
        font-size: 0.15rem;
        font-weight: 500;
        border-radius: 0.12rem;

        &:active {
          opacity: 0.8;
        }

        &.active {
          background: $primary-color;
        }
      }
    }

    .info-directory {
      padding: 0 0.1rem;

      .info-directory-item {
        padding: 0.08rem 0.16rem;
        cursor: pointer;
        border-radius: 0.08rem;
        opacity: 0.8;

        &.active {
          background-color: $primary-color;
          opacity: 1;
        }
      }
    }

    .info-title {
      padding: 0.16rem;
      font-size: 0.24rem;
      font-weight: bold;
    }

    .info-content {
      padding: 0 0.16rem;
      line-height: 1.5;
    }
  }

  .scroll-wrapper {
    position: absolute;
    z-index: 1;
    inset: 0;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    scroll-behavior: auto;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .scroll-content {
    min-height: 100%;
    overscroll-behavior: none;
    position: relative;
    z-index: 1;
  }

  // 中等屏幕适配 (768px - 1200px)
  @media (width <= 1200px) {
    .content {
      max-width: 90%;
      margin: 1rem auto;
      padding: 0 0.2rem 0.5rem;

      .layout-title {
        font-size: 0.4rem;
      }

      .title {
        font-size: 0.16rem;
        line-height: 0.22rem;
      }

      .phase-selector {
        width: 2.8rem;
        height: 0.4rem;

        .phase-option {
          height: 0.36rem;
          font-size: 0.14rem;
        }
      }

      .info-title {
        font-size: 0.22rem;
      }
    }
  }

  // 移动端适配 (< 768px)
  @media (width <= 768px) {
    .content {
      max-width: 95%;
      margin: 0.8rem auto;
      padding: 0 0.15rem 0.4rem;

      .layout-title {
        font-size: 0.32rem;
        line-height: 1.3;
      }

      .title {
        padding: 0.12rem 0 0.24rem;
        font-size: 0.14rem;
        line-height: 0.2rem;
      }

      .phase-selector {
        width: 2.4rem;
        height: 0.36rem;
        margin-bottom: 0.24rem;

        .popular-tag {
          .popular-icon {
            width: 0.45rem;
            height: 0.15rem;
          }
        }

        .phase-option {
          height: 0.32rem;
          font-size: 0.12rem;
        }
      }

      .info-directory {
        padding: 0 0.08rem;

        .info-directory-item {
          padding: 0.06rem 0.12rem;
          margin-bottom: 0.04rem;
          font-size: 0.14rem;
        }
      }

      .info-title {
        padding: 0.12rem;
        font-size: 0.18rem;
      }

      .info-content {
        padding: 0 0.12rem;
        font-size: 0.14rem;
        line-height: 1.4;
      }
    }
  }

  // 小屏幕适配 (< 480px)
  @media (width <= 480px) {
    .content {
      margin: 0.6rem auto;
      padding: 0 0.1rem 0.3rem;

      .layout-title {
        font-size: 0.28rem;
      }

      .title {
        font-size: 0.12rem;
        line-height: 0.18rem;
      }

      .phase-selector {
        width: 2rem;
        height: 0.32rem;

        .phase-option {
          height: 0.28rem;
          font-size: 0.1rem;
        }
      }

      .info-directory {
        .info-directory-item {
          display: flex;
          align-items: center;
          padding: 0.05rem 0.1rem;
          font-size: 0.12rem;

          // 增强移动端触摸体验
          min-height: 0.3rem;

          &:active {
            transform: scale(0.98);
            transition: transform 0.1s ease;
          }
        }
      }

      .info-title {
        padding: 0.1rem;
        font-size: 0.16rem;
      }

      .info-content {
        padding: 0 0.1rem;
        font-size: 0.12rem;
      }
    }
  }

  // 超小屏幕适配 (< 360px)
  @media (width <= 360px) {
    .content {
      margin: 0.4rem auto;
      padding: 0 0.08rem 0.25rem;

      .layout-title {
        font-size: 0.24rem;
        line-height: 1.2;
      }

      .title {
        padding: 0.08rem 0 0.16rem;
        font-size: 0.1rem;
        line-height: 0.15rem;
      }

      .phase-selector {
        width: 1.8rem;
        height: 0.28rem;
        margin-bottom: 0.16rem;

        .popular-tag {
          .popular-icon {
            width: 0.35rem;
            height: 0.12rem;
          }
        }

        .phase-option {
          height: 0.24rem;
          font-size: 0.08rem;
        }
      }

      .info-directory {
        padding: 0 0.05rem;

        .info-directory-item {
          padding: 0.04rem 0.08rem;
          font-size: 0.1rem;
          min-height: 0.25rem;
        }
      }

      .info-title {
        padding: 0.08rem;
        font-size: 0.14rem;
      }

      .info-content {
        padding: 0 0.08rem;
        font-size: 0.1rem;
        line-height: 1.3;
      }
    }
  }

  // 横屏模式优化 (移动端横屏)
  @media (height <= 600px) and (orientation: landscape) and (width <= 1024px) {
    .content {
      margin: 0.5rem auto;

      .layout-title {
        font-size: 0.3rem;
      }

      .title {
        padding: 0.1rem 0 0.2rem;
      }

      .phase-selector {
        margin-bottom: 0.2rem;
      }

      .info-directory {
        display: flex;
        flex-wrap: wrap;
        gap: 0.05rem;
        padding: 0 0.1rem;

        .info-directory-item {
          flex: 0 0 auto;
          margin-bottom: 0;
        }
      }
    }
  }
}
</style>
