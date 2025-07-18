<template>
  <div
    v-el-loading="{
      show: loading,
      background: 'rgba(0, 0, 0, 0.7)'
    }"
    class="concat-con"
  >
    <el-card class="dark-card">
      <div class="tip">{{ $t('PC.PROP_TRADER.CONTACT_US.TIP') }}</div>
      <div class="content">
        <div class="info-item">
          <el-icon><Message /></el-icon>
          <span>support@vproptrader.com</span>
        </div>
        <div v-if="data.whatsappNumber" class="info-item">
          <el-icon><Link /></el-icon>
          <span class="info-text" @click="handleGo(`https://wa.me/${data.whatsappNumber}`)">{{
            $t('PC.PROP_TRADER.CONTACT_US.Contact')
          }}</span>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { getAboutUs } from '@/server/api/support'
import { Message, Link } from '@element-plus/icons-vue'
import { openUrl } from '@/utils/window-utils'

const loading = ref(false)
const data = ref({})
const init = async () => {
  try {
    loading.value = true
    const { code, data: res } = await getAboutUs()
    if (code !== '0000') return
    data.value = res
  } finally {
    loading.value = false
  }
}

const handleGo = url => {
  openUrl(url)
}

onMounted(() => {
  init()
})
</script>

<style lang="scss" scoped>
.concat-con {
  padding: 20px;
  .tip {
    font-size: 14px;
    margin-bottom: 15px;
  }
  .content {
    padding: 40px 40px 20px;
    border-radius: 12px;
    background-color: $bg-dark-13;
    display: flex;
    align-items: center;
    gap: 30px;
    font-size: 14px;
    .info-item {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 500;
      line-height: 1;
      .info-text {
        cursor: pointer;
        text-decoration: underline;
        &:hover {
          color: $primary-color;
        }
      }
    }
  }
}
</style>
