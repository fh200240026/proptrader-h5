<template>
  <teleport to="body">
    <van-dialog v-model:show="open" class-name="detail-modal" :close-on-click-overlay="true">
      <div class="header">
        <img class="img" src="/logo_white_height_auto.png" alt="" />
        <div class="reward">{{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.REWARD') }}</div>
      </div>
      <div class="line-con">
        <img class="line-img" src="@/assets/images/certificate_line.png" alt="" />
        <img class="card-img" src="@/assets/images/certificate_card.png" alt="" />
      </div>
      <div class="info-con">
        <div class="info-text">
          <div class="title">{{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.PRESENTED_TO') }}:</div>
          <div class="name">{{ data.userName }}</div>
          <div class="title">{{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.YOUR_REWARD') }}</div>
          <div class="price">${{ data.amount }}</div>
        </div>
        <div class="info-erwei">
          <img class="erwei-img" src="@/assets/images/certificate_erwei.png" alt="" />
        </div>
      </div>
      <div class="info-footer">
        <div class="footer-item">
          <div class="footer-text">{{ data.payoutDate }}</div>
          <div class="footer-title">{{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.DATE') }}</div>
        </div>
        <div class="footer-item">
          <div class="footer-text">{{ data.ceoName }}</div>
          <div class="footer-title">CEO</div>
        </div>
      </div>
    </van-dialog>
  </teleport>
</template>

<script setup>
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { getPayoutCertificate } from '@/server/api/withdraw-log'

const props = defineProps({
  open: {
    type: Boolean,
    required: true
  },
  data: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:open'])

const open = computed({
  get: () => props.open,
  set: val => emit('update:open', val)
})

const { t } = useI18n()

const data = ref({})

const init = async () => {
  try {
    const { data: r } = await getPayoutCertificate({
      id: props.data.id
    })
    if (r.code !== '0000') return
    data.value = r.data
  } catch (error) {
    console.log(error)
  }
}

watch(
  () => props.open,
  val => {
    if (val) {
      init()
    }
  }
)
</script>

<style lang="scss">
.detail-modal {
  border-radius: 0 !important;
  background: linear-gradient(135deg, #1d1d1d 0%, #064854 100%) !important;
  color: #fff !important;

  .header {
    padding: 28px 36px 24px;
    .img {
      height: 32px;
    }
    .reward {
      font-size: 28px;
      line-height: 28px;
      font-weight: bold;
    }
  }
  .line-con {
    position: relative;
    height: 20px;
    .line-img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }
    .card-img {
      position: absolute;
      right: 0;
      top: 0;
      width: 35.56%;
      height: 100%;
    }
  }
  .info-con {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    padding: 0 25px 14px 36px;
    .info-text {
      .title {
        font-size: 12px;
        line-height: 1.2;
        margin-bottom: 5px;
      }
      .name {
        color: #e25728;
        font-size: 14px;
        line-height: 1.2;
        font-weight: bold;
        margin-bottom: 10px;
      }
      .price {
        color: #e25728;
        font-size: 26px;
        line-height: 1.2;
        font-weight: bold;
      }
    }
    .info-erwei {
      width: 70px;
      height: 70px;
      background-color: #fff;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      .erwei-img {
        width: 65px;
        height: 65px;
      }
    }
  }
  .info-footer {
    display: flex;
    padding: 0 20px 40px;
    justify-content: space-around;
    .footer-item {
      text-align: center;
      width: 30%;
      .footer-text {
        font-size: 12px;
        line-height: 1.2;
        padding-bottom: 8px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.5);
      }
      .footer-title {
        font-size: 12px;
        line-height: 1.2;
        margin-top: 8px;
      }
    }
  }
  .van-dialog__footer {
    display: none;
  }
}
</style>
