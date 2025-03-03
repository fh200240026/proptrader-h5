<template>
  <div class="ib-programe">
    <sub-page-layout :title="t('ME.PERSONAL_CENTER.IB_PROGRAME.TITLE')">
      <!-- 标题卡片 -->
      <div class="title-card">
        <div class="text-group">
          <h2 class="title">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.COMMISSION_TITLE') }}</h2>
          <p class="subtitle">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.COMMISSION_SUBTITLE') }}</p>
          <p class="content">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.COMMISSION_CONTENT') }}</p>
        </div>
      </div>

      <div class="ib-programe-content-container">
        <!-- 加入联盟计划 -->
        <div class="join-section">
          <div class="text-group">
            <h3 class="title">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.JOIN_TITLE') }}</h3>
            <p class="subtitle">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.JOIN_SUBTITLE') }}</p>
          </div>
          <p class="description">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.JOIN_DESCRIPTION') }}</p>
        </div>

        <!-- 11月活动 -->
        <!-- <div class="november-section">
          <div class="text-group">
            <h3 class="title">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.NOVEMBER_TITLE') }}</h3>
            <p class="description">
              {{ t('ME.PERSONAL_CENTER.IB_PROGRAME.NOVEMBER_DESCRIPTION') }}
            </p>
          </div>
          <div class="commission-levels">
            <p
              v-for="(level, key) in t('ME.PERSONAL_CENTER.IB_PROGRAME.COMMISSION_LEVELS')"
              :key="key"
            >
              {{ level }}
            </p>
          </div>
        </div> -->

        <!-- 业绩竞赛 -->
        <div class="competition-section">
          <h3 class="title">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.COMPETITION_TITLE') }}</h3>
          <!-- <p class="subtitle">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.COMPETITION_SUBTITLE') }}</p>
          <div class="rewards">
            <div
              v-for="(reward, key) in t('ME.PERSONAL_CENTER.IB_PROGRAME.COMPETITION_REWARDS')"
              :key="key"
              class="reward-item"
            >
              <img :src="getRewardIcon(key)" :alt="key" class="reward-icon" />
              <span class="reward-text">{{ reward }}</span>
            </div>
          </div> -->

          <!-- 佣金卡片列表 -->
          <div class="commission-cards">
            <div
              v-for="(card, level) in tm('ME.PERSONAL_CENTER.IB_PROGRAME.COMMISSION_CARDS')"
              :key="level"
              class="card"
              :class="level.toLowerCase()"
            >
              <div class="card-header">
                <img :src="getLevelIcon(level)" :alt="level" class="level-icon" />
                <h4 class="card-title" :class="level.toLowerCase()">{{ card.TITLE }}</h4>
              </div>
              <p class="commission-label">
                {{ t('ME.PERSONAL_CENTER.IB_PROGRAME.COMMISSIONS_LABEL') }}
              </p>
              <div class="commission">{{ card.COMMISSION }}</div>
              <div class="monthly">
                {{ card.MONTHLY }}
                <span class="amount">{{ card.AMOUNT }}</span>
              </div>
              <!-- <div class="challenge" :data-value="card.CHALLENGE_VALUE">
                {{ card.CHALLENGE }}
              </div> -->
            </div>
          </div>
        </div>

        <!-- 推荐奖励 -->
        <div class="reward-section">
          <h3 class="title">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.REWARD_TITLE') }}</h3>
          <p class="description">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.REWARD_DESCRIPTION') }}</p>
        </div>

        <!-- 合作等级 -->
        <div class="levels-section">
          <h3 class="title">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.LEVELS_TITLE') }}</h3>
          <p class="description">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.LEVELS_DESCRIPTION') }}</p>
        </div>

        <!-- 开始注册 -->
        <div class="get-started-section">
          <h3 class="title">{{ t('ME.PERSONAL_CENTER.IB_PROGRAME.GET_STARTED_TITLE') }}</h3>
          <p class="description">
            {{ t('ME.PERSONAL_CENTER.IB_PROGRAME.GET_STARTED_DESCRIPTION') }}
          </p>
        </div>

        <van-button type="primary" class="register-btn" @click="handleRegister">
          {{ t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_BUTTON') }}
        </van-button>
      </div>
    </sub-page-layout>

    <!-- 注册弹窗 -->
    <info-dialog
      v-model="showRegisterDialog"
      :title="t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_DIALOG.TITLE')"
      type="short"
      :height="280"
      :show-actions="true"
      :confirm-text="t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_DIALOG.BUTTONS.CONFIRM')"
      :cancel-text="t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_DIALOG.BUTTONS.CANCEL')"
      @confirm="handleConfirmRegister"
      @cancel="handleCancelRegister"
    >
      <template #default>
        <div class="register-form">
          <div class="form-item">
            <div class="input-container">
              <div class="label-group">
                <span class="required">*</span>
                <label>{{
                  t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_DIALOG.FIRST_NAME.LABEL')
                }}</label>
              </div>
              <input
                type="text"
                v-model="formData.firstName"
                :placeholder="
                  t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_DIALOG.FIRST_NAME.PLACEHOLDER')
                "
              />
            </div>
          </div>
          <div class="form-item">
            <div class="input-container">
              <div class="label-group">
                <span class="required">*</span>
                <label>{{
                  t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_DIALOG.LAST_NAME.LABEL')
                }}</label>
              </div>
              <input
                type="text"
                v-model="formData.lastName"
                :placeholder="
                  t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_DIALOG.LAST_NAME.PLACEHOLDER')
                "
              />
            </div>
          </div>
        </div>
      </template>
    </info-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import InfoDialog from '@/components/common/InfoDialog.vue'
import { IB_PROGRAME_COMMISSION_CARD_TYPE } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import { applyIbApi } from '@/server/api/apply-ib'
import { getAllIbProgrameCommissionCards } from '@/constants/enums'

const router = useRouter()
const { t, tm } = useI18n()
const showRegisterDialog = ref(false)
const formData = ref({
  firstName: '',
  lastName: ''
})

const handleRegister = () => {
  showRegisterDialog.value = true
}

const handleConfirmRegister = async () => {
  try {
    // 表单验证
    if (!formData.value.firstName || !formData.value.lastName) {
      showToast(t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_DIALOG.MESSAGES.REQUIRED_FIELDS'))
      return
    }

    // 调用 API
    await applyIbApi({
      firstName: formData.value.firstName,
      lastName: formData.value.lastName
    })

    showToast(t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_DIALOG.MESSAGES.SUBMIT_SUCCESS'))
    showRegisterDialog.value = false
  } catch (error) {
    showToast(
      error.message || t('ME.PERSONAL_CENTER.IB_PROGRAME.REGISTER_DIALOG.MESSAGES.SUBMIT_FAILED')
    )
  }
}

const handleCancelRegister = () => {
  showRegisterDialog.value = false
}

const getRewardIcon = key => {
  const icons = {
    FIRST: new URL('@images/icon_1@2x.png', import.meta.url).href,
    SECOND: new URL('@images/icon_2@2x.png', import.meta.url).href,
    THIRD: new URL('@images/icon_3@2x.png', import.meta.url).href
  }
  return icons[key]
}

const getLevelIcon = level => {
  const icons = {
    [IB_PROGRAME_COMMISSION_CARD_TYPE.BRONZE]: new URL(
      '@images/icon_bronze@2x.png',
      import.meta.url
    ).href,
    [IB_PROGRAME_COMMISSION_CARD_TYPE.SILVER]: new URL(
      '@images/icon_silver@2x.png',
      import.meta.url
    ).href,
    [IB_PROGRAME_COMMISSION_CARD_TYPE.GOLD]: new URL('@images/icon_gold@2x.png', import.meta.url)
      .href,
    [IB_PROGRAME_COMMISSION_CARD_TYPE.PLATINUM]: new URL(
      '@images/icon_platnum@2x.png',
      import.meta.url
    ).href
  }
  return icons[level] || ''
}
</script>

<style lang="scss" scoped>
.ib-programe {
  height: 100%;
  background: $bg-dark-1;

  .title-card {
    position: relative;
    width: 335px;
    height: 143px;
    margin: 10px auto 20px;
    padding: 25px 15px;
    border-radius: 30px;

    &::before {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
      width: 100%;
      height: 100%;
      background-image: url('@/assets/images/bg_banner_IB_programe@2x.png');
      background-position: center;
      background-repeat: no-repeat;
      background-size: 100% 100%;
      content: '';
      border-radius: 30px;
    }

    .text-group {
      position: relative;
      z-index: 2;
      text-align: center;

      .title {
        margin: 0;
        color: $text-white-0;
        font-family: $font-family-bold;
        font-size: 20px;
        line-height: 23px;
      }

      .subtitle {
        margin: 8px 0 0;
        color: #5e2b12;
        font-family: $font-family-bold;
        font-size: 20px;
        line-height: 23px;
      }

      .content {
        margin: 8px 0 0;
        color: #ffead2;
        font-size: 16px;
        line-height: 18px;
      }
    }
  }

  .ib-programe-content-container {
    padding: 25px 20px;
    background: $bg-white-0;
    border-radius: 30px 30px 0 0;

    .join-section {
      position: relative;
      background: $bg-white-0;

      .text-group {
        .title {
          margin: 0;
          color: $text-black-3;
          font-family: $font-family-bold;
          font-size: 16px;
          line-height: 18px;
        }

        .subtitle {
          margin: 8px 0 0;
          color: $primary-color;
          font-size: 12px;
          line-height: 14px;
        }
      }

      .description {
        margin: 10px 0 0;
        color: $text-black-3;
        font-size: 14px;
        line-height: 20px;
        word-break: break-word;
      }
    }

    .november-section {
      margin-top: 20px;
      padding: 20px 10px;
      background: #dff7fa;
      border-radius: 30px;
      text-align: center;

      .text-group {
        .title {
          width: 315px;
          height: 44px;
          margin: 0;
          color: $text-black-3;
          font-family: $font-family-bold;
          font-size: 16px;
          line-height: 22px;
          text-align: center;
        }

        .description {
          width: 303px;
          height: auto;
          margin: 8px auto;
          color: $text-black-3;
          font-size: 14px;
          line-height: 20px;
          text-align: center;
          white-space: pre-line;
        }
      }

      .commission-levels {
        margin: 8px 10px;
        padding: 16px 10px;
        background: #177f88;
        border-radius: 30px;

        p {
          width: 100%;
          margin: 0 0 8px;
          padding: 0 10px;
          color: $text-white-0;
          font-size: 14px;
          line-height: 20px;
          text-align: center;

          &:last-child {
            margin-bottom: 0;
          }
        }
      }
    }

    .competition-section {
      margin-top: 25px;
      padding: 20px 10px;
      background: #fff3e9;
      border-radius: 30px;
      text-align: center;

      .title {
        margin: 0;
        color: $text-black-3;
        font-family: $font-family-bold;
        font-size: 16px;
        line-height: 22px;
        text-align: center;
      }

      .subtitle {
        margin: 8px 0 0;
        color: $text-black-3;
        font-size: 14px;
        line-height: 18px;
        text-align: center;
      }

      .rewards {
        width: 315px;
        margin: 10px auto;

        .reward-item {
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 10px;

          &:last-child {
            margin-bottom: 0;
          }

          .reward-icon {
            width: 21px;
            height: 14px;
            margin-right: 8px;
          }

          .reward-text {
            color: #7a1111;
            font-size: 14px;
            line-height: 18px;
          }
        }
      }
    }

    .commission-cards {
      display: grid;
      width: 315px;
      margin: 10px auto;
      grid-template-columns: repeat(2, 152px);
      gap: 11px 8px;

      .card {
        position: relative;
        padding: 15px;
        background: rgb(255 252 252 / 8%);
        text-align: center;
        border-radius: 13px;
        border: 1px solid #f5ffda;

        &.bronze {
          border-color: #ff9d75;
        }

        &.silver {
          border-color: #6ba6ff;
        }

        &.gold {
          border-color: #f0b900;
        }

        &.platinum {
          border-color: #5f2cef;
        }

        .card-header {
          margin-bottom: 12px;
          text-align: center;

          .level-icon {
            width: 48px;
            height: 48px;
            margin-bottom: 8px;
            object-fit: contain;
          }

          .card-title {
            margin: 0;
            font-family: $font-family-bold;
            font-size: 15px;
            line-height: 18px;
            text-align: center;

            &.bronze {
              color: #7f2c0a;
            }

            &.silver {
              color: #062b45;
            }

            &.gold {
              color: #a95e00;
            }

            &.platinum {
              color: #430a7f;
            }
          }
        }

        .commission-label {
          margin: 0;
          color: $text-black-2;
          font-size: 12px;
          line-height: 14px;
        }

        .commission {
          margin: 4px 0 0;
          color: $text-black-2;
          font-family: $font-family-bold;
          font-size: 14px;
          line-height: 14px;
          text-align: center;
        }

        .monthly {
          margin: 12px 0 0;
          color: $text-black-3;
          font-size: 12px;
          line-height: 14px;
          text-align: center;

          .amount {
            display: block;
            margin: 4px 0 0;
            color: $text-black-3;
            font-family: $font-family-bold;
            font-size: 14px;
            line-height: 17px;
          }
        }

        .challenge {
          margin: 12px 0 0;
          color: $text-black-3;
          font-size: 12px;
          line-height: 14px;
          text-align: center;

          &::after {
            content: attr(data-value);
            display: block;
            margin-top: 4px;
            color: $text-black-3;
            font-family: $font-family-bold;
            font-size: 14px;
            line-height: 17px;
          }
        }
      }
    }

    .reward-section,
    .levels-section,
    .get-started-section {
      padding: 25px 0 0;

      .title {
        margin: 0;
        color: $text-black-3;
        font-family: $font-family-bold;
        font-size: 16px;
        line-height: 18px;
      }

      .description {
        width: 335px;
        margin: 8px 0 0;
        color: $text-black-3;
        font-size: 14px;
        line-height: 20px;
        white-space: pre-line;
      }
    }

    .register-btn {
      width: 335px;
      height: 44px;
      margin: 25px 0 0;
      background: $primary-color;
      border-radius: 22px;
      color: $text-white-0;
      font-family: $font-family-semibold;
      font-size: 18px;
      line-height: 21px;
    }
  }
}

.register-form {
  padding: 20px 0 0;

  .form-item {
    position: relative;
    margin-bottom: 8px;

    &:last-child {
      margin-bottom: 0;
    }

    .input-container {
      position: relative;
      display: flex;
      align-items: center;
      height: 46px;
      padding: 0 15px;
      background: $bg-white-0;
      border: 1px solid rgb(255 181 138 / 50%);
      border-radius: 15px;

      .label-group {
        position: absolute;
        top: 50%;
        left: 15px;
        display: flex;
        align-items: center;
        transform: translateY(-50%);

        .required {
          color: $error-color;
          font-size: 16px;
          margin-right: 4px;
          line-height: 1;
        }

        label {
          color: $text-black-2;
          font-size: 16px;
          line-height: 1;
        }
      }

      input {
        width: 100%;
        height: 100%;
        padding-left: 120px; // 为左侧的 label 预留空间
        border: none;
        background: transparent;
        color: $text-black-2;
        font-size: 14px;
        line-height: 35px;
        text-align: right;

        &::placeholder {
          color: $text-gray-1;
          text-align: right;
        }

        &:focus {
          outline: none;
        }
      }
    }
  }
}

:deep(.info-dialog-content) {
  padding: 25px 15px;
  background: #fff4f0;

  .title {
    color: $text-black-2;
    font-size: 20px;
    margin-bottom: 35px;
  }

  .message {
    padding: 0 5px;
  }

  .action-buttons {
    margin-top: 30px;
    padding: 0 15px;

    .cancel-btn {
      border: none;
      background: transparent;
      box-shadow: none;
      color: $text-black-2;
    }

    .confirm-btn {
      background: $primary-color;
      border-radius: 35px;
    }
  }
}
</style>
