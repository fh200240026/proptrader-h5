<template>
  <el-dialog
    v-model="dialogVisible"
    :title="t('ME.BANK.ADD_BANK.TITLE')"
    width="500px"
    center
    destroy-on-close
    append-to-body
  >
    <el-form
      ref="formRef"
      size="large"
      :model="formData"
      :rules="rules"
      label-width="auto"
      label-position="top"
    >
      <el-form-item :label="t('ME.BANK.ADD_BANK.ACCOUNT_TYPE.LABEL')" prop="type">
        <!-- 账户类型 -->
        <el-select
          v-model="formData.type"
          clearable
          :placeholder="t('ME.BANK.ADD_BANK.ACCOUNT_TYPE.PLACEHOLDER')"
          @change="handleSelectAccountType"
        >
          <el-option
            v-for="option in accountTypeActions"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item :label="t('ME.BANK.ADD_BANK.CURRENCY.LABEL')" prop="currency">
        <!-- 货币类型 -->
        <el-select
          v-model="formData.currency"
          clearable
          :placeholder="t('ME.BANK.ADD_BANK.CURRENCY.PLACEHOLDER')"
          :disabled="formData.type === ACCOUNT_TYPE.DIGITAL_CURRENCY"
          @change="handleSelectCurrency"
        >
          <el-option
            v-for="option in currencyOptions"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        v-if="formData.type === ACCOUNT_TYPE.DIGITAL_CURRENCY"
        :label="t('ME.BANK.ADD_BANK.DIGITAL_CURRENCY_ADDRESS.LABEL')"
        prop="usdtUrl"
      >
        <!-- 数字货币地址 -->
        <el-input
          v-model="formData.usdtUrl"
          clearable
          :placeholder="t('ME.BANK.ADD_BANK.DIGITAL_CURRENCY_ADDRESS.PLACEHOLDER')"
        />
      </el-form-item>
      <template v-if="formData.type === ACCOUNT_TYPE.BANK_CARD">
        <el-form-item
          v-if="formData.currency === 17"
          :label="t('ME.BANK.ADD_BANK.BANK_ACCOUNT_TYPE.LABEL')"
          prop="accountType"
        >
          <!-- 银行账户类型 - 仅墨西哥货币类型显示 -->
          <el-select
            v-model="formData.accountType"
            clearable
            :placeholder="t('ME.BANK.ADD_BANK.BANK_ACCOUNT_TYPE.PLACEHOLDER')"
          >
            <el-option
              v-for="option in bankAccountTypeOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="showBankNameField"
          :label="t('ME.BANK.ADD_BANK.BANK_NAME.LABEL')"
          prop="bankName"
        >
          <!-- 银行名称 -->
          <el-select
            v-model="formData.bankName"
            clearable
            filterable
            :placeholder="t('ME.BANK.ADD_BANK.BANK_NAME.PLACEHOLDER')"
          >
            <el-option
              v-for="option in bankNameOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="formData.currency !== 12 && formData.currency !== 14"
          :label="t('ME.BANK.ADD_BANK.ACCOUNT_NAME.LABEL')"
          prop="accountName"
        >
          <!-- 账户名称 - 肯尼亚和埃及货币类型不显示 -->
          <el-input
            v-model="formData.accountName"
            clearable
            :placeholder="t('ME.BANK.ADD_BANK.ACCOUNT_NAME.PLACEHOLDER')"
          />
        </el-form-item>
        <el-form-item
          v-if="formData.currency !== 12 && formData.currency !== 14 && formData.currency !== 18"
          :label="t('ME.BANK.ADD_BANK.ACCOUNT_NUMBER.LABEL')"
          prop="accountNo"
        >
          <!-- 账号 - 肯尼亚和埃及货币类型不显示 -->
          <el-input
            v-model="formData.accountNo"
            clearable
            :placeholder="t('ME.BANK.ADD_BANK.ACCOUNT_NUMBER.PLACEHOLDER')"
          />
        </el-form-item>
        <el-form-item v-if="showIfscField" :label="t('ME.BANK.ADD_BANK.IFSC.LABEL')" prop="ifsc">
          <!-- IFSC -->
          <el-input
            v-model="formData.ifsc"
            clearable
            :placeholder="t('ME.BANK.ADD_BANK.IFSC.PLACEHOLDER')"
          />
        </el-form-item>
        <el-form-item
          v-if="formData.currency === 11"
          :label="t('ME.BANK.ADD_BANK.CITY.LABEL')"
          prop="city"
        >
          <!-- 城市输入框 - 仅泰铢货币类型显示 -->
          <el-input
            v-model="formData.city"
            clearable
            :placeholder="t('ME.BANK.ADD_BANK.CITY.PLACEHOLDER')"
          />
        </el-form-item>
        <el-form-item
          v-if="formData.currency === 12 || formData.currency === 14 || formData.currency === 18"
          label="Mobile"
          prop="mobile"
        >
          <!-- Mobile输入框 - 仅肯尼亚、埃及和加纳货币类型显示 -->
          <el-input
            v-model="formData.mobile"
            clearable
            :placeholder="getMobilePlaceholder()"
            @input="validateMobileFormat"
          />
          <div v-if="mobileFormatError" class="mobile-format-error">{{ mobileFormatError }}</div>
        </el-form-item>
      </template>
    </el-form>
    <template #footer>
      <el-button @click="handleCancel()">{{ $t('BUTTONS.CANCEL') }}</el-button>
      <el-button type="primary" :loading="saveLoading" @click="handleSubmit()">
        {{ $t('BUTTONS.SUBMIT') }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { useBankNameListStore } from '@/stores/bank-name-list'
import { addBankAccountApi } from '@/server/api/add-bank-account'
import { getCurrencyTypeApi } from '@/server/api/get-currency-type'
import { ACCOUNT_TYPE, getAccountTypeText } from '@/constants/enums'
import { reactive } from 'vue'
import { _isNothing } from '@/utils'

const { t } = useI18n()

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:visible', 'refresh'])

const dialogVisible = ref(false)
const formRef = ref(null)

// 账户类型选项
const appsFlyerStore = useAppsFlyerStore()
const accountTypeActions = computed(() => {
  const { isApp, packageName } = appsFlyerStore
  // 如果是app且包名为com.prop.vebson，则隐藏数字货币选项
  if (isApp && packageName === 'com.prop.vebson') {
    return [{ label: getAccountTypeText(ACCOUNT_TYPE.BANK_CARD), value: ACCOUNT_TYPE.BANK_CARD }]
  }
  return [
    {
      label: getAccountTypeText(ACCOUNT_TYPE.DIGITAL_CURRENCY),
      value: ACCOUNT_TYPE.DIGITAL_CURRENCY
    },
    { label: getAccountTypeText(ACCOUNT_TYPE.BANK_CARD), value: ACCOUNT_TYPE.BANK_CARD }
  ]
})

// 表单数据
const defaultFormData = {
  type: '',
  currency: null,
  usdtUrl: '',
  bankName: '',
  accountName: '',
  accountNo: '',
  ifsc: '',
  city: '',
  mobile: '',
  accountType: '' // 银行账户类型 - 墨西哥专用
}
const formData = reactive({
  ...defaultFormData
})

// 重置表单 - 将函数定义移到这里，在watch之前
const resetForm = () => {
  if (formRef.value) {
    formRef.value.resetFields()
  }
}

// 同步visible属性和dialogVisible
watch(
  () => props.visible,
  newVal => {
    dialogVisible.value = newVal
    if (newVal === false) {
      resetForm()
    }
  },
  { immediate: true }
)

watch(
  () => dialogVisible.value,
  newVal => {
    if (newVal !== props.visible) {
      emit('update:visible', newVal)
    }
  }
)

// 表单验证规则
const rules = {
  type: [
    {
      required: true,
      message: t('ME.BANK.ADD_BANK.ACCOUNT_TYPE.LABEL'),
      trigger: 'change'
    }
  ],
  currency: [
    {
      required: true,
      message: t('ME.BANK.ADD_BANK.CURRENCY.LABEL'),
      trigger: 'change'
    }
  ],
  usdtUrl: [
    {
      required: true,
      message: t('ME.BANK.ADD_BANK.DIGITAL_CURRENCY_ADDRESS.LABEL'),
      trigger: 'blur'
    }
  ],
  bankName: [
    {
      required: true,
      message: t('ME.BANK.ADD_BANK.BANK_NAME.LABEL'),
      trigger: 'change'
    }
  ],
  accountName: [
    {
      required: true,
      message: t('ME.BANK.ADD_BANK.ACCOUNT_NAME.LABEL'),
      trigger: 'blur'
    }
  ],
  accountNo: [
    {
      required: true,
      message: t('ME.BANK.ADD_BANK.ACCOUNT_NUMBER.LABEL'),
      trigger: 'blur'
    }
  ],
  ifsc: [
    {
      required: true,
      message: t('ME.BANK.ADD_BANK.IFSC.LABEL'),
      trigger: 'blur'
    }
  ],
  city: [
    {
      required: true,
      message: t('ME.BANK.ADD_BANK.CITY.LABEL'),
      trigger: 'blur'
    }
  ],
  mobile: [
    {
      required: true,
      message: 'Mobile',
      trigger: 'blur'
    }
  ],
  accountType: [
    {
      required: true,
      message: t('ME.BANK.ADD_BANK.BANK_ACCOUNT_TYPE.LABEL'),
      trigger: 'change'
    }
  ]
}

// 货币类型列表
const currencyList = ref([])

// 获取货币类型
const fetchCurrencyTypes = async () => {
  try {
    const response = await getCurrencyTypeApi()
    currencyList.value = response.data || []
  } catch (error) {
    ElMessage.error(t('ME.BANK.MESSAGES.ERROR.GET_CURRENCY_FAILED'))
  }
}

// 根据账户类型获取可选货币列表
const currencyOptions = computed(() => {
  if (!formData.type) {
    // 未选择账户类型时，显示除了 VISA/MasterCard 之外的所有选项
    return (
      currencyList.value
        ?.filter(item => item.currency !== 8)
        .map(item => ({
          label: item.currencyName,
          value: item.currency
        })) || []
    )
  }

  if (formData.type === ACCOUNT_TYPE.DIGITAL_CURRENCY) {
    const usdtCurrency = currencyList.value?.find(item => item.currency === 0)
    return [
      {
        label: usdtCurrency?.currencyName || '',
        value: 0
      }
    ]
  }

  if (formData.type === ACCOUNT_TYPE.BANK_CARD && Array.isArray(currencyList.value)) {
    // 排除 currency 为 0 (USDT-TRC20) 和 8 (VISA/MasterCard) 的选项
    return currencyList.value
      .filter(item => item.currency !== 0 && item.currency !== 8)
      .map(item => ({
        label: item.currencyName,
        value: item.currency
      }))
  }

  return []
})

// 选择账户类型
const handleSelectAccountType = async type => {
  // 如果选择数字货币，自动设置货币为USDT
  if (type === ACCOUNT_TYPE.DIGITAL_CURRENCY) {
    formData.currency = 0
  } else {
    formData.currency = ''
  }
}

// 银行名称列表选项
const bankNameListStore = useBankNameListStore()
const bankNameOptions = computed(() => {
  return bankNameListStore.bankNameList.map(item => ({
    label: formData.currency === 11 ? `${item.bankName} (${item.bankCode})` : item.bankName,
    bankCode: item.bankCode,
    value: item.bankName
  }))
})

// 选择货币
const handleSelectCurrency = async () => {
  // 如果是银行卡类型，获取对应的银行列表
  if (formData.type === ACCOUNT_TYPE.BANK_CARD) {
    try {
      await bankNameListStore.fetchBankNameList({ currency: formData.currency })
    } catch (error) {
      ElMessage.error(t('ME.BANK.MESSAGES.ERROR.GET_BANK_NAME_FAILED'))
    }
  }
}

// 是否显示银行名称输入框
const showBankNameField = computed(() => {
  return (
    formData.type === ACCOUNT_TYPE.BANK_CARD &&
    !_isNothing(formData.currency) &&
    formData.currency !== 2 &&
    formData.currency !== 12 &&
    formData.currency !== 14
  )
})

// 是否显示 IFSC 输入框
const showIfscField = computed(() => {
  return formData.type === ACCOUNT_TYPE.BANK_CARD && formData.currency === 2
})

// 银行账户类型选项 - 墨西哥专用
const bankAccountTypeOptions = [
  { label: 'DebitCard', value: 1 },
  { label: 'CLABE', value: 2 }
]

// Mobile格式错误状态
const mobileFormatError = ref('')

// 验证Mobile格式
const validateMobileFormat = () => {
  if (!formData.mobile) {
    mobileFormatError.value = ''
    return
  }

  let isValid = false

  // KES: 检查是否为12位纯数字且以2541或2547开头
  if (formData.currency === 12) {
    isValid =
      /^\d{12}$/.test(formData.mobile) &&
      (formData.mobile.startsWith('2541') || formData.mobile.startsWith('2547'))
  }
  // EGP: 检查是否为11位纯数字且以01开头
  else if (formData.currency === 14) {
    isValid = /^\d{11}$/.test(formData.mobile) && formData.mobile.startsWith('01')
  }
  // GHS: 检查是否为12位纯数字且以233开头
  else if (formData.currency === 18) {
    isValid = /^\d{12}$/.test(formData.mobile) && formData.mobile.startsWith('233')
  }

  if (!isValid) {
    if (formData.currency === 12) {
      mobileFormatError.value = t('ME.BANK.ADD_BANK.MOBILE.HINT_KES')
    } else if (formData.currency === 14) {
      mobileFormatError.value = t('ME.BANK.ADD_BANK.MOBILE.HINT_EGP')
    } else if (formData.currency === 18) {
      mobileFormatError.value = 'Please enter a 12-digit mobile phone number starting with 233'
    }
  } else {
    mobileFormatError.value = ''
  }
}

// 获取Mobile placeholder文本
const getMobilePlaceholder = () => {
  if (formData.currency === 12) {
    return t('ME.BANK.ADD_BANK.MOBILE.HINT_KES')
  } else if (formData.currency === 14) {
    return t('ME.BANK.ADD_BANK.MOBILE.HINT_EGP')
  } else if (formData.currency === 18) {
    return 'Please enter a 12-digit mobile phone number starting with 233'
  }
  return t('ME.BANK.ADD_BANK.MOBILE.PLACEHOLDER')
}

// 取消
const handleCancel = () => {
  resetForm()
  dialogVisible.value = false
}

// 提交修改密码
const saveLoading = ref(false)
const handleSubmit = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    saveLoading.value = true
    // 根据账户类型构造提交参数
    const submitData = {
      type: formData.type,
      currency: formData.currency
    }

    if (formData.type === ACCOUNT_TYPE.DIGITAL_CURRENCY) {
      submitData.usdtUrl = formData.usdtUrl
    } else if (formData.type === ACCOUNT_TYPE.BANK_CARD) {
      // 当货币类型为 KES 或 EGP 时，将 mobile 传给 accountNo
      if (formData.currency === 12 || formData.currency === 14) {
        // 验证Mobile格式
        validateMobileFormat()
        if (mobileFormatError.value) {
          ElMessage.error(mobileFormatError.value)
          return
        }
        submitData.accountNo = formData.mobile
      } else if (formData.currency === 18) {
        // 当货币类型为 GHS 时，验证Mobile格式并添加银行名称、账户名称
        validateMobileFormat()
        if (mobileFormatError.value) {
          ElMessage.error(mobileFormatError.value)
          return
        }
        const data = bankNameOptions.value.find(item => item.value === formData.bankName)
        submitData.bankName = formData.bankName
        submitData.bankCode = data?.bankCode
        submitData.accountName = formData.accountName
        submitData.accountNo = formData.mobile
      } else {
        // 当货币类型不为 INR、KES、EGP 和 GHS 时，添加银行名称
        if (
          formData.currency !== 2 &&
          formData.currency !== 12 &&
          formData.currency !== 14 &&
          formData.currency !== 18
        ) {
          const data = bankNameOptions.value.find(item => item.value === formData.bankName)
          submitData.bankName = formData.bankName
          submitData.bankCode = data?.bankCode
        }
        submitData.accountNo = formData.accountNo
        submitData.accountName = formData.accountName
        // 当货币类型为 INR 时，添加 IFSC
        if (formData.currency === 2) {
          submitData.ifsc = formData.ifsc
        }
        // 当货币类型为 THB 时，添加城市
        if (formData.currency === 11) {
          submitData.city = formData.city
        }
        // 当货币类型为 MXN 时，添加银行账户类型
        if (formData.currency === 17) {
          submitData.accountType = formData.accountType
        }
      }
    }

    await addBankAccountApi(submitData)
    ElMessage.success(t('ME.BANK.MESSAGES.SUCCESS.BANK_ADDED'))
    emit('refresh')
    handleCancel()
  } catch (error) {
    console.error('add bank change failed:', error)
    ElMessage.error(error.message || t('ME.BANK.MESSAGES.ERROR.ADD_FAILED'))
  } finally {
    saveLoading.value = false
  }
}

