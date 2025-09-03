<template>
  <div class="add-bank">
    <sub-page-layout :title="t('ME.BANK.ADD_BANK.TITLE')">
      <div class="add-bank-content-container" v-pseudo-class:before="'gradient-bg-header'">
        <div class="form-wrapper">
          <!-- 账户类型 -->
          <div class="input-wrapper">
            <van-field
              :model-value="displayAccountType"
              is-link
              readonly
              :label="t('ME.BANK.ADD_BANK.ACCOUNT_TYPE.LABEL')"
              :placeholder="t('ME.BANK.ADD_BANK.ACCOUNT_TYPE.PLACEHOLDER')"
              @click="showAccountTypeSheet = true"
            >
              <template #label>
                <span class="required">*</span>
                {{ t('ME.BANK.ADD_BANK.ACCOUNT_TYPE.LABEL') }}
              </template>
            </van-field>
          </div>

          <!-- 货币类型 -->
          <div class="input-wrapper">
            <van-field
              :model-value="displayCurrency"
              :is-link="isCurrencyClickable"
              readonly
              :label="t('ME.BANK.ADD_BANK.CURRENCY.LABEL')"
              :placeholder="t('ME.BANK.ADD_BANK.CURRENCY.PLACEHOLDER')"
              :class="{ disabled: formData.type === ACCOUNT_TYPE.DIGITAL_CURRENCY }"
              @click="isCurrencyClickable && (showCurrencySheet = true)"
            >
              <template #label>
                <span class="required">*</span>
                {{ t('ME.BANK.ADD_BANK.CURRENCY.LABEL') }}
              </template>
            </van-field>
          </div>

          <!-- 银行账户类型 - 仅墨西哥货币类型显示 -->
          <div v-if="formData.currency === 17" class="input-wrapper">
            <van-field
              :model-value="displayBankAccountType"
              is-link
              readonly
              :placeholder="t('ME.BANK.ADD_BANK.BANK_ACCOUNT_TYPE.PLACEHOLDER')"
              :error="!!accountTypeError"
              :error-message="accountTypeError"
              @click="showBankAccountTypeSheet = true"
              @focus="accountTypeError = ''"
            >
              <template #label>
                <span class="required">*</span>
                {{ t('ME.BANK.ADD_BANK.BANK_ACCOUNT_TYPE.LABEL') }}
              </template>
            </van-field>
          </div>

          <!-- 数字货币地址 -->
          <div
            v-if="formData.type === ACCOUNT_TYPE.DIGITAL_CURRENCY"
            class="input-wrapper textarea-wrapper"
          >
            <div class="label-row">
              <span class="required">*</span>
              <span class="label-text">{{
                t('ME.BANK.ADD_BANK.DIGITAL_CURRENCY_ADDRESS.LABEL')
              }}</span>
            </div>
            <div class="textarea-container">
              <textarea
                v-model="formData.usdtUrl"
                class="custom-textarea"
                :placeholder="t('ME.BANK.ADD_BANK.DIGITAL_CURRENCY_ADDRESS.PLACEHOLDER')"
                rows="4"
              />
              <div v-if="usdtUrlError" class="error-message">{{ usdtUrlError }}</div>
            </div>
          </div>

          <!-- 银行卡相关字段 -->
          <template v-if="formData.type === ACCOUNT_TYPE.BANK_CARD">
            <!-- 银行名称 -->
            <div v-if="showBankNameField" class="input-wrapper">
              <van-field
                v-model="formData.bankName"
                readonly
                is-link
                :placeholder="t('ME.BANK.ADD_BANK.BANK_NAME.PLACEHOLDER')"
                :error="!!bankNameError"
                :error-message="bankNameError"
                @click="showBankNameSheet = true"
                @focus="bankNameError = ''"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.BANK.ADD_BANK.BANK_NAME.LABEL') }}
                </template>
              </van-field>
            </div>

            <!-- 账户名称 - 肯尼亚和埃及货币类型不显示 -->
            <div v-if="formData.currency !== 12 && formData.currency !== 14" class="input-wrapper">
              <van-field
                v-model="formData.accountName"
                :placeholder="t('ME.BANK.ADD_BANK.ACCOUNT_NAME.PLACEHOLDER')"
                :error="!!accountNameError"
                :error-message="accountNameError"
                @focus="accountNameError = ''"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.BANK.ADD_BANK.ACCOUNT_NAME.LABEL') }}
                </template>
              </van-field>
            </div>

            <!-- 账号 - 肯尼亚、埃及和加纳货币类型不显示 -->
            <div
              v-if="
                formData.currency !== 12 && formData.currency !== 14 && formData.currency !== 18
              "
              class="input-wrapper"
            >
              <van-field
                v-model="formData.accountNo"
                :placeholder="t('ME.BANK.ADD_BANK.ACCOUNT_NUMBER.PLACEHOLDER')"
                :error="!!accountNoError"
                :error-message="accountNoError"
                @focus="accountNoError = ''"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.BANK.ADD_BANK.ACCOUNT_NUMBER.LABEL') }}
                </template>
              </van-field>
            </div>

            <!-- IFSC -->
            <div v-if="showIfscField" class="input-wrapper">
              <van-field
                v-model="formData.ifsc"
                :placeholder="t('ME.BANK.ADD_BANK.IFSC.PLACEHOLDER')"
                :error="!!ifscError"
                :error-message="ifscError"
                @focus="ifscError = ''"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.BANK.ADD_BANK.IFSC.LABEL') }}
                </template>
              </van-field>
            </div>

            <!-- 城市输入框 - 仅泰铢货币类型显示 -->
            <div v-if="formData.currency === 11" class="input-wrapper">
              <van-field
                v-model="formData.city"
                :placeholder="t('ME.BANK.ADD_BANK.CITY.PLACEHOLDER')"
                :error="!!cityError"
                :error-message="cityError"
                @focus="cityError = ''"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.BANK.ADD_BANK.CITY.LABEL') }}
                </template>
              </van-field>
            </div>

            <!-- Mobile输入框 - 仅肯尼亚、埃及和加纳货币类型显示 -->
            <div
              v-if="
                formData.currency === 12 || formData.currency === 14 || formData.currency === 18
              "
              class="input-wrapper mobile-wrapper"
            >
              <van-field
                v-model="formData.mobile"
                :placeholder="t('ME.BANK.ADD_BANK.MOBILE.PLACEHOLDER')"
                @input="validateMobileFormat"
                @focus="mobileError = ''"
              >
                <template #label>
                  <span class="required">*</span>
                  Mobile
                </template>
              </van-field>
              <div v-if="mobileFormatError" class="mobile-format-error">
                {{ mobileFormatError }}
              </div>
            </div>
          </template>
        </div>
      </div>
      <!-- 保存按钮 -->
      <van-button
        block
        class="save-btn"
        :loading="saveLoading"
        :disabled="!canSubmit || saveLoading"
        @click="handleSave"
      >
        {{ t('ME.BANK.ADD_BANK.SAVE') }}
      </van-button>
    </sub-page-layout>

    <!-- 账户类型选择器 -->
    <bottom-action-sheet
      v-model="showAccountTypeSheet"
      :title="t('ME.BANK.ADD_BANK.ACCOUNT_TYPE.LABEL')"
      :options="accountTypeActions"
      :selected-value="formData.type"
      @select="handleSelectAccountType"
    />

    <!-- 货币类型选择器 -->
    <bottom-action-sheet
      v-model="showCurrencySheet"
      :title="t('ME.BANK.ADD_BANK.CURRENCY.LABEL')"
      :options="currencyOptions"
      :selected-value="formData.currency"
      @select="handleSelectCurrency"
    />

    <!-- 银行名称选择器 -->
    <bottom-action-sheet
      v-model="showBankNameSheet"
      :title="t('ME.BANK.ADD_BANK.BANK_NAME.LABEL')"
      :options="bankNameOptions"
      :selected-value="formData.bankName"
      @select="handleSelectBankName"
    />

    <!-- 银行账户类型选择器 - 墨西哥专用 -->
    <bottom-action-sheet
      v-model="showBankAccountTypeSheet"
      :title="t('ME.BANK.ADD_BANK.BANK_ACCOUNT_TYPE.LABEL')"
      :options="bankAccountTypeOptions"
      :selected-value="formData.accountType"
      @select="handleSelectBankAccountType"
    />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onDeactivated } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import { ACCOUNT_TYPE, getAccountTypeText } from '@/constants/enums'
