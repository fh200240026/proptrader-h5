<template>
  <div class="country-picker">
    <van-popup
      :show="modelValue"
      round
      position="bottom"
      :style="{ maxHeight: '50%' }"
      @update:show="$emit('update:modelValue', $event)"
    >
      <!-- <van-picker
        :columns="columns"
        @confirm="onConfirm"
        @cancel="onCancel"
        :title="t('PICKERS.COUNTRY')"
        :confirm-button-text="t('BUTTONS.CONFIRM')"
        :cancel-button-text="t('BUTTONS.CANCEL')"
        show-toolbar
      >
    
    </van-picker> -->
      <div class="country-picker-container">
        <div class="top-con">
          <!-- <span class="btn" @click="onCancel">{{ t('BUTTONS.CANCEL') }}</span> -->
          <span>{{ t('PICKERS.COUNTRY') }}</span>
          <!-- <span class="btn" @click="onConfirm">{{ t('BUTTONS.CONFIRM') }}</span> -->
        </div>
        <div class="container">
          <div :ref="el => (contentRef = el)" class="content">
            <div
              v-for="(item, index) in columns"
              :key="item.value"
              class="item"
              :class="{ active: item.value === currentCountry.value }"
              :data-id="item.text"
              @click="handleChoose(item, index)"
            >
              <span :class="['flag-icon', `flag-icon-${item.countryCode.toLowerCase()}`]"></span>
              <span class="text">{{ item.text }}</span>
              <span class="phone-code">（{{ item.dialCode }}）</span>
            </div>
          </div>
          <div class="index-bar">
            <div
              v-for="item in azList"
              :key="item"
              class="index-item"
              :class="{ active: item === currentAz }"
              @click="handleChooseAz(item)"
            >
              {{ item }}
            </div>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  columns: {
    type: Array,
    required: true
  },
  countryId: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue', 'update:countryId', 'confirm', 'cancel'])

const currentCountry = ref(null)
const currentCountryIndex = ref(null)

// A-Z
const azList = ref([
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z'
])
const contentRef = ref()
const currentAz = ref()

const handleChooseAz = item => {
  currentAz.value = item

  // 使用属性选择器查找第一个匹配的div
  const matchedDiv = contentRef.value?.querySelector(`div[data-id^="${item.toUpperCase()}"]`)

  console.log('matchedDiv', contentRef.value, matchedDiv)
  if (matchedDiv) {
    // 将滚动条滚动到匹配的div
    matchedDiv.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

watch([() => props.modelValue, () => props.columns], newVal => {
  if (newVal) {
    currentAz.value = null
    currentCountry.value = props.columns?.find(item => item.value == props.countryId) || null
    currentCountryIndex.value =
      props.columns?.findIndex(item => item.value == currentCountry.value) || null
  }
})

const handleChoose = (item, index) => {
  currentCountry.value = item
  currentCountryIndex.value = index
  emit('confirm', currentCountry.value, currentCountryIndex.value)
  emit('update:modelValue', false)
}

const onConfirm = () => {
  emit('confirm', currentCountry.value, currentCountryIndex.value)
  emit('update:modelValue', false)
}

const onCancel = () => {
  emit('cancel')
  emit('update:modelValue', false)
}
</script>

<style lang="scss" scoped>
.country-picker {
  // :deep(.van-popup) {
  //   background-color: $bg-dark-3;

  //   .van-picker {
  //     background-color: $bg-dark-3;
  //     color: #fff;

  //     .van-picker__toolbar {
  //       background-color: $bg-dark-3;
  //       border-bottom: 1px solid rgb(255 255 255 / 10%);

  //       .van-picker__title {
  //         color: #fff;
  //       }

  //       .van-picker__cancel,
  //       .van-picker__confirm {
  //         color: $primary-color;
  //         font-family: AppleSDGothicNeo-SemiBold;
  //       }
  //     }

  //     .van-picker__columns {
  //       .van-picker-column__item {
  //         color: #fff;

  //         &--selected {
  //           color: $primary-color;
  //           font-family: AppleSDGothicNeo-SemiBold;
  //         }
  //       }
  //     }
  //   }
  // }

  :deep(.van-popup) {
    border-radius: 8px 8px 0 0;
    display: flex;
    flex-direction: column;
  }
  .country-picker-container {
    color: $text-black-0;
    flex: 1;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    .top-con {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      font-size: 18px;
      font-weight: 600;
      .btn {
        font-size: 14px;
        color: $primary-color;
      }
    }
    .container {
      flex: 1;
      display: flex;
      flex-direction: column;
      position: relative;
      height: 100%;
      overflow: hidden;
      .index-bar {
        position: absolute;
        top: 0;
        bottom: 0;
        right: 0;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow-y: auto;
        .index-item {
          font-size: 12px;
          padding: 0 5px;
          text-align: center;
          color: #0084ff;
          &.active {
            color: $primary-color;
          }
        }
      }
    }
    .content {
      flex: 1;
      overflow-y: auto;
      position: relative;
      .item {
        padding: 6px 23px;
        display: flex;
        align-items: center;
        font-size: 15px;
        .text {
          margin-left: 12px;
        }
        .phone-code {
          color: $text-gray-5;
        }
        &.active {
          color: $primary-color;
          .phone-code {
            color: $primary-color;
          }
        }
      }
    }
  }
}
</style>
