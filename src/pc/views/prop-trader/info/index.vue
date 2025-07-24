<template>
  <div class="info-con">
    <el-tabs v-model="currentTypeTab" class="demo-tabs">
      <el-tab-pane
        v-for="item in typeTabs"
        :key="item.value"
        :label="item.label"
        :name="item.value"
      ></el-tab-pane>
    </el-tabs>

    <InfoItem v-if="currentTypeTab === 'info'" />
    <PasswordItem v-if="currentTypeTab === 'safe'" />
    <BankItem v-if="currentTypeTab === 'bank'" />
    <ChangeIB v-if="currentTypeTab === 'changeIB'" />
  </div>
</template>

<script setup>
import { t } from '@/plugins/i18n'
import InfoItem from './components/info/index.vue'
import PasswordItem from './components/password/index.vue'
import BankItem from './components/bank/index.vue'
import ChangeIB from './components/changeIB/index.vue'
import { useRoute } from 'vue-router'
const route = useRoute()
// 个人信息
const currentTypeTab = ref(route.query.type || 'info')
const typeTabs = [
  { label: t('PC.PROP_TRADER.INFO.info'), value: 'info' },
  { label: t('PC.PROP_TRADER.INFO.safe'), value: 'safe' },
  { label: t('PC.PROP_TRADER.INFO.bank'), value: 'bank' },
  { label: t('PC.PROP_TRADER.INFO.changeIB'), value: 'changeIB' }
]
</script>

<style lang="scss" scoped>
.info-con {
  padding: 20px;
}
</style>
