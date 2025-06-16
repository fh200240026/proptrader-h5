<template>
  <el-form ref="form" :model="formData" :rules="rules" label-width="auto" label-position="top">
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
        <el-form-item prop="nationalityCountryId">
          <template #label>
            <span style="display: inline-flex; align-items: center">
              <span>{{ $t('PC.VERIFY.accountOpening.nationality') }}</span>
              <el-tooltip :content="$t('PC.VERIFY.accountOpening.nationalityTip')" placement="top">
                <el-icon style="margin-left: 5px; color: #e35728"><Warning /></el-icon>
              </el-tooltip>
            </span>
          </template>
          <el-select v-model="formData.nationalityCountryId" @change="handleCountryChange">
            <el-option
              v-for="option in countryList"
              :key="option.value"
              :label="option.text"
              :value="option.value"
            />
          </el-select>
        </el-form-item>
      </el-col>

      <el-col :span="12">
        <div :style="{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px' }">
          <el-form-item
            :label="$t('PC.VERIFY.accountOpening.areaCode')"
            prop="phoneNumberCode"
            style="width: 100px"
          >
            <el-input v-model="formData.phoneNumberCode" disabled :maxlength="50" />
          </el-form-item>
          <el-form-item
            :label="$t('PC.VERIFY.accountOpening.phoneNumber')"
            prop="phone"
            style="flex: 1"
          >
            <el-input v-model="formData.phone" />
          </el-form-item>
        </div>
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
  nationalityCountryId: null,
  phoneNumberCode: null,
  phone: null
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
  phone: [{ required: true, message: t('PC.VERIFY.accountOpening.phoneNumber'), trigger: 'change' }]
})

watch(
  () => baseInfoStore.baseInfo,
  val => {
    if (!val) return
    formData.firstName = baseInfoStore.baseInfo.firstName
    formData.lastName = baseInfoStore.baseInfo.lastName
    formData.sex = baseInfoStore.baseInfo.sex
    formData.birthday = baseInfoStore.baseInfo.birthday
    formData.nationalityCountryId = baseInfoStore.baseInfo.nationalityCountryId
    formData.phoneNumberCode = baseInfoStore.baseInfo.phoneNumberCode
    formData.phone = baseInfoStore.baseInfo.phone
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

<style lang="scss" scoped></style>
