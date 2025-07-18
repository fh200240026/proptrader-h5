<template>
  <div class="about-us-page">
    <sub-page-layout :title="t('MENU.ABOUT_US')">
      <div class="about-us-content">
        <about-card
          :title="t('PC.ABOUT_US.STORY.TITLE')"
          :descriptions="[
            t('PC.ABOUT_US.STORY.DESCRIPTION_LINE1'),
            t('PC.ABOUT_US.STORY.DESCRIPTION_LINE2')
          ]"
        />
        <about-card
          :title="t('PC.ABOUT_US.MISSION.TITLE')"
          :descriptions="[
            t('PC.ABOUT_US.MISSION.DESCRIPTION_LINE1'),
            t('PC.ABOUT_US.MISSION.DESCRIPTION_LINE2')
          ]"
        />
        <about-card
          :title="t('PC.ABOUT_US.TEAM.TITLE')"
          :descriptions="[
            t('PC.ABOUT_US.TEAM.DESCRIPTION_LINE1'),
            t('PC.ABOUT_US.TEAM.DESCRIPTION_LINE2')
          ]"
        />
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import AboutCard from './components/AboutCard.vue'

const { t } = useI18n()

defineOptions({
  name: 'AboutUs'
})
</script>

<style lang="scss" scoped>
.about-us-page {
  height: 100%;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .sub-page-layout {
    // background: linear-gradient(180deg, #003640 37%, #074854 100%);
    background: $bg-dark-1;

    :deep(.van-nav-bar__content) {
      // background: #003640;
      background: $bg-dark-1;
    }
  }

  .about-us-content {
    padding: 20px;
    padding-bottom: calc(env(safe-area-inset-bottom) + 20px);
  }
}
</style>
