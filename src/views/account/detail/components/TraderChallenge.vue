<template>
  <div class="trader-challenge" v-pseudo-class:before="'gradient-bg-header'">
    <div class="challenge-header">
      <h3 class="title">{{ account?.typeStr }} {{ account?.currentLogin }}</h3>
    </div>

    <div class="challenge-info">
      <div class="info-row" v-pseudo-class:before="'gradient-border-3'">
        <span class="label">{{ t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.CHALLENGE_TYPE') }}</span>
        <span class="value">{{ getChallengeTypeText }}</span>
      </div>

      <div class="info-row" v-pseudo-class:before="'gradient-border-3'">
        <span class="label">{{ t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.STATUS') }}</span>
        <span
          class="value"
          :class="{
            canceled: account?.status === t('ACCOUNT_DETAIL.TRADER_CHALLENGE.VALUES.CANCELED')
          }"
        >
          {{ account?.status }}
        </span>
      </div>

      <div class="info-row" v-pseudo-class:before="'gradient-border-3'">
        <span class="label">{{ t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.START') }}</span>
        <span class="value">{{ account?.start }}</span>
      </div>

      <div class="info-row" v-pseudo-class:before="'gradient-border-3'">
        <span class="label">{{ t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.ACCOUNT_SIZE') }}</span>
        <span class="value">${{ account?.accountSize }}</span>
      </div>

      <div class="info-row" v-pseudo-class:before="'gradient-border-3'">
        <span class="label">{{ t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.ACCOUNT_TYPE') }}</span>
        <span class="value">{{ account?.accountType }}</span>
      </div>

      <div class="info-row" v-pseudo-class:before="'gradient-border-3'">
        <span class="label">{{ t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.CURRENT_PHASE') }}</span>
        <span class="value">{{ account?.stepStr }}</span>
      </div>

      <div class="info-row" v-pseudo-class:before="'gradient-border-3'">
        <span class="label">{{ t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.PLATFORM') }}</span>
        <span class="value download-link" @click="handleDownload">
          <span class="download-text">{{
            t('ACCOUNT_DETAIL.TRADER_CHALLENGE.VALUES.DOWNLOAD')
          }}</span>
        </span>
      </div>

      <div class="info-row" v-pseudo-class:before="'gradient-border-3'">
        <span class="label">Terms Of Use</span>
        <span class="value download-link" @click="handleGoTerms">
          <span class="download-text">View</span>
        </span>
      </div>

      <div class="info-row" v-pseudo-class:before="'gradient-border-3'">
        <span class="label">{{ t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.LAST_UPDATED') }}</span>
        <span class="value">{{ account?.lastUpdateTime }}</span>
      </div>
    </div>
  </div>

  <!-- 登录凭证弹窗 -->
  <login-credentials-dialog
    v-model="showCredentialsDialog"
    :login="account?.currentLogin"
    :account="account"
  />
  <!-- pdf预览 -->
  <PdfPreviewDialog
    v-model:visible="showPdfDialog"
    :pdf-url="currentPdfUrl"
    :title="currentPdfTitle"
    :confirm-text="t('ADD_CHALLENGE.I_UNDERSTAND')"
    @close="showPdfDialog = false"
  />
</template>

<script setup>
import { ref, computed } from 'vue'
import { Toast } from 'vant'
import { useI18n } from 'vue-i18n'
import LoginCredentialsDialog from '@/components/common/LoginCredentialsDialog.vue'
import PdfPreviewDialog from '@/pc/components/common/PdfPreviewDialog.vue'

const { t } = useI18n()

const props = defineProps({
  account: {
    type: Object,
    default: () => ({})
  }
})

// 添加计算属性来获取挑战类型文本
const getChallengeTypeText = computed(() => {
  const mapper = new Map([
    [0, t('ADD_CHALLENGE.CHALLENGE_TYPE.TWO_PHASE')],
    [1, t('ADD_CHALLENGE.CHALLENGE_TYPE.ONE_PHASE')],
    [3, t('ADD_CHALLENGE.CHALLENGE_TYPE.INSTANT')],
    [4, t('HOME.ACCOUNTSIZE.CLIMBER')]
  ])
  return mapper.get(props.account?.challengeType)
})

const showCredentialsDialog = ref(false)

const handleDownload = () => {
  if (!props.account?.currentLogin) {
    Toast(t('ERRORS.ACCOUNT.FETCH_FAILED'))
    return
  }
  showCredentialsDialog.value = true
}

// 打开pdf
const showPdfDialog = ref(false)
const currentPdfUrl = ref('')
const currentPdfTitle = ref('')
const challengeTypePdfMap = {
  0: '/Vprop Trader 2-Step Account PTC (Updated 18082025).pdf',
  1: '/Vprop Trader 1-Step Account PTC (Updated 18082025).pdf',
  3: '/Vprop Trader Instant Account PTC (Updated 14082025).pdf',
  4: '/Vprop Trader Climber Account PTC (Updated 14082025).pdf'
}
const handleGoTerms = () => {
  const pdfFileName =
    challengeTypePdfMap[props.account?.challengeType] ||
    '/VProp Trader Terms and Conditions (Updated 21072025).pdf'
  currentPdfUrl.value = pdfFileName
  currentPdfTitle.value = t('HOME.TERMS.TERMS_OF_USE')
  showPdfDialog.value = true
}
</script>

<style lang="scss" scoped>
.trader-challenge {
  width: 335px;
  padding: 20px 10px;
  background: rgb(255 255 255 / 6%);
  border-radius: 12px;

  .challenge-header {
    margin: 0 0 20px 6px;

    .title {
      color: $text-white-0;
      font-family: $font-family-bold;
      font-size: $font-size-large;
    }
  }

  .challenge-info {
    display: flex;
    flex-direction: column;
    gap: 6px;

    .info-row {
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 40px;
      padding: 10px 14px;

      // background: linear-gradient(90deg, rgb(36 123 132 / 40%) 0%, rgb(3 36 42 / 0%) 100%);
      border-radius: 6px;

      // &::before {
      //   content: '';
      //   position: absolute;
      //   inset: 0;
      //   padding: 1px;
      //   background: linear-gradient(153deg, rgb(246 230 229 / 100%), rgb(241 91 68 / 100%));
      //   mask:
      //     linear-gradient(#fff 0 0) content-box,
      //     linear-gradient(#fff 0 0);
      //   mask-composite: xor;
      //   mask-composite: exclude;
      //   pointer-events: none;
      //   border-radius: 13px;
      // }

      .label {
        color: #fff;
        font-size: $font-size-small;
      }

      .value {
        color: $text-white-0;
        font-family: $font-family-semibold;
        font-size: $font-size-small;

        &.canceled {
          color: $error-color;
        }

        &.download-link {
          display: flex;
          align-items: center;
          gap: 4px;
          color: $text-white-0;
          cursor: pointer;

          .download-text {
            color: $primary-color;
            text-decoration: underline;
          }
        }
      }
    }
  }
}
</style>
