<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="handleDialogChange" type="type2">
      <div class="quiz-dialog">
        <!-- 问题1 -->
        <div class="question-container">
          <div class="question-title">{{ t('FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.VALID_DURATION') }}</div>
          <div class="options-container">
            <div
              class="option"
              :class="{
                selected: selectedOptions[0] === 1,
                incorrect: showResults && selectedOptions[0] === 1
              }"
              @click="selectOption(0, 1)"
            >
              <template v-if="showResults && selectedOptions[0] === 1">
                <van-icon name="cross" class="icon-error" />
              </template>
              {{ t('FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.DAYS', { number: 1 }) }}
            </div>
            <div
              class="option"
              :class="{
                selected: selectedOptions[0] === 30,
                correct: showResults && selectedOptions[0] === 30
              }"
              @click="selectOption(0, 30)"
            >
              <van-icon
                v-if="showResults && selectedOptions[0] === 30"
                name="success"
                class="icon-success"
              />
              {{ t('FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.DAYS', { number: 30 }) }}
            </div>
          </div>
        </div>

        <!-- 问题2 -->
        <div class="question-container">
          <div class="question-title">
            {{ t('FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.MAX_WITHDRAWALS') }}
          </div>
          <div class="options-container">
            <div
              class="option"
              :class="{
                selected: selectedOptions[1] === 1,
                correct: showResults && selectedOptions[1] === 1
              }"
              @click="selectOption(1, 1)"
            >
              <van-icon
                v-if="showResults && selectedOptions[1] === 1"
                name="success"
                class="icon-success"
              />
              {{ t('FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.TIMES', { number: 1 }) }}
            </div>
            <div
              class="option"
              :class="{
                selected: selectedOptions[1] === 0,
                incorrect: showResults && selectedOptions[1] === 0
              }"
              @click="selectOption(1, 0)"
            >
              <van-icon
                v-if="showResults && selectedOptions[1] === 0"
                name="cross"
                class="icon-error"
              />
              {{ t('FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.TIMES', { number: 0 }) }}
            </div>
          </div>
        </div>

        <!-- 问题3 -->
        <div class="question-container">
          <div class="question-title">{{ t('FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.MAX_PAYOUT') }}</div>
          <div class="options-container">
            <div
              class="option"
              :class="{
                selected: selectedOptions[2] === 20,
                correct: showResults && selectedOptions[2] === 20
              }"
              @click="selectOption(2, 20)"
            >
              <van-icon
                v-if="showResults && selectedOptions[2] === 20"
                name="success"
                class="icon-success"
              />
              $20
            </div>
            <div
              class="option"
              :class="{
                selected: selectedOptions[2] === 1,
                incorrect: showResults && selectedOptions[2] === 1
              }"
              @click="selectOption(2, 1)"
            >
              <van-icon
                v-if="showResults && selectedOptions[2] === 1"
                name="cross"
                class="icon-error"
              />
              $1
            </div>
          </div>
        </div>

        <div class="footer">
          <!-- 错误提示 -->
          <div v-if="(showResults || showErrorMessage) && !allCorrect" class="error-message">
            {{ t('FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.ERROR_MESSAGE') }}
          </div>

          <!-- MT5信息链接 -->
          <div class="mt5-info-link" @click="goToMT5Info">
            {{ t('FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.VIEW_MT5_INFO') }} <van-icon name="arrow" />
          </div>
        </div>
      </div>
    </base-dialog>
  </teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import BaseDialog from './BaseDialog.vue'

const { t } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  login: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue', 'quiz-passed'])

// 选项答案和状态
const selectedOptions = ref([null, null, null]) // [问题1答案, 问题2答案, 问题3答案]
const showResults = ref(false)
const showErrorMessage = ref(false) // 新增：控制错误消息显示

// 是否全部回答正确
const allCorrect = computed(() => {
  return (
    selectedOptions.value[0] === 30 &&
    selectedOptions.value[1] === 1 &&
    selectedOptions.value[2] === 20
  )
})