import { addBankAccountApi } from '@/server/api/add-bank-account'
import { getCurrencyTypeApi } from '@/server/api/get-currency-type'
import { useBankNameListStore } from '@/stores/bank-name-list'
import { _isNothing } from '@/utils'
import { useAppsFlyerStore } from '@/stores/appsFlyer'

const router = useRouter()
const bankNameListStore = useBankNameListStore()
const saveLoading = ref(false)
const showAccountTypeSheet = ref(false)
const showCurrencySheet = ref(false)
const showBankNameSheet = ref(false)
const showBankAccountTypeSheet = ref(false)
const appsFlyerStore = useAppsFlyerStore()
const { t } = useI18n()

// 货币类型列表
const currencyList = ref([])

// 获取货币类型
const fetchCurrencyTypes = async () => {
  try {
    const response = await getCurrencyTypeApi()
    currencyList.value = response.data || []
  } catch (error) {
    showToast(t('ME.BANK.MESSAGES.ERROR.GET_CURRENCY_FAILED'))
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

// 表单数据
const formData = reactive({
  type: '',
  currency: '',
  bankName: '',
  bankCode: '',
  accountNo: '',
  accountName: '',
  usdtUrl: '',
  ifsc: '',
  city: '',
  mobile: '',
  accountType: '' // 银行账户类型 - 墨西哥专用
})

// 错误信息
const bankNameError = ref('')
const accountNoError = ref('')
const accountNameError = ref('')
const usdtUrlError = ref('')
const ifscError = ref('')
const cityError = ref('')
const mobileError = ref('')
const mobileFormatError = ref('')
const accountTypeError = ref('')

// 账户类型选项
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

// 选择账户类型
const handleSelectAccountType = async action => {
  const oldType = formData.type
  formData.type = action.value

  // 如果选择数字货币，自动设置货币为USDT
  if (action.value === ACCOUNT_TYPE.DIGITAL_CURRENCY) {
    formData.currency = 0
  }
  // 如果选择银行卡，且之前选择的货币是USDT，清空货币选择
  else if (action.value === ACCOUNT_TYPE.BANK_CARD && formData.currency === 0) {
    formData.currency = ''
  }
  // 如果从未选择状态切换到银行卡，且已选择了USDT，清空货币选择
  else if (!oldType && action.value === ACCOUNT_TYPE.BANK_CARD && formData.currency === 0) {
    formData.currency = ''
  }
  // 如果选择银行卡，且已经选择了有效的货币类型，获取银行列表
  else if (action.value === ACCOUNT_TYPE.BANK_CARD && !_isNothing(formData.currency)) {
    try {
      await bankNameListStore.fetchBankNameList({ currency: formData.currency })
    } catch (error) {
      showToast(t('ME.BANK.MESSAGES.ERROR.GET_BANK_NAME_FAILED'))
    }
  }

  showAccountTypeSheet.value = false
}

// 选择货币
const handleSelectCurrency = async action => {
  formData.currency = action.value
  showCurrencySheet.value = false

  // 如果是银行卡类型，获取对应的银行列表
  if (formData.type === ACCOUNT_TYPE.BANK_CARD) {
    try {
      await bankNameListStore.fetchBankNameList({ currency: action.value })
    } catch (error) {
      showToast(t('ME.BANK.MESSAGES.ERROR.GET_BANK_NAME_FAILED'))
    }
  }
}

// 银行名称列表选项
const bankNameOptions = computed(() => {
  return bankNameListStore.bankNameList.map(item => ({
    label: formData.currency === 11 ? `${item.bankName} (${item.bankCode})` : item.bankName,
    value: item.bankName
  }))
})

// 选择银行名称
const handleSelectBankName = action => {
  formData.bankName = action.value

  // 根据选择的银行名称找到对应的银行代码
  const selectedBank = bankNameListStore.bankNameList.find(item => item.bankName === action.value)
  if (selectedBank) {
    formData.bankCode = selectedBank.bankCode
  }

  showBankNameSheet.value = false
}

// 银行账户类型选项 - 墨西哥专用
const bankAccountTypeOptions = [
  { label: 'DebitCard', value: 1 },
  { label: 'CLABE', value: 2 }
]

// 选择银行账户类型
const handleSelectBankAccountType = action => {
  formData.accountType = action.value
  showBankAccountTypeSheet.value = false
}

// 是否可以提交
const canSubmit = computed(() => {
  if (_isNothing(formData.type) || _isNothing(formData.currency)) return false

  if (formData.type === ACCOUNT_TYPE.DIGITAL_CURRENCY) {
    return !!formData.usdtUrl
  }

  if (formData.type === ACCOUNT_TYPE.BANK_CARD) {
    // 当货币类型为 INR 时，不需要验证 bankName
    if (formData.currency === 2) {
      return !!(formData.accountNo && formData.accountName && formData.ifsc)
    }
    // 当货币类型为 THB 时，需要验证城市
    if (formData.currency === 11) {
      return !!(formData.bankName && formData.accountNo && formData.accountName && formData.city)
    }
    // 当货币类型为 KES 或 EGP 时，只需要验证 mobile
    if (formData.currency === 12 || formData.currency === 14) {
      return !!formData.mobile && !mobileFormatError.value
    }
    // 当货币类型为 GHS 时，需要验证 bankName、accountName 和 mobile
    if (formData.currency === 18) {
      return !!(
        formData.bankName &&
        formData.accountName &&
        formData.mobile &&
        !mobileFormatError.value
      )
    }
    // 当货币类型为 MXN 时，需要验证银行账户类型
    if (formData.currency === 17) {
      return !!(
        formData.bankName &&
        formData.accountNo &&
        formData.accountName &&
        formData.accountType
      )
    }
    return !!(formData.bankName && formData.accountNo && formData.accountName)
  }

  return false
})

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

// 重命名计算属性
const displayAccountType = computed(() => getAccountTypeText(formData.type))

// 显示的银行账户类型文本 - 墨西哥专用
const displayBankAccountType = computed(() => {
  const selected = bankAccountTypeOptions.find(option => option.value === formData.accountType)
  return selected ? selected.label : ''
})

onMounted(() => {
  fetchCurrencyTypes()
})

// 验证表单
const validateForm = () => {
  let isValid = true

  if (formData.type === ACCOUNT_TYPE.DIGITAL_CURRENCY) {
    if (!formData.usdtUrl) {
      usdtUrlError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
        field: t('ME.BANK.ADD_BANK.DIGITAL_CURRENCY_ADDRESS.LABEL')
      })
      isValid = false
    }
  } else if (formData.type === ACCOUNT_TYPE.BANK_CARD) {
    // 当货币类型为 KES 或 EGP 时，只验证 mobile
    if (formData.currency === 12 || formData.currency === 14) {
      if (!formData.mobile) {
        mobileError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
          field: 'Mobile'
        })
        isValid = false
      } else {
        // 验证格式
        validateMobileFormat()
        if (mobileFormatError.value) {
          isValid = false
        }
      }
    } else if (formData.currency === 18) {
      // 当货币类型为 GHS 时，验证 bankName、accountName 和 mobile
      if (!formData.bankName) {
        bankNameError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
          field: t('ME.BANK.ADD_BANK.BANK_NAME.LABEL')
        })
        isValid = false
      }
      if (!formData.accountName) {
        accountNameError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
          field: t('ME.BANK.ADD_BANK.ACCOUNT_NAME.LABEL')
        })
        isValid = false
      }
      if (!formData.mobile) {
        mobileError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
          field: 'Mobile'
        })
        isValid = false
      } else {
        // 验证格式
        validateMobileFormat()
        if (mobileFormatError.value) {
          isValid = false
        }
      }
    } else {
      // 当货币类型不为 INR、KES、EGP 和 GHS 时，验证银行名称
      if (
        formData.currency !== 2 &&
        formData.currency !== 12 &&
        formData.currency !== 14 &&
        formData.currency !== 18 &&
        !formData.bankName
      ) {
        bankNameError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
          field: t('ME.BANK.ADD_BANK.BANK_NAME.LABEL')
        })
        isValid = false
      }
      if (!formData.accountNo) {
        accountNoError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
          field: t('ME.BANK.ADD_BANK.ACCOUNT_NUMBER.LABEL')
        })
        isValid = false
      }
      if (!formData.accountName) {
        accountNameError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
          field: t('ME.BANK.ADD_BANK.ACCOUNT_NAME.LABEL')
        })
        isValid = false
      }
      // 当货币类型为 INR 时，验证 IFSC
      if (formData.currency === 2 && !formData.ifsc) {
        ifscError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
          field: t('ME.BANK.ADD_BANK.IFSC.LABEL')
        })
        isValid = false
      }
      // 当货币类型为 THB 时，验证城市
      if (formData.currency === 11 && !formData.city) {
        cityError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
          field: t('ME.BANK.ADD_BANK.CITY.LABEL')
        })
        isValid = false
      }
      // 当货币类型为 MXN 时，验证银行账户类型
      if (formData.currency === 17 && !formData.accountType) {
        accountTypeError.value = t('ME.BANK.MESSAGES.ERROR.REQUIRED_FIELD', {
          field: t('ME.BANK.ADD_BANK.BANK_ACCOUNT_TYPE.LABEL')
        })
        isValid = false
      }
    }
  }

  return isValid
}

