<template>
  <div v-outside="handleBlur" class="search-con" :class="{ isFocus }" @click="handleFocus">
    <el-icon class="search-icon" size="0.28rem" color="#fff">
      <Search />
    </el-icon>
    <input v-model="value" class="seach-input" :placeholder="t('PC_SEARCH.WRITE_HRER')" />
    <el-icon v-if="value" class="clear-icon" @click.stop="handleClear" size="0.28rem">
      <CircleClose />
    </el-icon>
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
import { Search, CircleClose } from '@element-plus/icons-vue'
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

const handleClear = () => {
  value.value = ''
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
  height: 0.32rem;
  background-color: rgb(255 255 255 / 40%);
  border-radius: 0.1rem;
  transition: all 0.3s;

  .search-icon {
    margin-right: 0.2rem;
    color: #fff;
    font-size: 0.28rem;
  }

  .seach-input {
    flex: 1;
    height: 100%;
    color: #fff;
    font-size: 0.2rem;
    background-color: transparent;
    border: none;
    outline: unset;

    &::placeholder {
      color: $primary-light-blue;
    }
  }

  .clear-icon {
    margin-right: 0.2rem;
    color: $primary-light-blue;
    cursor: pointer;
    transition: color 0.3s;

    &:hover {
      color: #fff;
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
        font-size: 0.2rem;
        font-weight: 500;
        margin-bottom: 0.12rem;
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
          color: $primary-color;
        }
      }
    }
  }

  &.isFocus {
    background-color: #fff;
    color: $primary-light-blue;

    .search-icon {
      color: $primary-light-blue;
    }

    .seach-input {
      color: $primary-light-blue;

      &::placeholder {
        color: $primary-light-blue;
        font-size: 0.18rem;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
      }
    }

    .clear-icon {
      color: $primary-light-blue;

      &:hover {
        color: #666;
      }
    }

    .search-wrappper {
      display: block;
    }
  }
}
</style>
