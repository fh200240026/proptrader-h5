<template>
  <el-dialog v-model="open" title="KYC" width="800" append-to="body" :before-close="handleCancel">
    <VerifyForm :ref="el => (formRef = el)" />
    <template #footer>
      <el-button @click="handleCancel">{{ $t('PC.VERIFY.CANCEL') }}</el-button>
      <el-button type="primary" :loading="saveLoading" @click="handleSubmit">{{
        $t('PC.VERIFY.SUBMIT')
      }}</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import VerifyForm from './VerifyForm.vue'
import { useUserVerifyStore } from '@/stores/user-verify'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { useBaseInfoStore } from '@/stores/base-info'
import { ElMessage } from 'element-plus'
import { t } from '@/plugins/i18n'
import { onMounted } from 'vue'

const baseInfoStore = useBaseInfoStore()
const userVerifyStore = useUserVerifyStore()
const currentUserInfoStore = useCurrentUserInfoStore()

const open = computed({
  get: () => userVerifyStore.openVerify,
  set: val => {
    userVerifyStore.openVerify = val
  }
})

const formRef = ref()
const handleCancel = () => {
  open.value = false
}

const saveLoading = ref(false)
const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    const formData = formRef.value.getFormData()
    saveLoading.value = true
    await baseInfoStore.updateBaseInfo({
      ...formData
    })
    ElMessage.success(t('PC.VERIFY.success'))
    handleCancel()
    baseInfoStore.fetchBaseInfo()
    await currentUserInfoStore.getUserInfo()
  } catch (error) {
    error.message && ElMessage.error(error.message)
  } finally {
    saveLoading.value = false
  }
}

onMounted(() => {
  baseInfoStore.fetchBaseInfo()
})
</script>

<style lang="scss" scoped></style>