// 保存
const handleSave = async () => {
  if (!validateForm()) return
  if (saveLoading.value) return

  try {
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
        submitData.accountNo = formData.mobile
      } else if (formData.currency === 18) {
        // 当货币类型为 GHS 时，添加银行名称、银行代码、账户名称，将 mobile 传给 accountNo
        submitData.bankName = formData.bankName
        submitData.bankCode = formData.bankCode
        submitData.accountName = formData.accountName
        submitData.accountNo = formData.mobile
      } else {
        // 当货币类型不为 INR、KES、EGP 和 GHS 时，添加银行名称和银行代码
        if (
          formData.currency !== 2 &&
          formData.currency !== 12 &&
          formData.currency !== 14 &&
          formData.currency !== 18
        ) {
          submitData.bankName = formData.bankName
          submitData.bankCode = formData.bankCode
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
    showToast(t('ME.BANK.MESSAGES.SUCCESS.BANK_ADDED'))
    router.back()
  } catch (error) {
    showToast(error.message || t('ME.BANK.MESSAGES.ERROR.ADD_FAILED'))
  } finally {
    saveLoading.value = false
  }
}

// 显示的货币文本
const displayCurrency = computed(() => {
  const selectedCurrency = currencyList.value?.find(item => item.currency === formData.currency)
  return selectedCurrency?.currencyName || ''
})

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

// 货币类型字段是否可点击
const isCurrencyClickable = computed(() => {
  return !formData.type || formData.type === ACCOUNT_TYPE.BANK_CARD
})

// 重置表单数据
const resetForm = () => {
  // 重置表单数据
  Object.assign(formData, {
    type: '',
    currency: '',
    bankName: '',
    bankCode: '',
    accountNo: '',
    accountName: '',
    usdtUrl: '',
    ifsc: '',
    city: '',
    mobile: '',
    accountType: ''
  })

  // 重置错误信息
  bankNameError.value = ''
  accountNoError.value = ''
  accountNameError.value = ''
  usdtUrlError.value = ''
  ifscError.value = ''
  cityError.value = ''
  mobileError.value = ''
  mobileFormatError.value = ''
  accountTypeError.value = ''

  // 重置其他状态
  showAccountTypeSheet.value = false
  showCurrencySheet.value = false
  showBankNameSheet.value = false
  showBankAccountTypeSheet.value = false
  saveLoading.value = false
}

// 组件失活时清除数据
onDeactivated(() => {
  resetForm()
})
</script>

<style lang="scss" scoped>
.add-bank {
  height: 100%;

  :deep(.add-bank-content-container) {
    height: calc(100% - 104px);
    margin: 10px 20px 0;
    padding: 20px 10px;
    border-radius: 12px;
    background: $bg-dark-4;

    // background: url('@images/pic_bg_personal-center.png') 100% no-repeat;
    // background-size: 100% 100%;

    .form-wrapper {
      .input-wrapper {
        margin-bottom: 12px;

        .van-field {
          height: auto;
          min-height: 40px;
          padding: 8px 16px;
          background: rgb(255 255 255 / 10%);
          border-radius: 8px;

          .required {
            color: $primary-color;
            margin-right: 4px;
          }

          .van-field__label {
            width: auto;
            margin-right: 10px;
            color: $text-white-0;
            font-size: 14px;
          }

          .van-field__value {
            flex: 1;

            .van-field__body {
              height: 100%;

              .van-field__control {
                height: 100%;
                padding: 0;
                color: $text-white-0;
                font-family: $font-family-bold;
                font-size: 14px;
                text-align: right;
                min-height: 24px;
                resize: none;
                line-height: 1.5;

                &::placeholder {
                  color: $text-gray-2;
                  font-family: $font-family-normal;
                  text-align: right;
                }

                &--textarea {
                  text-align: left;
                }
              }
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

          &.disabled {
            opacity: 0.6;
            pointer-events: none;
          }
        }

        &.textarea-wrapper {
          .label-row {
            display: flex;
            align-items: center;
            margin-bottom: 8px;

            .required {
              color: $primary-color;
              margin-right: 4px;
              font-size: 14px;
            }

            .label-text {
              color: $text-white-0;
              font-size: 14px;
            }
          }

          .textarea-container {
            position: relative;
            padding: 12px;
            background: rgb(255 255 255 / 10%);
            border-radius: 8px;

            .custom-textarea {
              width: 100%;
              min-height: 120px;
              background: transparent;
              border: none;
              color: $text-white-0;
              font-size: 14px;
              line-height: 1.5;
              resize: none;
              outline: none;

              &::placeholder {
                color: $text-gray-2;
                font-family: $font-family-normal;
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

        &.mobile-wrapper {
          .mobile-hint {
            margin-top: 8px;
            color: $text-gray-2;
            font-size: 12px;
            line-height: 1.4;
            padding-left: 16px;
          }

          .mobile-format-error {
            margin-top: 4px;
            color: #ff9500;
            font-size: 12px;
            line-height: 1.4;
            padding-left: 16px;
          }
        }
      }
    }
  }

  .save-btn {
    width: calc(100% - 40px);
    height: 44px;
    margin: 25px 20px;
    background: $primary-color;
    color: $text-white-0;
    font-size: 18px;
    border: none;
    border-radius: 10px;
  }
}
</style>
