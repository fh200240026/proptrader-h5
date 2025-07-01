<template>
  <div class="information">
    <sub-page-layout :title="t('ME.INFORMATION.TITLE')">
      <div class="information-content-container" v-loading="fetchInfoLoading">
        <!-- 基本信息 -->
        <div class="info-section" v-pseudo-class:before="'gradient-bg-header'">
          <h2 class="section-title">{{ t('ME.INFORMATION.BASIC_INFORMATION') }}</h2>
          <div class="form-wrapper">
            <!-- 姓名 -->
            <div class="input-wrapper">
              <van-field
                v-model="formData.firstName"
                :placeholder="t('ME.INFORMATION.FIRST_NAME')"
                :error="!!firstNameError"
                :error-message="firstNameError"
                @focus="firstNameError = ''"
                :readonly="!showSaveButton"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.INFORMATION.FIRST_NAME') }}
                </template>
              </van-field>
            </div>

            <div class="input-wrapper">
              <van-field
                v-model="formData.lastName"
                :placeholder="t('ME.INFORMATION.LAST_NAME')"
                :error="!!lastNameError"
                :error-message="lastNameError"
                @focus="lastNameError = ''"
                :readonly="!showSaveButton"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.INFORMATION.LAST_NAME') }}
                </template>
              </van-field>
            </div>

            <!-- 性别 -->
            <div class="input-wrapper">
              <van-field
                readonly
                clickable
                v-model="formData.gender"
                :placeholder="t('ME.INFORMATION.GENDER')"
                :error="!!genderError"
                :error-message="genderError"
                @click="showSaveButton && (showGenderPicker = true)"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.INFORMATION.GENDER') }}
                </template>
                <template #right-icon>
                  <van-icon v-if="showSaveButton" name="arrow-down" color="#fff" size="14" />
                </template>
              </van-field>
            </div>

            <!-- 生日 -->
            <div class="input-wrapper">
              <van-field
                readonly
                clickable
                v-model="formData.birthDay"
                :placeholder="t('ME.INFORMATION.BIRTH_DAY')"
                :error="!!birthDayError"
                :error-message="birthDayError"
                @click="showSaveButton && (showDatePicker = true)"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.INFORMATION.BIRTH_DAY') }}
                </template>
                <template #right-icon>
                  <van-icon v-if="showSaveButton" name="arrow-down" color="#fff" size="14" />
                </template>
              </van-field>
            </div>

            <!-- 国籍 -->
            <div class="input-wrapper">
              <van-field
                readonly
                clickable
                v-model="formData.nationality"
                :placeholder="t('ME.INFORMATION.NATIONALITY')"
                :error="!!nationalityError"
                :error-message="nationalityError"
                @click="showSaveButton && (showNationalityPicker = true)"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.INFORMATION.NATIONALITY') }}
                  <!-- <img
                    class="icon-detail"
                    src="@/assets/images/icon_xiangqing@2x.png"
                    @click.stop="handleNationalityInfoClick"
                  /> -->
                </template>
                <template #right-icon>
                  <van-icon v-if="showSaveButton" name="arrow-down" color="#fff" size="14" />
                </template>
              </van-field>
            </div>

            <!-- 区号 -->
            <div class="input-wrapper">
              <van-field
                readonly
                clickable
                v-model="formData.areaCodeDisplay"
                :placeholder="t('ME.INFORMATION.AREA_CODE')"
                :error="!!areaCodeError"
                :error-message="areaCodeError"
                @click="showSaveButton && (showAreaCodePicker = true)"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.INFORMATION.AREA_CODE') }}
                </template>
                <template #right-icon>
                  <van-icon v-if="showSaveButton" name="arrow-down" color="#fff" size="14" />
                </template>
              </van-field>
            </div>

            <!-- 手机号 -->
            <div class="input-wrapper">
              <van-field
                v-model="formData.phoneNumber"
                :placeholder="t('ME.INFORMATION.PHONE_NUMBER')"
                :error="!!phoneNumberError"
                :error-message="phoneNumberError"
                @focus="phoneNumberError = ''"
                :readonly="!showSaveButton"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.INFORMATION.PHONE_NUMBER') }}
                </template>
              </van-field>
            </div>
          </div>
        </div>

        <!-- 证件信息 -->
        <div class="info-section" v-pseudo-class:before="'gradient-bg-header'">
          <h2 class="section-title">{{ t('ME.INFORMATION.ID_INFORMATION') }}</h2>
          <div class="form-wrapper">
            <!-- 证件类型 -->
            <div class="input-wrapper">
              <van-field
                readonly
                clickable
                v-model="formData.cardType"
                :placeholder="t('ME.INFORMATION.CARD_TYPE')"
                :error="!!cardTypeError"
                :error-message="cardTypeError"
                @click="showSaveButton && (showCardTypePicker = true)"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.INFORMATION.CARD_TYPE') }}
                </template>
                <template #right-icon>
                  <van-icon v-if="showSaveButton" name="arrow-down" color="#fff" size="14" />
                </template>
              </van-field>
            </div>

            <!-- 证件号码 -->
            <div class="input-wrapper">
              <van-field
                v-model="formData.idNumber"
                :placeholder="t('ME.INFORMATION.ID_NUMBER')"
                :error="!!idNumberError"
                :error-message="idNumberError"
                @focus="idNumberError = ''"
                :readonly="!showSaveButton"
              >
                <template #label>
                  <span class="required">*</span>
                  {{ t('ME.INFORMATION.ID_NUMBER') }}
                </template>
              </van-field>
            </div>

            <!-- 证件照片 -->
            <div class="upload-wrapper">
              <div class="upload-item">
                <span class="required">*</span>
                <span class="upload-label">{{ t('ME.INFORMATION.FRONT_IMAGE') }}</span>
                <div
                  class="upload-area"
                  :class="{ error: frontImageError }"
                  v-upload="{
                    fileTypeLimit: ['jpg', 'jpeg', 'png', 'webp'],
                    disabled: !showSaveButton,
                    callback: handleFrontImageUploaded
                  }"
                >
                  <div class="content-wrapper">
                    <img v-if="formData.frontImage" :src="formData.frontImage" alt="front" />
                    <div v-else class="placeholder">{{ t('ME.INFORMATION.FRONT_IMAGE') }}</div>
                  </div>
                </div>
                <div v-if="frontImageError" class="error-message">{{ frontImageError }}</div>
              </div>

              <div class="upload-item">
                <span class="required">*</span>
                <span class="upload-label">{{ t('ME.INFORMATION.REVERSE_IMAGE') }}</span>
                <div
                  class="upload-area"
                  :class="{ error: reverseImageError }"
                  v-upload="{
                    fileTypeLimit: ['jpg', 'jpeg', 'png', 'webp'],
                    disabled: !showSaveButton,
                    callback: handleReverseImageUploaded,
                    maxSize: 20 * 1024 * 1024
                  }"
                >
                  <div class="content-wrapper">
                    <img v-if="formData.reverseImage" :src="formData.reverseImage" alt="reverse" />
                    <div v-else class="placeholder">{{ t('ME.INFORMATION.REVERSE_IMAGE') }}</div>
                  </div>
                </div>
                <div v-if="reverseImageError" class="error-message">{{ reverseImageError }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 保存按钮 -->
        <van-button
          v-if="showSaveButton"
          block
          class="save-btn"
          :loading="saveLoading"
          :disabled="!canSubmit || saveLoading"
          @click="handleSave"
        >
          {{ t('ME.INFORMATION.SAVE') }}
        </van-button>
      </div>
    </sub-page-layout>

    <!-- 选择器组件 -->
    <single-picker
      v-model="showGenderPicker"
      :columns="genderColumns"
      :title="t('ME.INFORMATION.GENDER')"
      @confirm="onGenderConfirm"
    />

    <DatePicker
      v-model="showDatePicker"
      :min-date="minDate"
      :max-date="maxDate"
      :title="t('ME.INFORMATION.BIRTH_DAY')"
      @confirm="onDateConfirm"
    />

    <single-picker
      v-model="showAreaCodePicker"
      :columns="areaCodeColumns"
      :title="t('ME.INFORMATION.AREA_CODE')"
      @confirm="onAreaCodeConfirm"
    />

    <single-picker
      v-model="showCardTypePicker"
      :columns="cardTypeColumns"
      :title="t('ME.INFORMATION.CARD_TYPE')"
      @confirm="onCardTypeConfirm"
    />

    <CountryPicker
      v-model="showNationalityPicker"
      :columns="countries"
      @confirm="onNationalityConfirm"
    />

    <!-- 国籍提示弹窗 -->
    <info-dialog
      v-model="showNationalityInfoDialog"
      :title="t('ME.INFORMATION.NATIONALITY')"
      :message="t('ME.INFORMATION.MESSAGES.NATIONALITY_RESTRICTION')"
      type="short"
      :height="238"
    />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { _isNothing } from '@/utils'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import CountryPicker from '@/components/common/CountryPicker.vue'
import DatePicker from '@/components/common/DatePicker.vue'
import SinglePicker from '@/components/common/SinglePicker.vue'
import { useI18n } from 'vue-i18n'
import {
  CARD_TYPE,
  GENDER,
  getCardTypeText,
  getCardTypeOptions,
  getGenderText,
  getGenderOptions,
  INFO_COMPLETE_PROGRESS
} from '@/constants/enums'
import { useBaseInfoStore } from '@/stores/base-info'
import { useCountryListStore } from '@/stores/country-list'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import InfoDialog from '@/components/common/InfoDialog.vue'

const router = useRouter()
const baseInfoStore = useBaseInfoStore()
const countryListStore = useCountryListStore()
const currentUserInfoStore = useCurrentUserInfoStore()
const saveLoading = ref(false)
const fetchInfoLoading = ref(false)
const { t } = useI18n()

// 表单错误提示
const firstNameError = ref('')
const lastNameError = ref('')
const genderError = ref('')
const birthDayError = ref('')
const nationalityError = ref('')
const areaCodeError = ref('')
const phoneNumberError = ref('')
const cardTypeError = ref('')
const idNumberError = ref('')
const frontImageError = ref('')
const reverseImageError = ref('')

// 选择器显示状态
const showGenderPicker = ref(false)
const showDatePicker = ref(false)
const showNationalityPicker = ref(false)
const showAreaCodePicker = ref(false)
const showCardTypePicker = ref(false)

// 选择器数据
const genderColumns = [
  { text: getGenderText(GENDER.MALE), value: GENDER.MALE },
  { text: getGenderText(GENDER.FEMALE), value: GENDER.FEMALE }
]

const minDate = new Date(1900, 0, 1)
const maxDate = new Date()
const areaCodeColumns = ref([])
const cardTypeColumns = [
  { text: getCardTypeText(CARD_TYPE.ID_CARD), value: CARD_TYPE.ID_CARD },
  { text: getCardTypeText(CARD_TYPE.PASSPORT), value: CARD_TYPE.PASSPORT }
]

// 表单数据
const formData = reactive({
  firstName: '',
  lastName: '',
  gender: '',
  genderValue: null,
  birthDay: '',
  nationality: '',
  nationalityCountryId: '',
  areaCode: '',
  areaCodeDisplay: '',
  phoneNumber: '',
  cardType: '',
  cardTypeValue: null,
  idNumber: '',
  frontImage: '',
  reverseImage: ''
})

// 国家选择器数据
const countries = ref([])

// 获取国家列表
const fetchCountries = async () => {
  try {
    countries.value = await countryListStore.fetchCountryListOptions()
  } catch (error) {
    console.error('Failed to fetch countries:', error)
  }
}

// 获取并填充个人信息
const fetchAndFillBaseInfo = async () => {
  fetchInfoLoading.value = true
  try {
    const baseInfo = await baseInfoStore.fetchBaseInfo()
    if (baseInfo) {
      formData.firstName = baseInfo.firstName || ''
      formData.lastName = baseInfo.lastName || ''
      formData.gender = getGenderText(baseInfo.sex)
      formData.genderValue = baseInfo.sex
      formData.birthDay = baseInfo.birthday || ''
      formData.nationality = baseInfo.nationalityCountry || ''
      formData.nationalityCountryId = baseInfo.nationalityCountryId || ''
      formData.areaCode = baseInfo.phoneNumberCode || ''
      formData.areaCodeDisplay = baseInfo.phoneNumberCode || ''
      formData.phoneNumber = baseInfo.phone || ''
      formData.cardType = getCardTypeText(baseInfo.type)
      formData.cardTypeValue = baseInfo.type
      formData.idNumber = baseInfo.idCard || ''
      formData.frontImage = baseInfo.frontUrl || ''
      formData.reverseImage = baseInfo.reverseUrl || ''
    }
  } catch (error) {
    console.error('Failed to fetch base info:', error)
    showToast(t('ME.INFORMATION.MESSAGES.ERROR.FETCH_FAILED'))
  } finally {
    fetchInfoLoading.value = false
  }
}

// 组件挂载时获取个人信息
onMounted(() => {
  fetchAndFillBaseInfo()
  fetchCountries()
  fetchAreaCodes()
})

// 是否可提交
const canSubmit = computed(() => {
  return (
    !_isNothing(formData.firstName) &&
    !_isNothing(formData.lastName) &&
    !_isNothing(formData.genderValue) &&
    !_isNothing(formData.birthDay) &&
    !_isNothing(formData.nationality) &&
    !_isNothing(formData.areaCode) &&
    !_isNothing(formData.phoneNumber) &&
    !_isNothing(formData.cardTypeValue) &&
    !_isNothing(formData.idNumber) &&
    !_isNothing(formData.frontImage) &&
    !_isNothing(formData.reverseImage)
  )
})

// 选择器确认事件
const onGenderConfirm = value => {
  formData.gender = getGenderText(value)
  formData.genderValue = value
  genderError.value = ''
}

const onDateConfirm = value => {
  console.log('value: ', value)
  formData.birthDay = value
  birthDayError.value = ''
}

const onNationalityConfirm = (value, index) => {
  // value是直接传递的国家对象
  const selectedCountry = value
  if (selectedCountry) {
    formData.nationality = selectedCountry.text
    formData.nationalityCountryId = selectedCountry.value
    console.log('formData: ', formData)
    nationalityError.value = ''
  }
}

const onAreaCodeConfirm = value => {
  console.log('value: ', value)
  const selectedArea = areaCodeColumns.value.find(item => item.value === value)
  if (selectedArea) {
    formData.areaCode = selectedArea.value
    formData.areaCodeDisplay = selectedArea.text
    areaCodeError.value = ''
  }
}

const onCardTypeConfirm = value => {
  console.log('value: ', value)
  formData.cardType = getCardTypeText(value)
  formData.cardTypeValue = value
  cardTypeError.value = ''
}

// 处理图片上传成功
const handleFrontImageUploaded = imageUrl => {
  formData.frontImage = imageUrl
  frontImageError.value = ''
}

const handleReverseImageUploaded = imageUrl => {
  formData.reverseImage = imageUrl
  reverseImageError.value = ''
}

// 验证表单
const validateForm = () => {
  let isValid = true

  if (_isNothing(formData.firstName)) {
    firstNameError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.FIRST_NAME')
    isValid = false
  }

  if (_isNothing(formData.lastName)) {
    lastNameError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.LAST_NAME')
    isValid = false
  }

  if (_isNothing(formData.genderValue)) {
    genderError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.GENDER')
    isValid = false
  }

  if (_isNothing(formData.birthDay)) {
    birthDayError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.BIRTH_DAY')
    isValid = false
  }

  if (_isNothing(formData.nationality)) {
    nationalityError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.NATIONALITY')
    isValid = false
  }

  if (_isNothing(formData.areaCode)) {
    areaCodeError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.AREA_CODE')
    isValid = false
  }

  if (_isNothing(formData.phoneNumber)) {
    phoneNumberError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.PHONE_NUMBER')
    isValid = false
  }

  if (_isNothing(formData.cardTypeValue)) {
    cardTypeError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.CARD_TYPE')
    isValid = false
  }

  if (_isNothing(formData.idNumber)) {
    idNumberError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.ID_NUMBER')
    isValid = false
  }

  if (_isNothing(formData.frontImage)) {
    frontImageError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.FRONT_IMAGE')
    isValid = false
  }

  if (_isNothing(formData.reverseImage)) {
    reverseImageError.value = t('ME.INFORMATION.MESSAGES.ERROR.REQUIRED.REVERSE_IMAGE')
    isValid = false
  }

  return isValid
}

// 保存
const handleSave = async () => {
  if (!validateForm()) return
  if (saveLoading.value) return

  try {
    saveLoading.value = true
    const submitFormData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      sex: formData.genderValue,
      birthday: formData.birthDay,
      nationalityCountryId: formData.nationalityCountryId,
      phoneNumberCode: formData.areaCode,
      phone: formData.phoneNumber,
      type: formData.cardTypeValue,
      idCard: formData.idNumber,
      frontUrl: formData.frontImage,
      reverseUrl: formData.reverseImage
    }
    console.log('submitFormData: ', submitFormData)
    await baseInfoStore.updateBaseInfo(submitFormData)
    showToast(t('ME.INFORMATION.MESSAGES.SUCCESS.INFO_SAVED'))
    fetchAndFillBaseInfo()
  } catch (error) {
    showToast(error.message || t('ME.INFORMATION.MESSAGES.ERROR.SAVE_FAILED'))
  } finally {
    saveLoading.value = false
  }
}

