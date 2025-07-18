<template>
  <div class="terms-container">
    <sub-page-layout :title="t('HOME.TERMS.TERMS_OF_USE')" :showBack="false">
      <div class="content">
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
    </sub-page-layout>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { ref } from 'vue'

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
  width: 100vw;
  height: 100%;
  background-color: $bg-dark-1;
  color: $text-white-0;

  // padding-bottom: calc(env(safe-area-inset-bottom) + 55px);
  padding-bottom: calc(env(safe-area-inset-bottom) + 10px);

  .content {
    height: 100%;
    overflow-y: auto;

    .title {
      padding: 16px 0 32px;
      font-size: 18px;
      font-weight: bold;
      text-align: center;
      line-height: 24px;
    }

    // 阶段选择器
    .phase-selector {
      position: relative;
      display: flex;
      justify-content: center;
      width: 300px;
      height: 44px;
      margin: 0 auto 16px;
      padding: 2px;
      background: rgba(#fff, 10%);
      border-radius: 12px;
      overflow: visible;
      margin-bottom: 32px;

      .popular-tag {
        position: absolute;
        top: -10px;
        left: -2px;
        z-index: 1;

        .popular-icon {
          width: 55px;
          height: 18px;
          object-fit: contain;
        }
      }

      .phase-option {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;
        height: 40px;
        font-family: $font-family-sf-ui-display;
        font-size: 15px;
        font-weight: 500;
        border-radius: 12px;

        &:active {
          opacity: 0.8;
        }

        &.active {
          background: $primary-color;
        }
      }
    }

    .info-directory {
      padding: 0 10px;

      .info-directory-item {
        padding: 8px 16px;
        cursor: pointer;
        border-radius: 8px;
        opacity: 0.8;

        &.active {
          background-color: $primary-color;
          opacity: 1;
        }
      }
    }

    .info-title {
      padding: 16px;
      font-size: 24px;
      font-weight: bold;
    }

    .info-content {
      padding: 0 16px;
      line-height: 1.5;
    }
  }
}
</style>
