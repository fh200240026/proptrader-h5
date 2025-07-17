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
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  transition: all 0.3s;
  height: 0.64rem;
  padding: 0 0.2rem;
  background: rgb(255 255 255 / 8%);
  border: 1px solid rgb(255 255 255 / 15%);
  border-radius: 0.12rem;

  .search-icon {
    height: 0.28rem;
    padding: 0 0.24rem;
    color: #fff;
  }

  .seach-input {
    flex: 1;
    height: 100%;
    background-color: transparent;
    border: none;
    color: #fff;
    outline: unset;
    font-size: 0.2rem;

    &::placeholder {
      color: #8297c0;
    }
  }

  .search-wrappper {
    position: absolute;
    top: calc(100% + 0.12rem);
    left: 0;
    z-index: 99;
    display: none;
    width: 100%;
    padding: 0.32rem;
    background-color: #fff;
    border-radius: 0.1rem;

    .search-list {
      color: #333;
      font-size: 0.12rem;
      max-height: 2.3rem;
      overflow-y: auto;

      .search-item {
        margin-bottom: 0.12rem;
        cursor: pointer;
        font-size: 0.2rem;
        font-weight: 500;

        :deep(.highlight) {
          color: #3b76ec;
          font-family: $font-family-sf-bold;
          font-weight: 700;
        }

        &:last-child {
          margin-bottom: 0;
        }

        &:hover {
          color: #3b76ec;
        }
      }
    }
  }

  &.isFocus {
    background-color: #fff;
    color: #fff;

    .seach-input {
      color: #fff;

      &::placeholder {
        color: #8297c0;
        font-size: 0.18rem;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
      }
    }

    .search-wrappper {
      display: block;
    }
  }
}
</style>
