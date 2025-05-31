<template>
  <div v-outside="handleBlur" class="search-con" :class="{ isFocus }" @click="handleFocus">
    <img class="search-icon" :src="isFocus ? activedIcon : searchIcon" alt="" />
    <input v-model="value" class="seach-input" :placeholder="t('PC_SEARCH.WRITE_HRER')" />
    <div v-if="list.length > 0" @click.stop.prevent class="search-wrappper">
      <div class="search-list">
        <div
          class="search-item"
          v-for="item in filterList"
          :key="item"
          @click="handleChoose(item)"
          v-html="highlightText(item)"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import searchIcon from '@/assets/images/pc/search.png'
import activedIcon from '@/assets/images/pc/search-actived.png'
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  list: {
    type: Array,
    default: () => []
  }
})

const emits = defineEmits(['update:modelValue'])

const value = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emits('update:modelValue', val)
  }
})

const { t } = useI18n()
const isFocus = ref(false)
const handleFocus = () => {
  isFocus.value = true
}
const handleBlur = () => {
  isFocus.value = false
}

const handleChoose = val => {
  value.value = val
  handleBlur()
}

const filterList = computed(() => {
  return props.list.filter(
    item => !value.value || item.toLowerCase().includes(value.value.toLowerCase())
  )
})

// 高亮搜索关键词
const highlightText = text => {
  if (!value.value) return text
  const keyword = value.value.toLowerCase()
  const index = text.toLowerCase().indexOf(keyword)
  if (index === -1) return text

  const before = text.slice(0, index)
  const match = text.slice(index, index + keyword.length)
  const after = text.slice(index + keyword.length)

  return `${before}<span class="highlight">${match}</span>${after}`
}
</script>

<style lang="scss" scoped>
.search-con {
  width: 100%;
  height: 32px;
  display: flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.4);
  border-radius: 10px;
  transition: all 0.3s;
  position: relative;
  .search-icon {
    height: 28px;
    padding: 0 24px;
  }
  .seach-input {
    flex: 1;
    background-color: transparent;
    border: none;
    color: #fff;
    outline: unset;
    font-size: 20px;
    height: 100%;
    &::placeholder {
      color: #fff;
    }
  }
  .search-wrappper {
    position: absolute;
    top: calc(100% + 12px);
    left: 0;
    width: 100%;
    padding: 32px;
    background-color: #fff;
    border-radius: 10px;
    display: none;
    z-index: 99;
    .search-list {
      color: #333;
      font-size: 12px;
      max-height: 230px;
      overflow-y: auto;
      .search-item {
        font-size: 20px;
        font-weight: 500;
        margin-bottom: 12px;
        cursor: pointer;
        :deep(.highlight) {
          color: $primary-color;
          font-family: $font-family-sf-bold;
          font-weight: 700;
        }
        &:last-child {
          margin-bottom: 0;
        }
        &:hover {
          color: #064854;
        }
      }
    }
  }
  &.isFocus {
    background-color: #fff;
    color: #333;
    .seach-input {
      color: #333;
      &::placeholder {
        color: rgba(51, 51, 51, 0.5);
      }
    }
    .search-wrappper {
      display: block;
    }
  }
}
</style>
