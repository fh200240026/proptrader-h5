<template>
  <el-card class="password-item">
    <el-form
      ref="form"
      size="large"
      style="width: 500px"
      :model="formData"
      :rules="rules"
      label-width="auto"
      label-position="top"
    >
      <el-form-item :label="t('PC.PROP_TRADER.INFO.CHANGE_IB.ibAccount')" prop="ibAccount">
        <el-input v-model="formData.ibAccount" clearable />
      </el-form-item>
      <el-form-item :label="t('PC.PROP_TRADER.INFO.CHANGE_IB.reason')" prop="reason">
        <el-input v-model="formData.reason" type="textarea" :rows="4" clearable />
      </el-form-item>
      <el-form-item :label="' '" prop="comfirm1">
        <el-checkbox
          v-model="formData.comfirm1"
          :label="t('PC.PROP_TRADER.INFO.CHANGE_IB.comfirm1')"
          size="large"
        />
      </el-form-item>
      <el-form-item :label="' '" prop="comfirm2">
        <el-checkbox
          v-model="formData.comfirm2"
          :label="t('PC.PROP_TRADER.INFO.CHANGE_IB.comfirm2')"
          size="large"
        />
      </el-form-item>
      <el-form-item :label="' '">
        <el-button @click="handleReset()">{{ $t('BUTTONS.RESET') }}</el-button>
        <el-button type="primary" :loading="saveLoading" @click="handleSave()">
          {{ $t('BUTTONS.SUBMIT') }}
        </el-button>
      </el-form-item>
    </el-form>
    <el-alert
      style="
        width: 500px;
        margin: 0 auto;
        background-color: #fff2f0;
        color: #333;
        border: 1px solid #ffccc7;
      "
      :closable="false"
    >
      <template #title>
        <div style="font-weight: bold; margin-bottom: 10px">
          {{ t('PC.PROP_TRADER.INFO.CHANGE_IB.NOTE') }}
        </div>
        <div v-html="t('PC.PROP_TRADER.INFO.CHANGE_IB.TIP')"></div>
      </template>
    </el-alert>
  </el-card>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { updateIb } from '@/server/api/change-ib'
import { ElMessage } from 'element-plus'

const router = useRouter()
const { t } = useI18n()

const form = ref(null)
const formData = reactive({
  ibAccount: '',
  reason: '',
  comfirm1: false,
  comfirm2: false
})

const rules = ref({
  ibAccount: [
    {
      required: true,
      message: t('PC.PROP_TRADER.INFO.CHANGE_IB.ibAccount')
    }
  ],
  reason: [
    {
      required: true,
      message: t('PC.PROP_TRADER.INFO.CHANGE_IB.reason')
    }
  ],
  comfirm1: [
    {
      validator(rule, value, callback) {
        if (!value) {
          callback(new Error(t('PC.PROP_TRADER.INFO.CHANGE_IB.comfirmTip')))
        }

        callback()
      }
    }
  ],
  comfirm2: [
    {
      validator(rule, value, callback) {
        if (!value) {
          callback(new Error(t('PC.PROP_TRADER.INFO.CHANGE_IB.comfirmTip')))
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
    await updateIb({
      ibAccount: formData.ibAccount,
      reason: formData.reason
    })
    ElMessage.success(t('PC.PROP_TRADER.INFO.CHANGE_IB.SUCCESS'))
    form.value.resetFields()
  } catch (error) {
    error.message && ElMessage.error(error.message)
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