// 用户选择答案
const selectOption = (questionIndex, value) => {
  // 允许重新选择，移除了对showResults的判断
  selectedOptions.value[questionIndex] = value
  showErrorMessage.value = false // 选择新选项时隐藏错误消息

  // 如果三个问题都已选择，检查答案
  if (!selectedOptions.value.includes(null)) {
    checkAnswers()
  }
}

// 检查答案
const checkAnswers = () => {
  showResults.value = true
  // 移除自动跳转的逻辑，改为需要用户点击MT5信息按钮
}

// 处理对话框变化，当关闭时重置状态
const handleDialogChange = val => {
  emit('update:modelValue', val)

  // 当对话框关闭时重置所有状态
  if (!val) {
    resetQuiz()
  }
}

// 重置问答状态
const resetQuiz = () => {
  selectedOptions.value = [null, null, null]
  showResults.value = false
  showErrorMessage.value = false // 重置错误消息状态
}

// 跳转到MT5信息页面
const goToMT5Info = () => {
  // 如果回答全部正确，则触发quiz-passed事件
  if (allCorrect.value) {
    emit('quiz-passed')
  } else {
    // 显示错误提示
    showErrorMessage.value = true
  }
}

// 监听modelValue的变化，当弹窗再次打开时确保状态重置
watch(
  () => props.modelValue,
  newVal => {
    if (newVal) {
      resetQuiz()
    }
  }
)
</script>

<style lang="scss" scoped>
.quiz-dialog {
  position: relative;
  width: 280px;
  min-height: 310px;
  padding: 25px 16px 20px;
  border-radius: 8px;
  overflow: auto;

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -10;
    width: 100%;
    height: 100%;
    background-color: #fff;
    border-radius: 8px;
    content: '';
  }

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 210px;
    border-radius: 8px;
    background: linear-gradient(152deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 47%),
      linear-gradient(
        195deg,
        rgb(255 243 23 / 23.5%) -3%,
        rgb(255 255 255 / 0%) 58%,
        rgb(255 255 255 / 0%) 58%
      ),
      linear-gradient(179deg, #ffd19f -18%, #fff 44%);
    content: '';
  }

  .close-button {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 22px;
    height: 22px;
    color: #333;
    font-size: 14px;
    cursor: pointer;

    &:active {
      opacity: 0.8;
    }
  }

  .question-container {
    margin: 0 0 16px;

    .question-title {
      color: #333;
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 6px;
      line-height: 22px;
      letter-spacing: 0;
    }

    .options-container {
      display: flex;
      justify-content: space-between;
      gap: 8px;

      .option {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        width: 120px;
        height: 36px;
        padding: 10px 2px;
        color: #333;
        font-size: 14px;
        font-weight: 600;
        text-align: center;
        border: 0.5px solid #ccc;

        // border: 0.5px solid rgb(9 9 9 / 40%);
        border-radius: 2px;
        cursor: pointer;
        transition: all 0.2s;
        line-height: normal;
        letter-spacing: 0;

        &.selected {
          border: 1px solid #e25828;
          color: #e25828;
        }

        &.correct {
          //   border-color: #07c557;
          //   color: #07c557;
          //   background-color: rgb(7 197 87 / 10%);
          background-color: #01b230;
          border-color: #01b230;
          color: #fff;
        }

        &.incorrect {
          //   border-color: #f26643;
          //   color: #f26643;
          //   background-color: rgb(242 102 67 / 10%);
          background-color: #e25828;
          border-color: #e25828;
          color: #fff;
        }

        .icon-success,
        .icon-error {
          display: inline-block;
          vertical-align: middle;
          margin-right: 2px;
          font-size: 18px;
        }
      }
    }
  }

  .footer {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    margin-top: -15px;

    .error-message {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      color: #e25828;
      font-size: 13px;
      font-weight: 500;
      text-align: center;
      line-height: 22px;
      letter-spacing: 0;
    }

    .mt5-info-link {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      color: #333;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      line-height: 22px;
      letter-spacing: 0;
      margin-top: 20px;

      &:active {
        opacity: 0.8;
        transform: scale(0.98);
      }

      .van-icon {
        margin: 1px 3px 0;
        font-size: 16px;
        font-weight: 800;
      }
    }
  }
}
</style>
