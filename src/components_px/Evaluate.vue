<template>
  <el-dialog
    v-model="show"
    width="520px"
    :before-close="handleClose"
    append-to-body
    modal-class="default-modal evaluate-dialog"
  >
    <div v-if="!rate && rate !== 0" class="rate-tip">
      {{ $t('PC.PROP_TRADER.EVALUATION.RATE_TIP') }}
    </div>
    <div class="rate-con">
      <div
        v-for="(_i, i) in 5"
        :key="`rate-${i}`"
        :class="['rate-item', (hoverRate ?? rate) && i <= (hoverRate ?? rate) ? 'actived' : '']"
        :style="{
          backgroundColor: i <= (hoverRate ?? rate) ? activedColor[hoverRate ?? rate] : null
        }"
        @mouseover="hoverRate = i"
        @mouseout="hoverRate = null"
        @click="handleRate(i)"
      >
        <img class="icon-img" src="@/assets/images/trustpilot.png" alt="" />
      </div>
    </div>
    <div v-if="rate || rate === 0" class="form-con">
      <div class="form-title">{{ $t('PC.PROP_TRADER.EVALUATION.TELL_MORE') }}</div>
      <div class="form-link-con">
        <a
          class="form-link"
          @click="
            handleOpenLink(
              'https://legal.trustpilot.com/for-reviewers/guidelines-for-reviewers?_gl=1*17buzpj*_gcl_au*NTIxMjc2NTExLjE3NTI1NDM5MDA.*_ga*MTEzODYyMjg3MS4xNzUyNTQzOTAw*_ga_11HBWMC274*czE3NTI1NDM5MDAkbzEkZzEkdDE3NTI1NDYwNzkkajYwJGwwJGgw'
            )
          "
          >{{ $t('PC.PROP_TRADER.EVALUATION.TELL_MORE_LINK') }}</a
        >
      </div>
      <el-input
        v-model="formData.remark"
        :rows="6"
        type="textarea"
        :placeholder="remarkTip[rate]"
        class="input-con default-form-item"
      />
      <div v-if="remarkLenTip" class="limit-tip">
        <el-icon class="limit-icon"><Warning /></el-icon>{{ remarkLenTip }}
      </div>
      <div v-if="remarkError" class="error-tip">{{ remarkError }}</div>
      <div class="form-link-con mt-16">
        <a
          class="form-link"
          @click="
            handleOpenLink(
              'https://help.trustpilot.com/s/article/8-tips-for-writing-great-customer-reviews?language=en_US&_gl=1*x7jmkm*_gcl_au*NTIxMjc2NTExLjE3NTI1NDM5MDA.*_ga*MTEzODYyMjg3MS4xNzUyNTQzOTAw*_ga_11HBWMC274*czE3NTI1NDM5MDAkbzEkZzEkdDE3NTI1NDY4MTAkajYwJGwwJGgw'
            )
          "
          >{{ $t('PC.PROP_TRADER.EVALUATION.WHITE_REVIEW_LINK') }}</a
        >
      </div>
      <div class="form-title">{{ $t('PC.PROP_TRADER.EVALUATION.REVIEW_TITLE') }}</div>

      <el-input
        v-model="formData.title"
        size="large"
        placeholder="What's important for people to know?"
        class="input-con default-form-item"
      >
        <template #append
          ><el-icon style="font-size: 20px"> <EditPen /> </el-icon
        ></template>
      </el-input>
      <div v-if="titleError" class="error-tip">{{ titleError }}</div>
      <div class="form-title mt-16">
        {{ $t('PC.PROP_TRADER.EVALUATION.EXPERIENCE_DATE') }}
        <el-tooltip placement="top" effect="light">
          <template #content>
            <div class="tooltip-content">
              {{ $t('PC.PROP_TRADER.EVALUATION.EXPERIENCE_DATE_TIP') }}
            </div>
          </template>
          <el-icon class="info-icon"><Warning /></el-icon>
        </el-tooltip>
      </div>

      <el-date-picker
        v-model="formData.date"
        type="date"
        placeholder="Year/Month/Day"
        value-format="YYYY/MM/DD"
        format="YYYY/MM/DD"
        size="large"
        style="width: 100%"
        class="input-con default-form-item"
      />
      <div v-if="dateError" class="error-tip">{{ dateError }}</div>
      <div class="submit-tip">
        {{ $t('PC.PROP_TRADER.EVALUATION.SUBMIT_TIP') }}
        <a
          class="form-link"
          @click="
            handleOpenLink(
              'https://help.trustpilot.com/s/article/Who-can-write-a-review-and-when?language=en_US'
            )
          "
          >{{ $t('PC.PROP_TRADER.EVALUATION.SUBMIT_LINK') }}</a
        >
        {{ $t('PC.PROP_TRADER.EVALUATION.SUBMIT_TIP1') }}
      </div>
    </div>
    <template #footer>
      <template v-if="rate || rate === 0">
        <el-button
          class="footer-btn"
          type="primary"
          size="large"
          :loading="loading"
          @click="handleSubmit"
        >
          {{ t('PC.PROP_TRADER.EVALUATION.SUMIT_BUTTON') }}
        </el-button>
      </template>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { EditPen, Warning } from '@element-plus/icons-vue'