onMounted(() => {
  fetchCurrencyTypes()
})
</script>

<style lang="scss" scoped>
.change-password-dialog {
  font-family: $font-family-sf-ui-display;

  .password-input {
    position: relative;
    width: 100%;

    .eye-icon {
      cursor: pointer;
    }
  }

  .password-rules {
    color: #909399;
    font-size: 12px;
    margin-bottom: 20px;
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
    gap: 10px;

    .el-button--primary {
      background-color: $primary-color;
      border-color: $primary-color;

      &:hover,
      &:active {
        opacity: 0.9;
      }
    }
  }
}

// 应用Element Plus对话框自定义样式
:deep(.el-dialog__header) {
  padding: 15px 20px;
  border-bottom: 1px solid #ebeef5;
}

:deep(.el-dialog__body) {
  padding: 20px;
}

:deep(.el-form-item__label) {
  padding-bottom: 5px;
  color: #fff;
  font-weight: 500;
}

:deep(.el-input__wrapper) {
  box-shadow: none !important;
  border-radius: 4px;

  .el-input__suffix {
    color: #909399;
  }
}

:deep(.el-input__inner) {
  &::placeholder {
    color: #c0c4cc;
  }
}

.mobile-hint {
  margin-top: 8px;
  color: #909399;
  font-size: 12px;
  line-height: 1.4;
}

.mobile-format-error {
  margin-top: 4px;
  color: #ff9500;
  font-size: 12px;
  line-height: 1.4;
}
</style>
