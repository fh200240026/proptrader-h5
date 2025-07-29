<template>
  <div v-loading="{ show: loading }" class="mobile-table-container">
    <div v-for="(step, stepIndex) in tableData" :key="stepIndex" class="mobile-table-step">
      <div class="step-header">
        <h3 class="step-title">{{ step.title }}</h3>
        <span v-if="step.subtitle" class="step-subtitle">{{ step.subtitle }}</span>
      </div>
      <div class="step-body">
        <div v-for="(item, itemIndex) in step.items" :key="itemIndex" class="mobile-table-row">
          <div class="mobile-table-cell label">
            {{ item.title }}
            <el-icon
              v-if="item.type"
              class="info-icon"
              @click="handleShowInfo(item, $event, stepIndex)"
            >
              <QuestionFilled />
            </el-icon>
          </div>
          <div class="mobile-table-cell value" v-html="item.value"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { QuestionFilled } from '@element-plus/icons-vue'

defineOptions({ name: 'MobileAccountTable' })

const props = defineProps({
  tableData: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  selectedPhase: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['show-info'])

const handleShowInfo = (item, event, stepIndex) => {
  const isClimber = props.selectedPhase === 'climber'
  const climberSpecialTypes = ['maxDailyLoss', 'maxTotalLoss', 'minTradingDays']

  if (isClimber && climberSpecialTypes.includes(item.type)) {
    emit('show-info', item, stepIndex)
  } else {
    emit('show-info', item, event)
  }
}
</script>

<style lang="scss" scoped>
.mobile-table-container {
  width: 100%;
}

.mobile-table-step {
  margin-bottom: 0.2rem;
  border: 1px solid rgb(255 255 255 / 10%);
  border-radius: 0.1rem;
  overflow: hidden;
}

.step-header {
  padding: 0.16rem;
  background-color: rgb(255 255 255 / 8%);
}

.step-title {
  margin: 0 0 0.04rem;
  font-size: 0.2rem;
  font-weight: 600;
}

.step-subtitle {
  color: $primary-light-blue;
  font-size: 0.14rem;
}

.step-body {
  padding: 0.08rem 0.16rem;
}

.mobile-table-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.12rem 0;
  border-bottom: 1px solid rgb(255 255 255 / 5%);

  &:last-child {
    border-bottom: none;
  }
}

.label {
  display: flex;
  align-items: center;
  color: #fff;
  font-size: 0.16rem;
  font-weight: 500;
  gap: 0.06rem;
}

.info-icon {
  color: $primary-light-blue;
  font-size: 0.16rem;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: #fff;
  }
}

.value {
  color: #fff;
  font-size: 0.16rem;
  text-align: right;
}
</style>
