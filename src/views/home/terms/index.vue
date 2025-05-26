<template>
  <div class="terms-container">
    <sub-page-layout :title="t('HOME.TERMS.TERMS_OF_USE')">
      <div class="content">
        <div class="title">{{ t('HOME.TERMS.TITLE') }}</div>
        <div
          class="phase-selector"
          v-option-group="{
            value: selectedPhase,
            onChange: val => (selectedPhase = val)
          }"
        >
          <div
            class="phase-option"
            :class="{ active: selectedPhase === 'instant' }"
            data-option="instant"
          >
            {{ t('HOME.ACCOUNTSIZE.INSTANT') }}
          </div>
          <div
            class="phase-option"
            :class="{ active: selectedPhase === 'one-phase' }"
            data-option="one-phase"
          >
            <!-- <div class="popular-tag">
          <img src="@/assets/images/home/home-popular@2x.png" alt="popular" class="popular-icon" />
        </div> -->
            {{ t('HOME.ACCOUNTSIZE.ONE_STEP') }}
          </div>
          <div
            class="phase-option"
            :class="{ active: selectedPhase === 'two-phase' }"
            data-option="two-phase"
          >
            {{ t('HOME.ACCOUNTSIZE.TWO_STEP') }}
          </div>
        </div>
        <div class="info-directory">
          <div
            v-for="item in directoryList"
            :key="item"
            class="info-directory-item"
            :class="{ active: item === selectedDirectory }"
            @click="selectedDirectory = item"
          >
            {{ item }}
          </div>
        </div>
        <div class="info-title">{{ selectedDirectory }}</div>
        <div class="info-content" v-html="currentContent"></div>
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { ref } from 'vue'
import { watch } from 'vue'

const { t } = useI18n() // 添加i18n的t函数

const selectedPhase = ref('instant')
const selectedDirectory = ref(t('HOME.TERMS.instantMessageTitle1'))

const instantList = [
  t('HOME.TERMS.instantMessageTitle1'),
  t('HOME.TERMS.instantMessageTitle2'),
  t('HOME.TERMS.instantMessageTitle3'),
  t('HOME.TERMS.instantMessageTitle4'),
  t('HOME.TERMS.instantMessageTitle5'),
  t('HOME.TERMS.instantMessageTitle6')
]

const instantContentList = {
  [t('HOME.TERMS.instantMessageTitle1')]: t('HOME.TERMS.instantMessageContent1'),
  [t('HOME.TERMS.instantMessageTitle2')]: t('HOME.TERMS.instantMessageContent2'),
  [t('HOME.TERMS.instantMessageTitle3')]: t('HOME.TERMS.instantMessageContent3'),
  [t('HOME.TERMS.instantMessageTitle4')]: t('HOME.TERMS.instantMessageContent4'),
  [t('HOME.TERMS.instantMessageTitle5')]: t('HOME.TERMS.instantMessageContent5'),
  [t('HOME.TERMS.instantMessageTitle6')]: t('HOME.TERMS.instantMessageContent6')
}

const step1List = [
  t('HOME.TERMS.step1MessageTitle1'),
  t('HOME.TERMS.step1MessageTitle2'),
  t('HOME.TERMS.step1MessageTitle3'),
  t('HOME.TERMS.step1MessageTitle4'),
  t('HOME.TERMS.step1MessageTitle5'),
  t('HOME.TERMS.step1MessageTitle6')
]

const step1ContentList = {
  [t('HOME.TERMS.step1MessageTitle1')]: t('HOME.TERMS.step1MessageContent1'),
  [t('HOME.TERMS.step1MessageTitle2')]: t('HOME.TERMS.step1MessageContent2'),
  [t('HOME.TERMS.step1MessageTitle3')]: t('HOME.TERMS.step1MessageContent3'),
  [t('HOME.TERMS.step1MessageTitle4')]: t('HOME.TERMS.step1MessageContent4'),
  [t('HOME.TERMS.step1MessageTitle5')]: t('HOME.TERMS.step1MessageContent5'),
  [t('HOME.TERMS.step1MessageTitle6')]: t('HOME.TERMS.step1MessageContent6')
}

const step2List = [
  t('HOME.TERMS.step2MessageTitle1'),
  t('HOME.TERMS.step2MessageTitle2'),
  t('HOME.TERMS.step2MessageTitle3'),
  t('HOME.TERMS.step2MessageTitle4'),
  t('HOME.TERMS.step2MessageTitle5'),
  t('HOME.TERMS.step2MessageTitle6')
]

const step2ContentList = {
  [t('HOME.TERMS.step2MessageTitle1')]: t('HOME.TERMS.step2MessageContent1'),
  [t('HOME.TERMS.step2MessageTitle2')]: t('HOME.TERMS.step2MessageContent2'),
  [t('HOME.TERMS.step2MessageTitle3')]: t('HOME.TERMS.step2MessageContent3'),
  [t('HOME.TERMS.step2MessageTitle4')]: t('HOME.TERMS.step2MessageContent4'),
  [t('HOME.TERMS.step2MessageTitle5')]: t('HOME.TERMS.step2MessageContent5'),
  [t('HOME.TERMS.step2MessageTitle6')]: t('HOME.TERMS.step2MessageContent6')
}

const directoryList = computed(() => {
  return selectedPhase.value === 'two-phase'
    ? step2List
    : selectedPhase.value === 'one-phase'
      ? step1List
      : instantList
})

watch(selectedPhase, () => {
  selectedDirectory.value = directoryList.value[0]
})

const currentContent = computed(() => {
  const list =
    selectedPhase.value === 'two-phase'
      ? step2ContentList
      : selectedPhase.value === 'one-phase'
        ? step1ContentList
        : instantContentList
  return list[selectedDirectory.value]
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
      font-size: 18px;
      font-weight: bold;
      line-height: 24px;
      padding: 16px 0 32px;
      text-align: center;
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
          background: #e25728;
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
          background-color: #e25728;
          opacity: 1;
        }
      }
    }

    .info-title {
      padding: 16px;
      font-weight: bold;
      font-size: 24px;
    }
    .info-content {
      padding: 0 16px;
      line-height: 1.5;
    }
  }
}
</style>
