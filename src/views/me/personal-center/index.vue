<template>
  <div class="personal-center">
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>

    <sub-page-layout
      :title="t('ME.PERSONAL_CENTER.TITLE')"
      v-if="$route.name === ROUTES.PERSONAL_CENTER"
    >
      <div class="personal-center-content-container" v-pseudo-class:before="'gradient-bg-header'">
        <!-- 信息部分 -->
        <van-cell-group class="info-group">
          <van-cell
            center
            class="info-cell"
            :title="t('ME.PERSONAL_CENTER.INFORMATION')"
            is-link
            @click="handleInformation"
          >
            <template #right-icon>
              <van-button size="small" class="check-btn" :loading="informationLoading">
                {{ t('ME.BUTTONS.CHECK') }}
              </van-button>
            </template>
          </van-cell>
        </van-cell-group>

        <!-- 安全管理部分 -->
        <van-cell-group class="security-group">
          <van-cell
            center
            class="security-cell"
            :title="t('ME.PERSONAL_CENTER.SECURITY')"
            is-link
            @click="handleSecurity"
          >
            <template #right-icon>
              <van-button size="small" class="edit-btn">
                {{ t('ME.BUTTONS.EDIT') }}
              </van-button>
            </template>
          </van-cell>
        </van-cell-group>

        <!-- 银行部分 -->
        <van-cell-group class="bank-group">
          <van-cell
            center
            class="bank-cell"
            :title="t('ME.PERSONAL_CENTER.BANK')"
            is-link
            @click="handleBank"
          >
            <template #right-icon>
              <van-button size="small" class="check-btn" :loading="bankLoading">
                {{ t('ME.BUTTONS.CHECK') }}
              </van-button>
            </template>
          </van-cell>
        </van-cell-group>

        <!-- 联系我们部分 -->
        <van-cell-group class="contact-group">
          <van-cell
            center
            class="contact-cell"
            :title="t('ME.PERSONAL_CENTER.CONTACT')"
            is-link
            @click="handleContact"
          >
            <template #right-icon>
              <van-button size="small" class="check-btn" :loading="contactLoading">
                {{ t('ME.BUTTONS.CHECK') }}
              </van-button>
            </template>
          </van-cell>
        </van-cell-group>
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { ROUTES } from '@/constants/routes'

const router = useRouter()
const { t } = useI18n()
const informationLoading = ref(false)
const bankLoading = ref(false)
const contactLoading = ref(false)

// 处理信息按钮点击
const handleInformation = async () => {
  informationLoading.value = true
  try {
    router.push({ name: ROUTES.INFORMATION })
  } finally {
    informationLoading.value = false
  }
}

// 处理安全管理按钮点击
const handleSecurity = () => {
  router.push({ name: ROUTES.SECURITY_MANAGEMENT })
}

// 处理银行按钮点击
const handleBank = async () => {
  bankLoading.value = true
  try {
    router.push({ name: ROUTES.BANK })
  } finally {
    bankLoading.value = false
  }
}

// 处理联系我们按钮点击
const handleContact = async () => {
  contactLoading.value = true
  try {
    router.push({ name: ROUTES.CONTACT_US })
  } finally {
    contactLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.personal-center {
  height: 100%;
  background: $bg-dark-1;

  .sub-page-layout {
    display: flex;
    flex-direction: column;
    height: 100%;

    :deep(.personal-center-content-container) {
      height: calc(100% - 20px);
      margin: 0 20px 20px;
      padding: 20px 10px;
      border-radius: 12px;
      background: $bg-dark-4;

      // background: url('@images/pic_bg_personal-center.png') 100% no-repeat;
      // background-size: 100% 100%;

      .van-cell-group {
        display: flex;
        height: 40px;
        margin-bottom: 12px;
        background: rgb(255 255 255 / 10%);
        border-radius: 8px;
        overflow: hidden;

        .van-cell {
          align-items: center;
          padding: 8px 16px;
          background: transparent;
          color: $text-white-0;
          font-family: $font-family-bold;
          font-size: 14px;
          line-height: 19px;

          &::after {
            display: none;
          }

          .van-button {
            min-width: 56px;
            height: 24px;
            margin-left: 8px;
            padding: 0 17px;
            background: $text-white-0;
            color: $primary-color;
            font-size: 12px;
            line-height: 14px;
            border-radius: 8px;

            &.edit-btn {
              background: $bg-white-0;
            }

            &.check-btn,
            &.edit-btn {
              min-width: 70px;
            }
          }
        }
      }
    }
  }
}
</style>
