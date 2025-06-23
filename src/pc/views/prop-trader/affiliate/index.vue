<template>
  <div class="prop-trader-affiliate-page">
    <!-- 根据用户验证状态显示不同的组件 -->
    <div class="affiliate-content">
      <template v-if="isUserApplied">
        <prop-trader-affiliate-applied />
      </template>
      <template v-else>
        <prop-trader-affiliate-un-applied />
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import PropTraderAffiliateUnApplied from './components/PropTraderAffiliateUnApplied.vue'
import PropTraderAffiliateApplied from './components/PropTraderAffiliateApplied.vue'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'

const { t } = useI18n()
const userStore = useCurrentUserInfoStore()

// 计算用户是否已申请成为IB
const isUserApplied = computed(() => {
  return userStore.userInfo?.type === 1 || userStore.userInfo?.type === 3
})

defineOptions({
  name: 'PropTraderAffiliate'
})
</script>

<style lang="scss" scoped>
.prop-trader-affiliate-page {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background: #f9f9f9;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .affiliate-content {
    flex: 1;
    padding: 40px;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;

    // PC端滚动条样式
    scrollbar-width: thin;
    scrollbar-color: rgb(255 255 255 / 30%) transparent;

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background: rgb(255 255 255 / 30%);
      border-radius: 3px;
    }

    &::-webkit-scrollbar-thumb:hover {
      background: rgb(255 255 255 / 50%);
    }
  }
}

@media (width <= 1200px) {
  .prop-trader-affiliate-page {
    .affiliate-content {
      padding: 20px;
    }
  }
}
</style>
