<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="handleDialogChange" type="type2">
      <div class="quiz-dialog">
        <!-- 问题1 -->
        <div class="question-container">
          <div class="question-title">1、{{ getTranslation('VALID_DURATION') }}</div>
          <div class="options-container">
            <div
              class="option"
              :class="{
                selected: selectedOptions[0] === 1,
                incorrect: showResults && selectedOptions[0] === 1
              }"
              @click="selectOption(0, 1)"
            >
              <van-icon
                v-if="showResults && selectedOptions[0] === 1"
                name="cross"
                class="icon-error"
              />
              1{{ getTranslation('DAYS') }}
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
              30{{ getTranslation('DAYS') }}
            </div>
          </div>
        </div>

        <!-- 问题2 -->
        <div class="question-container">
          <div class="question-title">2、{{ getTranslation('MAX_WITHDRAWALS') }}</div>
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
              1{{ getTranslation('TIMES') }}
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
              0{{ getTranslation('TIMES') }}
            </div>
          </div>
        </div>

        <!-- 问题3 -->
        <div class="question-container">
          <div class="question-title">3、{{ getTranslation('MAX_PAYOUT') }}</div>
          <div class="options-container">
            <div
              class="option"
              :class="{
                selected: selectedOptions[2] === 50,
                correct: showResults && selectedOptions[2] === 50
              }"
              @click="selectOption(2, 50)"
            >
              <van-icon
                v-if="showResults && selectedOptions[2] === 50"
                name="success"
                class="icon-success"
              />
              $50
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

        <!-- 错误提示 -->
        <div v-if="showResults && !allCorrect" class="error-message">
          {{ getTranslation('ERROR_MESSAGE') }}
        </div>

        <!-- MT5信息链接 -->
        <div class="mt5-info-link" @click="goToMT5Info">
          {{ getTranslation('VIEW_MT5_INFO') }} <van-icon name="arrow" />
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

// 是否全部回答正确
const allCorrect = computed(() => {
  return (
    selectedOptions.value[0] === 30 &&
    selectedOptions.value[1] === 1 &&
    selectedOptions.value[2] === 50
  )
})

// 用户选择答案
const selectOption = (questionIndex, value) => {
  // 允许重新选择，移除了对showResults的判断
  selectedOptions.value[questionIndex] = value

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
}

// 跳转到MT5信息页面
const goToMT5Info = () => {
  // 如果回答全部正确，则触发quiz-passed事件
  if (allCorrect.value) {
    emit('quiz-passed')
  } else {
    // 回答错误，提示用户
    showToast('请先正确回答问题')
  }
}

// 获取翻译文本，兼容中文和英文版本
const getTranslation = key => {
  // 先尝试直接从FREE_ACCOUNT_QUIZ获取（中文）
  const directPath = t(`FREE_ACCOUNT_QUIZ.${key}`)
  if (directPath !== `FREE_ACCOUNT_QUIZ.${key}`) {
    return directPath
  }

  // 尝试从FREE_ACCOUNT_QUIZ.QUESTIONS获取（中文）
  const questionsPath = t(`FREE_ACCOUNT_QUIZ.QUESTIONS.${key}`)
  if (questionsPath !== `FREE_ACCOUNT_QUIZ.QUESTIONS.${key}`) {
    return questionsPath
  }

  // 尝试从FREE_ACCOUNT.FREE_ACCOUNT_QUIZ获取（英文）
  const enPath = t(`FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.${key}`)
  if (enPath !== `FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.${key}`) {
    return enPath
  }

  // 尝试从FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.QUESTIONS获取（英文）
  return t(`FREE_ACCOUNT.FREE_ACCOUNT_QUIZ.QUESTIONS.${key}`)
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
  height: 310px;
  padding: 20px 15px;
  background: linear-gradient(152deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 47%),
    linear-gradient(
      195deg,
      rgb(255 243 23 / 23.5%) -3%,
      rgb(255 255 255 / 0%) 58%,
      rgb(255 255 255 / 0%) 58%
    ),
    linear-gradient(179deg, #ffd19f -18%, #fff 44%);
  border-radius: 8px;
  overflow: auto;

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
    margin-bottom: 15px;

    .question-title {
      color: #333;
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 8px;
      line-height: 22px;
      letter-spacing: 0;
    }

    .options-container {
      display: flex;
      justify-content: space-between;
      gap: 10px;

      .option {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;
        height: 36px;
        color: #333;
        font-size: 14px;
        font-weight: 600;
        text-align: center;
        border: 1px solid #ccc;

        // border: 0.5px solid rgba(9, 9, 9, 0.4);
        border-radius: 2px;
        cursor: pointer;
        transition: all 0.2s;
        line-height: normal;
        letter-spacing: 0;

        &.selected {
          border-color: #f26643;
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

        .icon-success {
          position: absolute;
          left: 8px;

          //   color: #07c557;
        }

        .icon-error {
          position: absolute;
          left: 8px;

          //   color: #f26643;
        }
      }
    }
  }

  .error-message {
    color: #e25828;
    font-size: 13px;
    font-weight: 500;
    text-align: center;
    margin-top: -5px;
    line-height: 22px;
    letter-spacing: 0;
  }

  .mt5-info-link {
    position: absolute;
    right: 0;
    bottom: 15px;
    left: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #333;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    line-height: 22px;
    letter-spacing: 0;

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
</style>
