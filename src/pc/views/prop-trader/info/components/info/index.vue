<template>
  <el-card class="dark-card">
    <div class="info-con">
      <!-- <div v-if="[0, 2].includes(userStore.userInfo.type)" style="padding: 12px 0">
        <el-button type="primary" :loading="applyLoading" @click="handleApply">{{
          $t('PC.PROP_TRADER.INFO.INFO.apply')
        }}</el-button>
      </div> -->
      <div v-for="item in list" :key="item.label" class="info-item">
        <div :style="{ width: '30%', paddingRight: '10px' }">{{ item.label }}</div>
        <div :style="{ width: '50%', fontWeight: 700 }">
          <img
            v-if="item.type === 'image' && item.value"
            style="width: 200px; border-radius: 8px"
            :src="item.value"
            alt=""
          />
          <span v-else>{{ item.value || '--' }}</span>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { t } from '@/plugins/i18n'
import { upgradeIbApi } from '@/server/api/upgrade-ib'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { useInfoStore } from '@/stores/get-info'
import { ElMessage } from 'element-plus'

const userStore = useCurrentUserInfoStore()
const infoStore = useInfoStore()

const list = computed(() => [
  {
    label: t('PC.PROP_TRADER.INFO.INFO.userName'),
    value: userStore.userInfo.username
  },
  {
    label: t('PC.PROP_TRADER.INFO.INFO.email'),
    value: infoStore.info?.email
  },
  {
    label: t('PC.PROP_TRADER.INFO.INFO.phone'),
    value: infoStore.info?.phone
  },
  {
    label: t('PC.PROP_TRADER.INFO.INFO.birthDay'),
    value: infoStore.info?.birthday
  },
  {
    label: t('PC.PROP_TRADER.INFO.INFO.gender'),
    value: infoStore.info?.sexStr
  },
  {
    label: t('PC.PROP_TRADER.INFO.INFO.nationality'),
    value: infoStore.info?.nationalityCountry
  },
  {
    label: t('PC.PROP_TRADER.INFO.INFO.primaryCountry'),
    value: infoStore.info?.country
  },
  {
    label: t('PC.PROP_TRADER.INFO.INFO.cardType'),
    value: t(
      `PC.PROP_TRADER.INFO.INFO.${infoStore.info?.type === 0 ? 'identification' : 'passport'}`
    )
  },
  {
    label: t('PC.PROP_TRADER.INFO.INFO.documentNumber'),
    value: infoStore.info?.idCard
  },
  {
    label: t('PC.PROP_TRADER.INFO.INFO.front'),
    value: infoStore.info?.frontUrl,
    type: 'image'
  },
  {
    label: t('PC.PROP_TRADER.INFO.INFO.reverse'),
    value: infoStore.info?.reverseUrl,
    type: 'image'
  }
])

const applyLoading = ref(false)
const handleApply = async () => {
  try {
    // 显示按钮加载状态
    applyLoading.value = true

    // 调用升级IB接口
    await upgradeIbApi()
    window.fbq && window.fbq('track', 'CompleteRegistration')

    // 检查响应状态
    ElMessage.success(t('AFFILIATE.UNAPPLIED.APPLY_SUCCESS'))

    // 成功后刷新用户数据
    await userStore.getUserInfo()
  } catch (error) {
    ElMessage.error(error.msg)
  } finally {
    // 无论成功或失败，都需要关闭按钮加载状态
    applyLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.info-item {
  display: flex;
  padding: 12px 0;
  font-size: 14px;
}
</style>
