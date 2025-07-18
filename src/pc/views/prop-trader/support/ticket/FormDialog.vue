<template>
  <el-dialog
    v-model="dialogVisible"
    :title="t('PC.PROP_TRADER.TICKETS.ADD_TICKET')"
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
      <el-form-item :label="t('PC.PROP_TRADER.TICKETS.describe')" prop="describe">
        <el-input
          v-model="formData.describe"
          clearable
          :placeholder="t('PC.PROP_TRADER.TICKETS.describe')"
          type="textarea"
          :rows="4"
        />
      </el-form-item>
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
import { addTickets } from '@/server/api/support'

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

// 表单数据
const defaultFormData = {
  describe: ''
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
  describe: [
    {
      required: true,
      message: t('PC.PROP_TRADER.TICKETS.describe'),
      trigger: 'blur'
    }
  ]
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

    await addTickets({
      describe: formData.describe
    })
    ElMessage.success(t('PC.PROP_TRADER.TICKETS.SUCCESS'))
    emit('refresh')
    handleCancel()
  } catch (error) {
    error.message && ElMessage.error(error.message)
  } finally {
    saveLoading.value = false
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