import { saveScoreApi } from '@/server/api/next-level'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  ftmoChallengeOrderId: {
    type: String,
    default: ''
  },
  login: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:visible', 'close'])

const { t } = useI18n()
const show = ref(false)
const loading = ref(false)
const formData = ref({
  remark: '',
  title: '',
  date: ''
})

// 大于10个字提示
const remarkLenTip = computed(() => {
  return formData.value.remark && formData.value.remark.length < 10
    ? `Type ${10 - formData.value.remark.length} more characters.`
    : ''
})

// 评分
const rate = ref()
const hoverRate = ref()
const activedColor = ['#eb4b34', '#ef8c3e', '#f7d046', '#89cd41', '#51b37f']
const remarkTip = [
  'What went wrong this time? How can this company improve? Remember to be honest, helpful, and constructive!',
  'What went wrong this time? How can this company improve? Remember to be honest, helpful, and constructive!',
  'What did you like or dislike? What is this company doing well, or how can they improve? Remember to be honest, helpful, and constructive!',
  'What made your experience great? What is this company doing well? Remember to be honest, helpful, and constructive!',
  'What made your experience great? What is this company doing well? Remember to be honest, helpful, and constructive!'
]

// 监听visible属性变化
watch(
  () => props.visible,
  newVal => {
    show.value = newVal
  },
  { immediate: true }
)

// 监听show变化，同步回父组件
watch(show, newVal => {
  if (newVal !== props.visible) {
    emit('update:visible', newVal)
  }
})

// 关闭对话框
const handleClose = () => {
  show.value = false
  emit('close')
}

// 提交
const remarkError = ref()
const titleError = ref()
const dateError = ref()
const REMARK_ERROR = t('PC.PROP_TRADER.EVALUATION.REMARK_ERROR')
const TITLE_ERROR = t('PC.PROP_TRADER.EVALUATION.TITLE_ERROR')
const DATE_ERROR = t('PC.PROP_TRADER.EVALUATION.DATE_ERROR')
const handleValidate = () => {
  if (!formData.value.remark) {
    remarkError.value = REMARK_ERROR
  } else {
    remarkError.value = ''
  }
  if (!formData.value.title) {
    titleError.value = TITLE_ERROR
  } else {
    titleError.value = ''
  }

  if (!formData.value.date) {
    dateError.value = DATE_ERROR
  } else {
    dateError.value = ''
  }

  if (formData.value.remark.length < 10) return false
  return !remarkError.value && !titleError.value && !dateError.value
}

