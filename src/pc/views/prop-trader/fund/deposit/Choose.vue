<template>
  <el-row :gutter="16">
    <el-col v-for="item in allList" :key="item.currency" :span="12">
      <div class="currency-item" @click="handleChoose(item)">
        <div class="img-list">
          <img v-for="item in props.getImgList(item.currency)" :src="item.img" alt="" />
        </div>
        <div class="curreny-text">{{ item.currencyName }}</div>
      </div>
    </el-col>
  </el-row>
</template>

<script setup>
import { useBaseInfoStore } from '@/stores/base-info'
import { getCurrencyTypeApi } from '@/server/api/get-currency-type'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps({
  getImgList: {
    type: Function,
    required: true
  }
})

const emits = defineEmits(['choose'])

const baseInfoStore = useBaseInfoStore()

const { t } = useI18n()

const currencyList = ref([])

const allList = computed(() => {
  return [
    ...currencyList.value,
    ...(baseInfoStore.baseInfo?.countryId === '2'
      ? [
          {
            currency: 99,
            currencyName: t('PC.PROP_TRADER.FUND.DEPOSIT.local'),
            minDepositAmount: 0
          }
        ]
      : [])
  ]
})
const init = async () => {
  const { code, data } = await getCurrencyTypeApi()
  if (code !== '0000') return
  currencyList.value = data
}
init()

const handleChoose = item => {
  if (item.currency === 99) {
    ElMessageBox.alert(t('PC.PROP_TRADER.FUND.DEPOSIT.temporarily'), 'TIP', {
      confirmButtonText: 'OK'
    })
    return
  }
  emits('choose', item)
}
</script>

<style lang="scss" scoped>
.currency-item {
  padding: 42px 30px 50px;
  border-radius: 12px;
  background-color: $bg-dark-13;
  margin-bottom: 24px;
  cursor: pointer;
  transition: all 0.3s;
  .img-list {
    display: flex;
    justify-content: center;
    align-items: center;
    img {
      height: 52px;
      margin: 0 10px;
    }
  }
  .curreny-text {
    font-size: 14px;
    margin-top: 15px;
    text-align: center;
    color: #fff;
  }
}
</style>
