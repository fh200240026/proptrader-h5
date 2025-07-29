<template>
  <el-form
    id="kycForm"
    ref="form"
    :model="formData"
    :rules="rules"
    label-width="auto"
    label-position="top"
  >
    <el-row :gutter="20">
      <el-col :span="12">
        <el-form-item :label="$t('PC.VERIFY.accountOpening.firstName')" prop="firstName">
          <el-input v-model="formData.firstName" :maxlength="50" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item :label="$t('PC.VERIFY.accountOpening.lastName')" prop="firstName">
          <el-input v-model="formData.lastName" :maxlength="50" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item :label="$t('PC.VERIFY.accountOpening.gender')" prop="sex">
          <el-radio-group v-model="formData.sex">
            <el-radio :value="0">{{ $t('PC.VERIFY.accountOpening.man') }}</el-radio>
            <el-radio :value="1">{{ $t('PC.VERIFY.accountOpening.woman') }}</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item :label="$t('PC.VERIFY.accountOpening.birthday')" prop="birthday">
          <el-date-picker
            v-model="formData.birthday"
            style="width: 100%"
            type="date"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item :label="$t('PC.VERIFY.identification.type')" prop="type">
          <el-select v-model="formData.type" append-to="body">
            <el-option
              v-for="option in [
                { value: 0, text: $t('PC.VERIFY.identification.identification') },
                { value: 1, text: $t('PC.VERIFY.identification.passport') }
              ]"
              :key="option.value"
              :label="option.text"
              :value="option.value"
            />
          </el-select>
        </el-form-item>
      </el-col>

      <el-col :span="12">
        <el-form-item :label="$t('PC.VERIFY.identification.idNumber')" prop="idCard">
          <el-input v-model="formData.idCard" :maxlength="50" />
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter20>
      <el-col :span="12">
        <el-form-item :label="$t('PC.VERIFY.identification.frontUrl')" prop="frontUrl">
          <div
            class="upload-area"
            v-upload="{
              fileTypeLimit: ['jpg', 'jpeg', 'png', 'webp'],
              callback: handleFrontImageUploaded
            }"
          >
            <div class="content-wrapper">
              <img v-if="formData.frontUrl" :src="formData.frontUrl" alt="front" />
              <div v-else class="placeholder">{{ t('ME.INFORMATION.FRONT_IMAGE') }}</div>
            </div>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item :label="$t('PC.VERIFY.identification.reverseUrl')" prop="reverseUrl">
          <div
            class="upload-area"
            v-upload="{
              fileTypeLimit: ['jpg', 'jpeg', 'png', 'webp'],
              callback: handleReverseImageUploaded
            }"
          >
            <div class="content-wrapper">
              <img v-if="formData.reverseUrl" :src="formData.reverseUrl" alt="reverse" />
              <div v-else class="placeholder">{{ t('ME.INFORMATION.REVERSE_IMAGE') }}</div>
            </div>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script setup>
import { defineExpose } from 'vue'
import { t } from '@/plugins/i18n'
import { Warning } from '@element-plus/icons-vue'
import { useBaseInfoStore } from '@/stores/base-info'
import { useCountryListStore } from '@/stores/country-list'
import { onMounted } from 'vue'

const baseInfoStore = useBaseInfoStore()
const countryListStore = useCountryListStore()

const form = ref(null)

const formData = reactive({
  firstName: '',
  lastName: '',
  sex: null,
  birthday: null,
  type: null,
  idCard: null,
  frontUrl: null,
  reverseUrl: null
})

const rules = ref({
  firstName: [
    { required: true, message: t('PC.VERIFY.accountOpening.firstName'), trigger: 'blur' }
  ],
  lastName: [{ required: true, message: t('PC.VERIFY.accountOpening.lastName'), trigger: 'blur' }],
  sex: [{ required: true, message: t('PC.VERIFY.accountOpening.gender'), trigger: 'change' }],
  birthday: [
    { required: true, message: t('PC.VERIFY.accountOpening.birthday'), trigger: 'change' }
  ],
  nationalityCountryId: [
    { required: true, message: t('PC.VERIFY.accountOpening.nationality'), trigger: 'change' }
  ],
  phoneNumberCode: [
    { required: true, message: t('PC.VERIFY.accountOpening.areaCode'), trigger: 'change' }
  ],
  phone: [
    { required: true, message: t('PC.VERIFY.accountOpening.phoneNumber'), trigger: 'change' }
  ],
  type: [{ required: true, message: t('PC.VERIFY.identification.type'), trigger: 'change' }],
  idCard: [{ required: true, message: t('PC.VERIFY.identification.idNumber'), trigger: 'blur' }],
  frontUrl: [
    { required: true, message: t('PC.VERIFY.identification.frontUrl'), trigger: 'change' }
  ],
  reverseUrl: [
    { required: true, message: t('PC.VERIFY.identification.reverseUrl'), trigger: 'change' }
  ]
})

// 处理图片上传成功
const handleFrontImageUploaded = imageUrl => {
  formData.frontUrl = imageUrl
}

const handleReverseImageUploaded = imageUrl => {
  formData.reverseUrl = imageUrl
}

watch(
  () => baseInfoStore.baseInfo,
  val => {
    if (!val) return
    formData.firstName = baseInfoStore.baseInfo.firstName
    formData.lastName = baseInfoStore.baseInfo.lastName
    formData.sex = baseInfoStore.baseInfo.sex
    formData.birthday = baseInfoStore.baseInfo.birthday
    formData.type = baseInfoStore.baseInfo.type
    formData.idCard = baseInfoStore.baseInfo.idCard
    formData.frontUrl = baseInfoStore.baseInfo.frontUrl
    formData.reverseUrl = baseInfoStore.baseInfo.reverseUrl
  },
  { immediate: true }
)

const countryList = ref([])
const fetchAreaCodes = async () => {
  const options = await countryListStore.fetchCountryListOptions()
  countryList.value = options
}
fetchAreaCodes()

const handleCountryChange = () => {
  formData.phoneNumberCode = countryList.value.find(
    item => item.value === formData.nationalityCountryId
  ).dialCode
}

const validate = () => {
  return form.value.validate()
}

const getFormData = () => {
  return formData
}
defineExpose({ validate, getFormData })
</script>

<style lang="scss" scoped>
.upload-area {
  position: relative;
  width: 100px;
  height: 88px;
  padding: 4px;
  margin-top: 8px;
  border-radius: 13px;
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
    border-radius: 13px;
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
</style>
