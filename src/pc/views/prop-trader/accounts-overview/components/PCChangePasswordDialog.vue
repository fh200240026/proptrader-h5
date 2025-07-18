<template>
  <el-dialog
    v-model="dialogVisible"
    :title="t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.TITLE')"
    width="400px"
    center
    :align-center="true"
    destroy-on-close
    append-to-body
    class="pc-change-password-dialog"
  >
    <div class="change-password-dialog">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-position="top">
        <el-form-item
          :label="t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.NEW_PASSWORD')"
          prop="newPassword"
          required
        >
          <div class="password-input">
            <el-input
              v-model="formData.newPassword"
              :type="showNewPassword ? 'text' : 'password'"
              :placeholder="
                t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.PLACEHOLDERS.PASSWORD')
              "
            >
              <template #suffix>
                <el-icon class="eye-icon" @click="showNewPassword = !showNewPassword">
                  <View v-if="showNewPassword" />
                  <Hide v-else />
                </el-icon>
              </template>
            </el-input>
          </div>
        </el-form-item>

        <el-form-item
          :label="t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.CONFIRM_PASSWORD')"
          prop="confirmPassword"
          required
        >
          <div class="password-input">
            <el-input
              v-model="formData.confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              :placeholder="
                t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.PLACEHOLDERS.PASSWORD')
              "
            >
              <template #suffix>
                <el-icon class="eye-icon" @click="showConfirmPassword = !showConfirmPassword">
                  <View v-if="showConfirmPassword" />
                  <Hide v-else />
                </el-icon>
              </template>
            </el-input>
          </div>
        </el-form-item>

        <div class="password-rules">
          {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.PASSWORD_RULES') }}
        </div>
      </el-form>

      <div class="dialog-footer">
        <el-button @click="handleCancel">{{
          t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.CANCEL')
        }}</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="loading">{{
          t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.CONFIRM')
        }}</el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { View, Hide } from '@element-plus/icons-vue'
import { updateMainPasswordApi } from '@/server/api/update-main-password'
import { updateInvestPasswordApi } from '@/server/api/update-invest-password'
import { REGEX } from '@/constants/validation'

const { t } = useI18n()

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: ''
  },
  login: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:visible', 'password-updated'])

const dialogVisible = ref(false)
const loading = ref(false)
const formRef = ref(null)

// 表单数据
const formData = ref({
  newPassword: '',
  confirmPassword: ''
})

// 密码可见性控制
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

// 重置表单 - 将函数定义移到这里，在watch之前
const resetForm = () => {
  if (formRef.value) {
    formRef.value.resetFields()
  }
  formData.value = {
    newPassword: '',
    confirmPassword: ''
  }
  showNewPassword.value = false
  showConfirmPassword.value = false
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
const formRules = {
  newPassword: [
    {
      required: true,
      message: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.INVALID_PASSWORD'),
      trigger: 'change'
    },
    {
      validator: (rule, value, callback) => {
        if (!value || !REGEX.MAIN_PASSWORD.test(value)) {
          callback(
            new Error(t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.INVALID_PASSWORD'))
          )
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ],
  confirmPassword: [
    {
      required: true,
      message: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.PASSWORD_MISMATCH'),
      trigger: 'change'
    },
    {
      validator: (rule, value, callback) => {
        if (value !== formData.value.newPassword) {
          callback(
            new Error(t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.PASSWORD_MISMATCH'))
          )
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ]
}

// 取消修改密码
const handleCancel = () => {
  resetForm()
  dialogVisible.value = false
}

// 提交修改密码
const handleSubmit = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()

    if (!props.login) {
      ElMessage.error('Account login is required')
      return
    }

    loading.value = true

    // 根据类型调用不同的API
    if (props.type === 'master-password') {
      await updateMainPasswordApi(props.login, formData.value.newPassword)
    } else if (props.type === 'read-only-password') {
      await updateInvestPasswordApi(props.login, formData.value.newPassword)
    } else {
      throw new Error('Invalid password type')
    }

    // 成功后发出事件
    ElMessage.success(t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.SUCCESS'))
    emit('password-updated')
    resetForm()
    dialogVisible.value = false
  } catch (error) {
    console.error('Password change failed:', error)
    ElMessage.error(
      error.message || t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.ERROR')
    )
  } finally {
    loading.value = false
  }
}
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
      background-color: $primary-color-pc;
      border-color: $primary-color-pc;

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
  border: 1px solid #ffb58a !important;

  &.is-focus {
    border-color: #ffb58a !important;
  }

  .el-input__suffix {
    color: #909399;
  }
}

:deep(.el-input__inner) {
  &::placeholder {
    color: #c0c4cc;
  }
}
</style>