// 获取区号列表
const fetchAreaCodes = async () => {
  try {
    const options = await countryListStore.fetchCountryListOptions()
    areaCodeColumns.value = options.map(item => ({
      text: item.dialCode,
      value: item.dialCode,
      countryName: item.text
    }))
  } catch (error) {
    console.error('Failed to fetch area codes:', error)
    showToast(t('ME.INFORMATION.MESSAGES.ERROR.FETCH_FAILED'))
  }
}

// 是否显示保存按钮
const showSaveButton = computed(() => {
  return currentUserInfoStore.userInfo?.infoCompleteProgress !== INFO_COMPLETE_PROGRESS.COMPLETED
})

// 国籍提示弹窗
const showNationalityInfoDialog = ref(false)

// 处理国籍信息图标点击
const handleNationalityInfoClick = () => {
  showNationalityInfoDialog.value = true
}

// 修改GENDER_OPTIONS的使用
const genderOptions = computed(() => getGenderOptions())

// 修改CARD_TYPE_OPTIONS的使用
const cardTypeOptions = computed(() => getCardTypeOptions())
</script>

<style lang="scss" scoped>
.information {
  height: 100%;

  .sub-page-layout {
    display: flex;
    flex-direction: column;
    height: 100%;

    :deep(.information-content-container) {
      margin: 10px 20px 25px;

      .info-section {
        margin-bottom: 25px;
        padding: 20px 10px;

        // background: url('@images/pic_bg_personal-center.png') 100% no-repeat;
        // background-size: 100% 100%;
        background: $bg-dark-4;
        border-radius: 12px;

        .section-title {
          margin: 0 6px 16px;
          color: $text-white-0;
          font-family: $font-family-bold;
          font-size: 18px;
        }

        .form-wrapper {
          .input-wrapper {
            margin-bottom: 12px;

            &:last-child {
              margin-bottom: 0;
            }

            .van-field {
              height: 40px;
              padding: 8px 16px;
              background: rgb(255 255 255 / 10%);
              border-radius: 8px;

              .required {
                color: $primary-color;
                margin-right: 4px;
              }

              .van-field__label {
                display: flex;
                align-items: center;
                width: auto;
                color: $text-white-0;
                font-size: 14px;
                margin-right: 10px;

                .icon-detail {
                  width: 13px;
                  height: 13px;
                  margin-left: 4px;
                  cursor: pointer;
                }
              }

              .van-field__value {
                flex: 1;

                .van-field__body {
                  height: 100%;

                  .van-field__control {
                    height: 100%;
                    color: $text-white-0;
                    font-family: $font-family-bold;
                    font-size: 14px;
                    text-align: right;

                    &::placeholder {
                      color: $text-gray-2;
                      font-family: $font-family-normal;
                      text-align: right;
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
            }
          }

          .upload-wrapper {
            display: flex;
            gap: 12px;
            margin-top: 20px;

            .upload-item {
              position: relative;
              flex: 1;

              .required {
                color: $primary-color;
                margin-right: 4px;
              }

              .upload-label {
                color: $text-white-0;
                font-size: 14px;
              }

              .upload-area {
                position: relative;
                height: 88px;
                padding: 4px;
                margin-top: 8px;
                border-radius: 8px;
                overflow: hidden;
                cursor: pointer;
                background: url('@images/bg_image@2x.png') 100% no-repeat;
                background-size: 100% 100%;

                &.error {
                  background: $error-color;
                }

                .content-wrapper {
                  width: 100%;
                  height: 100%;
                  border-radius: 8px;
                  overflow: hidden;

                  img {
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                  }

                  .placeholder {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100%;
                    color: $text-gray-2;
                    font-size: 12px;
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
        }
      }
    }

    .save-btn {
      height: 44px;
      margin: 25px 0 0;
      background: $primary-color;
      color: $text-white-0;
      font-size: 18px;
      border: none;
      border-radius: 8px;
    }
  }
}
</style>
