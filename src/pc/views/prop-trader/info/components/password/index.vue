<template>
  <el-card class="password-item dark-card">
    <el-form
      ref="form"
      size="large"
      style="width: 500px"
      :model="formData"
      :rules="rules"
      label-width="auto"
      label-position="top"
      class="dark-form"
    >
      <el-form-item :label="t('ME.SECURITY_MANAGEMENT.OLD_PASSWORD')" prop="oldPassword">
        <el-input v-model="formData.oldPassword" type="password" show-password />
      </el-form-item>

      <el-form-item :label="t('ME.SECURITY_MANAGEMENT.NEW_PASSWORD')" prop="newPassword">
        <el-input v-model="formData.newPassword" type="password" show-password />
      </el-form-item>

      <el-form-item :label="t('ME.SECURITY_MANAGEMENT.CONFIRM_PASSWORD')" prop="confirmPassword">
        <el-input v-model="formData.confirmPassword" type="password" show-password />
      </el-form-item>
      <el-form-item :label="' '">
        <el-button @click="handleReset()">{{ $t('BUTTONS.RESET') }}</el-button>
        <el-button type="primary" :loading="saveLoading" @click="handleSave()">
          {{ $t('BUTTONS.SUBMIT') }}
        </el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { updatePasswordApi } from '@/server/api/update-password'
import { ElMessage } from 'element-plus'

const router = useRouter()
const { t } = useI18n()

const form = ref(null)
const formData = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const rules = ref({
  oldPassword: [
    {
      required: true,
      message: t('ME.SECURITY_MANAGEMENT.OLD_PASSWORD')
    }
  ],
  newPassword: [
    {
      required: true,
      message: t('ME.SECURITY_MANAGEMENT.NEW_PASSWORD')
    }
  ],
  confirmPassword: [
    {
      required: true,
      message: t('ME.SECURITY_MANAGEMENT.CONFIRM_PASSWORD')
    },
    {
      validator(rule, value, callback) {
        if (value && value !== formData.newPassword) {
          callback(new Error(t('ME.SECURITY_MANAGEMENT.MESSAGES.ERROR.PASSWORD_MISMATCH')))
        }

        callback()
      }
    }
  ]
})

const handleReset = () => {
  form.value.resetFields()
}

// 保存修改
const saveLoading = ref(false)
const handleSave = async () => {
  const v = await form.value.validate()
  if (!v) return false

  try {
    saveLoading.value = true
    await updatePasswordApi({
      oldPassword: formData.oldPassword,
      newPassword: formData.newPassword
    })
    ElMessage.success(t('ME.SECURITY_MANAGEMENT.MESSAGES.SUCCESS.PASSWORD_CHANGED'))
    form.value.resetFields()
  } catch (error) {
    ElMessage.error(
      error.message || t('ME.SECURITY_MANAGEMENT.MESSAGES.ERROR.PASSWORD_CHANGE_FAILED')
    )
  } finally {
    saveLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.password-item {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 50px 0;
}
</style>
