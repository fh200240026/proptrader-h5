<template>
  <div class="local-transfer">
    <sub-page-layout :title="TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.TITLE" :callback="handleBack">
      <div
        class="local-transfer-content-container"
        v-pseudo-class:before="'gradient-bg-header'"
        v-loading="localTransferLoading"
        :class="{ 'keyboard-active': numKeyboardActive }"
      >
        <!-- 银行转账图标 -->
        <div class="bank-logo">
          <img src="@/assets/images/deposit/local.png" alt="Bank Transfer" />
        </div>

        <!-- 转账说明 -->
        <div class="transfer-notice" v-pseudo-class:before="'gradient-border-2'">
          {{ TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.NOTICE }}
        </div>

        <!-- 表单区域 -->
        <div class="form-wrapper">
          <!-- 银行名称 -->
          <div class="input-wrapper">
            <van-field readonly :label="TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.BANK_NAME">
              <template #input>
                <div class="field-value">{{ localTransferInfo.bankName }}</div>
              </template>
              <template #right-icon>
                <img src="@/assets/images/icon_copy@2x.png" class="copy-icon" v-touch v-clipboard />
              </template>
            </van-field>
          </div>

          <!-- 账户名称 -->
          <div class="input-wrapper">
            <van-field readonly :label="TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.ACCOUNT_TITLE">
              <template #input>
                <div class="field-value">{{ localTransferInfo.bankTitle }}</div>
              </template>
              <template #right-icon>
                <img src="@/assets/images/icon_copy@2x.png" class="copy-icon" v-touch v-clipboard />
              </template>
            </van-field>
          </div>

          <!-- 账号 -->
          <div class="input-wrapper">
            <van-field readonly :label="TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.ACCOUNT_NUMBER">
              <template #input>
                <div class="field-value">{{ localTransferInfo.accountNumber }}</div>
              </template>
              <template #right-icon>
                <img src="@/assets/images/icon_copy@2x.png" class="copy-icon" v-touch v-clipboard />
              </template>
            </van-field>
          </div>

          <!-- 转账截图 -->
          <div class="upload-wrapper">
            <div class="upload-item">
              <span class="required">*</span>
              <span class="upload-label">{{
                TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.TRANSFER_SCREENSHOT
              }}</span>
              <div class="screenshots-container">
                <template v-for="(screenshot, index) in formData.screenshots" :key="index">
                  <div class="screenshot-box">
                    <img :src="screenshot" alt="screenshot" />
                    <div class="delete-btn" @click.stop="handleDeleteScreenshot(index)">
                      <van-icon name="delete" color="#fff" size="16" />
                    </div>
                  </div>
                </template>
                <div
                  v-if="formData.screenshots.length < 3"
                  class="upload-area"
                  :class="{ error: screenshotError }"
                  v-upload="handleScreenshotUploaded"
                >
                  <div class="content-wrapper">
                    <div class="placeholder">
                      <img
                        src="@images/icon_shangchuan@2x.png"
                        alt="upload-icon"
                        class="upload-icon"
                      />
                      <span v-if="formData.screenshots.length">{{
                        TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.UPLOAD_MORE
                      }}</span>
                      <span v-else>{{
                        TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.TRANSFER_SCREENSHOT
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="screenshotError" class="error-message">{{ screenshotError }}</div>
            </div>
          </div>

          <!-- 转账金额（底部） -->
          <div class="amount-wrapper">
            <div class="amount-label">
              <span class="required">*</span>
              {{ TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.AMOUNT }}
              <img
                class="icon-detail"
                src="@/assets/images/icon_tips@2x.png"
                :class="{ disabled: showInfoLoading }"
                @click="showInfoDialog"
              />
            </div>
            <number-input
              v-model="formData.amount"
              :placeholder="TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.AMOUNT_PLACEHOLDER"
              :error="!!amountError"
              :error-message="amountError"
              :is-active="numKeyboardActive"
              @click="handleInputClick"
            >
              <template #extra>
                <div style="display: flex; align-items: center; color: rgb(255 255 255 / 50%)">
                  {{ route.query.from === 'add-challenge' ? 'USD' : 'PKR' }}
                </div>
              </template>
            </number-input>
            <!-- <div v-if="amountError" class="error-message">{{ amountError }}</div> -->
          </div>

          <!-- 金额提示弹窗 -->
          <info-dialog
            v-model="dialogVisible"
            :title="dialogContent.title"
            :message="dialogContent.message"
            :type="dialogConfig.type"
            :height="dialogConfig.height"
          />

          <!-- 数字键盘 -->
          <number-keyboard
            v-model="formData.amount"
            v-model:show="numKeyboardActive"
            :max-length="10"
            :max-decimal="2"
            :minAmount="localTransferInfo?.minAmount"
            @validate="handleAmountValidate"
          />

          <!-- 当前汇率和实际金额 -->
          <div class="exchange-rate" v-if="route.query.from !== 'add-challenge'">
            <div class="exchange-rate-item">
              {{ TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.EXCHANGE_RATE }}:
              {{ localTransferInfo.exchangeRate }}
            </div>
            <div v-if="actualAmount && formData.amount" class="exchange-rate-item">
              {{ TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.ACTUAL_AMOUNT }}: {{ actualAmount }} USD
            </div>
          </div>
        </div>
      </div>
      <!-- 提交按钮 -->
      <van-button
        block
        type="primary"
        class="submit-btn"
        :loading="submitLoading"
        :disabled="!canSubmit || submitLoading"
        @click="handleSubmit"
      >
        {{ TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.SUBMIT }}
      </van-button>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { showToast, showConfirmDialog } from 'vant'
import { storeToRefs } from 'pinia'
import { useRouter, useRoute } from 'vue-router'
import { _isNothing } from '@/utils'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import NumberKeyboard from '@/components/common/NumberKeyboard.vue'
import NumberInput from '@/components/common/NumberInput.vue'
import InfoDialog from '@/components/common/InfoDialog.vue'
import { TEXTS } from '@/constants/texts'
import { useLocalTransferStore } from '@/stores/local-transfer'
import { useNumberKeyboard } from '@/composables/useNumberKeyboard'
import { uploadTransferPicApi } from '@/server/api/upload-transfer-pic'

const localTransferStore = useLocalTransferStore()
const { localTransferInfo, loading: localTransferLoading } = storeToRefs(localTransferStore)

const submitLoading = ref(false)
const screenshotError = ref('')
const amountError = ref('')
const dialogVisible = ref(false)
const showInfoLoading = ref(false)

const DIALOG_CONFIG = {
  amount: {
    type: 'short',
    height: 135
  }
}

const dialogConfig = computed(() => DIALOG_CONFIG.amount)

const dialogContent = computed(() => ({
  title: TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.AMOUNT,
  message: TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.ERRORS.MINIMUM_AMOUNT(
    localTransferInfo.value?.minAmount
  )
}))

const showInfoDialog = async () => {
  if (showInfoLoading.value) return

  try {
    showInfoLoading.value = true
    dialogVisible.value = true
  } finally {
    showInfoLoading.value = false
  }
}

const route = useRoute()

// 表单数据
const formData = reactive({
  screenshots: [],
  amount: null
})

// 计算实际支付金额
const actualAmount = computed(() => {
  if (!formData.amount || !localTransferInfo.value?.exchangeRate) return null
  const amount = parseFloat(formData.amount)
  // 如果是从add-challenge页面来的,amount就是USD金额,不需要转换
  if (route.query.from === 'add-challenge') {
    return amount.toFixed(2)
  }
  // 否则需要进行汇率转换
  return (amount / localTransferInfo.value.exchangeRate).toFixed(2)
})

// 是否可提交
const canSubmit = computed(() => {
  if (!formData.screenshots.length) return false
  const amount = parseFloat(formData.amount)
  return amount >= localTransferInfo.value?.minAmount
})

// 处理截图上传
const handleScreenshotUploaded = imageUrl => {
  if (formData.screenshots.length >= 3) {
    showToast('最多只能上传3张截图')
    return
  }
  formData.screenshots.push(imageUrl)
  screenshotError.value = ''
}

// 删除截图
const handleDeleteScreenshot = index => {
  formData.screenshots.splice(index, 1)
}

// 验证表单
const validateForm = () => {
  let isValid = true

  if (!formData.screenshots.length) {
    screenshotError.value = TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.ERRORS.SCREENSHOT_REQUIRED
    isValid = false
  }

  if (_isNothing(formData.amount)) {
    amountError.value = TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.ERRORS.AMOUNT_REQUIRED
    isValid = false
  } else {
    const amount = parseFloat(formData.amount)
    if (amount < localTransferInfo.value?.minAmount) {
      amountError.value = `最小转账金额为 ${localTransferInfo.value.minAmount}`
      isValid = false
    }
  }

  return isValid
}

// 提交
const handleSubmit = async () => {
  if (!validateForm()) return
  if (submitLoading.value) return

  try {
    submitLoading.value = true
    await uploadTransferPicApi({
      amount: parseFloat(formData.amount),
      transferScreenshot: formData.screenshots.join(','),
      ftmoChallengeOrderId: route.query.id
    })
    showToast(TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.SUCCESS)
    // 提交成功后返回上级页面
    router.back()
  } catch (error) {
    showToast(error.message || TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.ERRORS.SUBMIT_FAILED)
  } finally {
    submitLoading.value = false
  }
}

// 获取本地转账信息
const fetchLocalTransferInfo = async () => {
  try {
    await localTransferStore.fetchLocalTransferInfo()
    // 得到值了，填充金额默认值
    if (route.query.amount) {
      if (route.query.from === 'add-challenge') {
        // 如果是从add-challenge页面来的,amount就是USD金额,直接使用
        formData.amount = Number(route.query.amount).toFixed(2)
      } else {
        // 否则需要进行汇率转换
        const amount = (
          (localTransferInfo.value?.exchangeRate || 1) * Number(route.query.amount)
        ).toFixed(3)
        // 对amount保留两位小数,向上取整
        formData.amount = Number((Math.ceil(amount * 100) / 100).toFixed(2))
      }
    }
  } catch (error) {
    console.error('Failed to fetch local transfer info:', error)
    showToast(error.message || 'Failed to fetch bank information')
  }
}

// 使用数字键盘组合式函数
const { numKeyboardActive, activeTranslateY, handleInputClick, reset } = useNumberKeyboard({})

// 处理数字输入
const onInput = value => {
  // 如果输入的是小数点
  if (value === '.') {
    // 如果已经有小数点，则不处理
    if (formData.amount.includes('.')) return
    // 如果还没有数字，则在前面补0
    if (!formData.amount) {
      formData.amount = '0.'
      return
    }
    formData.amount += '.'
    return
  }

  // 处理数字输入
  const currentValue = formData.amount || ''
  const [intPart, decimalPart] = currentValue.split('.')

  // 如果有小数部分且已经有两位小数，则不再接受输入
  if (decimalPart && decimalPart.length >= 2) return

  // 如果是整数部分
  if (!currentValue.includes('.')) {
    // 限制整数部分最大长度为7位
    if (currentValue.length >= 7) return
    formData.amount = (currentValue + value).replace(/^0+/, '') || '0'
  } else {
    formData.amount = currentValue + value
  }

  // 检查最小金额
  const amount = parseFloat(formData.amount)
  if (amount < localTransferInfo.value?.minAmount) {
    amountError.value = TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.ERRORS.MINIMUM_AMOUNT(
      localTransferInfo.value.minAmount
    )
  } else {
    amountError.value = ''
  }
}

// 处理删除
const onDelete = () => {
  if (!formData.amount) return
  formData.amount = formData.amount.slice(0, -1)

  // 如果删除后为空，清除错误提示
  if (!formData.amount) {
    amountError.value = ''
    return
  }

  // 删除后重新检查最小金额
  const amount = parseFloat(formData.amount)
  if (amount < localTransferInfo.value?.minAmount) {
    amountError.value = TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.ERRORS.MINIMUM_AMOUNT(
      localTransferInfo.value.minAmount
    )
  } else {
    amountError.value = ''
  }
}

// 处理金额校验
const handleAmountValidate = amount => {
  if (amount < localTransferInfo.value?.minAmount) {
    amountError.value = TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.ERRORS.MINIMUM_AMOUNT(
      localTransferInfo.value.minAmount
    )
  } else {
    amountError.value = ''
  }
}

// 返回之前做2次确认的配置
const handleBack = func => {
  // 二次确认
  showConfirmDialog({
    message: TEXTS.ADD_DEPOSIT_FUNDS.LOCAL_TRANSFER.CONFIRM,
    confirmButtonText: TEXTS.ORIGIN_IFRAME.CONFIRM_BTN,
    cancelButtonText: TEXTS.ORIGIN_IFRAME.CANCEL
  })
    .then(() => {
      // on confirm
      func()
    })
    .catch(() => {
      // on cancel
    })
}

const router = useRouter()

onMounted(() => {
  fetchLocalTransferInfo()
})

// 组件卸载时重置键盘状态
onUnmounted(() => {
  reset()
})
</script>

<style lang="scss" scoped>
.local-transfer {
  height: 100%;
  background: $bg-dark-1;
  overflow: hidden;

  .local-transfer-content-container {
    position: relative;
    z-index: 1;
    margin: 10px 20px 25px;
    padding: 20px 8px;
    min-height: calc(100% - var(--van-nav-bar-height) + 10px);
    background: $bg-dark-4;
    border-radius: 30px;
    transition: transform 0.3s ease-out;

    &.keyboard-active {
      transform: translateY(v-bind('`${-activeTranslateY}px`'));
    }

    .bank-logo {
      display: flex;
      justify-content: center;
      margin: 5px 0 25px;

      img {
        width: 90px;
        height: 90px;
        object-fit: contain;
      }
    }

    .transfer-notice {
      padding: 16px;
      margin-bottom: 20px;
      background: rgb(255 255 255 / 10%);
      color: $text-white-0;
      font-size: 13px;
      line-height: 20px;
      border-radius: 13px;
      text-align: left;
    }

    .form-wrapper {
      .input-wrapper {
        margin-bottom: 12px;

        &:last-child {
          margin-bottom: 0;
        }

        :deep(.copy-icon) {
          width: 13px;
          height: 13px;
          cursor: pointer;
          filter: brightness(0) invert(1);
        }

        .van-field {
          display: flex;
          align-items: center;
          height: auto;
          padding: 12px 16px;
          background: rgb(255 255 255 / 10%);
          min-height: 44px;
          border-radius: 13px;

          :deep(.van-cell__title) {
            flex: 1;
            width: auto;
            margin-bottom: 0;
          }

          :deep(.van-field__label) {
            width: 100%;
            color: $text-white-0;
            font-size: 14px;
            text-align: left;
            line-height: 20px;
            white-space: normal;
            word-break: break-word;

            .required {
              color: $primary-color;
              margin-right: 4px;
            }
          }

          :deep(.van-field__value) {
            flex: 3;
            margin-left: 10px;
            min-width: 0;

            .field-value {
              width: 100%;
              color: $text-white-0;
              font-family: $font-family-bold;
              font-size: 14px;
              text-align: right;
              line-height: 20px;
              word-break: break-word;
              padding-right: 24px;
            }

            .van-field__right-icon {
              position: absolute;
              top: 50%;
              right: 0;
              transform: translateY(-50%);
            }

            .van-field__error-message {
              position: absolute;
              bottom: -22px;
              left: 10px;
              color: $error-color;
              font-size: 12px;
              white-space: nowrap;
            }
          }
        }
      }

      .upload-wrapper {
        margin: 20px 0;

        .upload-item {
          position: relative;
          margin: 0 0 8px 6px;

          .required {
            color: $primary-color;
            margin-right: 4px;
          }

          .upload-label {
            color: $text-white-0;
            font-size: 14px;
          }

          .screenshots-container {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 8px;
            width: 100%;

            .screenshot-box {
              position: relative;
              width: calc(50% - 4px);
              height: 90px;
              padding: 4px;
              background: url('@images/bg_image@2x.png') 100% no-repeat;
              border-radius: 13px;
              overflow: hidden;
              background-size: 100% 100%;

              img {
                width: 100%;
                height: 100%;
                object-fit: contain;
                border-radius: 13px;
              }

              .delete-btn {
                position: absolute;
                top: 8px;
                right: 8px;
                display: flex;
                justify-content: center;
                align-items: center;
                width: 20px;
                height: 20px;
                background: rgb(0 0 0 / 50%);
                cursor: pointer;
                border-radius: 50%;
              }
            }

            .upload-area {
              width: calc(50% - 6px);
              height: 90px;
              border-radius: 13px;
              overflow: hidden;
              cursor: pointer;
              background: transparent;
              border: 0.5px solid $bg-white-0;

              &.error {
                border-color: $error-color;
                background: transparent;
              }

              .content-wrapper {
                width: 100%;
                height: 100%;
                border-radius: 13px;
                overflow: hidden;
                background: rgb(255 255 255 / 10%);

                .placeholder {
                  display: flex;
                  flex-direction: column;
                  justify-content: center;
                  align-items: center;
                  height: 100%;
                  gap: 4px;
                  color: $text-gray-1;
                  font-size: 12px;

                  .upload-icon {
                    width: 18px;
                    height: 18px;
                  }
                }
              }
            }
          }

          .error-message {
            position: absolute;
            bottom: -22px;
            left: 10px;
            color: $error-color;
            font-size: 12px;
            white-space: nowrap;
          }
        }
      }

      .amount-wrapper {
        position: relative;
        margin-bottom: 12px;

        .amount-label {
          display: flex;
          align-items: center;
          margin: 0 0 8px 6px;
          color: $text-white-0;
          font-size: 14px;

          .required {
            color: $primary-color;
            margin-right: 4px;
          }

          .icon-detail {
            width: 16px;
            height: 16px;
            margin-left: 7px;
            cursor: pointer;

            &.disabled {
              opacity: 0.5;
              pointer-events: none;
            }
          }
        }

        .error-message {
          position: absolute;
          bottom: -20px;
          left: 5px;
          color: $error-color;
          font-size: 12px;
          white-space: nowrap;
        }
      }

      .exchange-rate {
        margin-top: 25px;
        color: $primary-color;
        text-align: left;
        margin-left: 8px;

        .exchange-rate-item {
          margin-top: 5px;
          font-family: $font-family-bold;
          font-size: 14px;
          line-height: 16px;
        }
      }
    }
  }

  .submit-btn {
    width: calc(100% - 40px);
    margin: 25px 20px;
  }
}
</style>