watch(
  () => formData.value.remark,
  () => {
    remarkError.value = ''
  }
)

watch(
  () => formData.value.title,
  () => {
    titleError.value = ''
  }
)

watch(
  () => formData.value.date,
  () => {
    dateError.value = ''
  }
)

const handleSubmit = async () => {
  if (loading.value) return
  if (!handleValidate()) return

  try {
    loading.value = true

    const { code } = await saveScoreApi({
      ftmoChallengeOrderId: props.ftmoChallengeOrderId,
      login: props.login,
      remark: formData.value.remark,
      title: formData.value.title,
      date: formData.value.date,
      score: rate.value
    })

    if (code !== '0000') {
      ElMessage.error(t('COMMON.SAVE_FAILED'))
      return
    }
    handleClose()

    // 成功提示
    ElMessage.success(t('COMMON.SAVE_SUCCESS'))
  } catch (error) {
    console.error('Save image error:', error)
    ElMessage.error(t('COMMON.SAVE_FAILED'))
  } finally {
    loading.value = false
  }
}

const handleRate = i => {
  if (i > 2) {
    // 好评前往官方评价页，差评自己消化
    asyncWindowOpen('https://www.trustpilot.com/evaluate/vproptrader.com', false)
    return
  }
  rate.value = i
}

const handleOpenLink = url => {
  asyncWindowOpen(url)
}
</script>

<style lang="scss" scoped>
.rate-tip {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #2d2f29;
  font-family: 'Trustpilot-Regular';
}
.rate-con {
  display: flex;
  gap: 4px;
  .rate-item {
    width: 40px;
    height: 40px;
    background-color: #dcdce5;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    .icon-img {
      height: 30px;
    }
  }
}

.form-con {
  padding-top: 16px;
  font-family: 'Trustpilot-Regular';
  .form-title {
    color: #2d2f29;
    font-size: 18px;
    margin-bottom: 8px;
    line-height: 1.2;
    display: flex;
    align-items: center;
    font-family: 'Trustpilot-Regular';
  }
  .form-link-con {
    margin-bottom: 16px;
  }
  .form-link {
    color: #3c57bc;
    text-decoration: underline;
    cursor: pointer;
    font-family: 'Trustpilot-Regular';
    &:hover {
      text-decoration: none;
    }
  }
  .info-icon {
    font-size: 16px;
    margin-left: 5px;
    margin-top: 1px;
  }
  .submit-tip {
    color: #2d2f29;
    margin-top: 32px;
  }
  .limit-tip {
    margin-top: 8px;
    display: flex;
    align-items: center;
    color: #605e56;
    .limit-icon {
      margin-right: 8px;
      font-size: 16px;
    }
  }
  .error-tip {
    color: #f56c6c;
    margin-top: 8px;
    font-family: 'Trustpilot-Regular';
  }
  :deep(.input-con) {
    font-size: 16px;
    color: #2d2f29;
    min-height: 44px;

    .el-input__wrapper,
    .el-textarea__inner {
      box-shadow: 0 0 0 1px #605e56 inset;
    }
    .is-focus {
      border-color: #3c57bc;
      box-shadow: 0 0 0 1px #3c57bc inset;
    }
    .el-input-group__append {
      background-color: #f3f0ec;
      border: 1px solid #605e56;
      border-left: none;
    }
    textarea,
    input {
      &::-webkit-input-placeholder {
        color: #605e56;
      }
    }
  }
}

.mt-16 {
  margin-top: 16px;
}

.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 12px;

  .el-button {
    min-width: 80px;
    height: 38px;
  }
}
.footer-btn {
  width: 100%;
  border-radius: 50px;
  font-size: 16px;
  font-weight: bold;
  background-color: #3c57bc;
  border: none;
}
.tooltip-content {
  width: 300px;
  white-space: normal;
}
</style>

<style lang="scss">
.evaluate-dialog {
  .el-dialog {
    max-width: 100%;
  }
}
</style>
