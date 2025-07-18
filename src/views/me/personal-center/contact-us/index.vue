<template>
  <div class="contact-us">
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>

    <sub-page-layout
      :title="t('ME.PERSONAL_CENTER.CONTACT')"
      v-if="$route.name === ROUTES.CONTACT_US"
    >
      <div class="contact-us-content-container">
        <!-- 描述文本 -->
        <div class="description-box">
          <p class="description">
            {{ t('ME.PERSONAL_CENTER.CONTACT_DESCRIPTION') }}
          </p>
        </div>

        <!-- 联系方式列表 -->
        <div
          class="contact-list"
          v-loading="loading"
          v-no-data="!loading && contactList.length === 0"
        >
          <!-- My Tickets -->
          <div class="contact-item" v-touch>
            <van-cell center @click="handleMyTickets">
              <template #icon>
                <div class="icon-box">
                  <img
                    src="@images/icon_My Tickets@2x.png"
                    alt="My Tickets"
                    class="cell-icon icon-my-tickets"
                  />
                </div>
              </template>
              <template #title>
                <span class="title">{{ t('ME.PERSONAL_CENTER.MY_TICKETS.TITLE') }}</span>
              </template>
              <template #right-icon>
                <img src="@images/icon_jiantoutiaozhuan@2x(1).png" alt="arrow" class="arrow-icon" />
              </template>
            </van-cell>
          </div>

          <!-- Email Support -->
          <div class="contact-item" v-touch>
            <van-cell center @click="handleEmailSupport">
              <template #icon>
                <div class="icon-box">
                  <img
                    src="@images/icon_support@2x.png"
                    alt="Support"
                    class="cell-icon icon-support"
                  />
                </div>
              </template>
              <template #title>
                <span class="title">{{ t('ME.PERSONAL_CENTER.SUPPORT_EMAIL') }}</span>
              </template>
              <template #right-icon>
                <img src="@images/icon_jiantoutiaozhuan@2x(1).png" alt="arrow" class="arrow-icon" />
              </template>
            </van-cell>
          </div>

          <!-- IB Program -->
          <!-- <div class="contact-item" v-touch>
            <van-cell center @click="handleIBProgram">
              <template #icon>
                <div class="icon-box">
                  <img
                    src="@images/icon_ib programe@2x.png"
                    alt="IB Programe"
                    class="cell-icon icon-programe"
                  />
                </div>
              </template>
              <template #title>
                <span class="title">{{ t('ME.PERSONAL_CENTER.IB_PROGRAM') }}</span>
              </template>
              <template #right-icon>
                <img src="@images/icon_jiantoutiaozhuan@2x(1).png" alt="arrow" class="arrow-icon" />
              </template>
            </van-cell>
          </div> -->
        </div>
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
import { asyncWindowOpen } from '@/utils/window-utils'

const router = useRouter()
const { t } = useI18n()
const loading = ref(false)
const contactList = ref([1, 2, 3]) // 添加默认数据，避免显示无数据状态

// 处理我的工单点击
const handleMyTickets = () => {
  router.push({ name: ROUTES.MY_TICKETS })
}

// 处理邮件支持点击
const handleEmailSupport = async () => {
  try {
    await asyncWindowOpen('mailto:support@vproptrader.com')
  } catch (error) {
    Toast('Failed to open email client')
  }
}

// 处理IB项目点击
const handleIBProgram = () => {
  router.push({ name: ROUTES.IB_PROGRAME })
}
</script>

<style lang="scss" scoped>
.contact-us {
  height: 100%;
  background: $bg-dark-1;

  .contact-us-content-container {
    .description-box {
      position: relative;
      width: 335px;
      margin: 20px auto;
      padding: 4px;
      border-radius: 12px;
      background: #fff;
      border: 2.5px solid #3b76ec;

      // &::after {
      //   position: absolute;
      //   z-index: 1;
      //   padding: 1px;
      //   background: $bg-white-0;
      //   content: '';
      //   inset: 4px;
      //   border-radius: 12px;
      // }

      .description {
        position: relative;
        z-index: 2;
        margin: 0;
        padding: 24px 16px;
        color: $text-black-1;
        font-size: 14px;
        line-height: 16px;
        text-align: center;
      }
    }

    .contact-list {
      .contact-item {
        margin-bottom: 12px;

        :deep(.van-cell) {
          position: relative;
          width: 335px;
          height: 44px;
          margin: 0 auto;
          padding: 10px 16px;

          // background: rgb(255 252 252 / 8%);
          background: $bg-dark-3;
          border-radius: 8px;
          border: 0.5px solid #3b76ec;

          .van-cell__value {
            display: flex;
            align-items: center;
            padding: 12px;
          }

          &::after {
            display: none;
          }

          .icon-box {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 32px;
            height: 32px;
            margin-right: 8px;

            .cell-icon {
              object-fit: contain;
            }

            .icon-my-tickets {
              width: 17px;
              height: 15px;
            }

            .icon-support {
              width: 17px;
              height: 14px;
            }

            .icon-programe {
              width: 20px;
              height: 20px;
            }
          }

          .title {
            color: $text-white-0;
            font-family: $font-family-bold;
            font-size: 13px;
            line-height: 15px;
          }

          .arrow-icon {
            width: 14px;
            height: 8px;
            object-fit: contain;
          }
        }
      }
    }
  }
}
</style>
