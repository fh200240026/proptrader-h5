<template>
  <motion.div
    v-outside="handleBlur"
    class="search-con"
    :class="{ isFocus }"
    :initial="{ opacity: 0, scale: 0.95 }"
    :in-view="{ opacity: 1, scale: 1, transition: { duration: 0.3 } }"
    @click="handleFocus"
  >
    <motion.img
      class="search-icon"
      :src="isFocus ? activedIcon : searchIcon"
      alt=""
      :initial="{ opacity: 0, rotate: -90 }"
      :in-view="{ opacity: 1, rotate: 0, transition: { duration: 0.4, delay: 0.1 } }"
    />
    <motion.input
      v-model="value"
      class="seach-input"
      :placeholder="t('PC_SEARCH.WRITE_HRER')"
      :initial="{ opacity: 0, x: 20 }"
      :in-view="{ opacity: 1, x: 0, transition: { duration: 0.4, delay: 0.2 } }"
    />
    <motion.div
      v-if="list.length > 0"
      @click.stop.prevent
      class="search-wrappper"
      :initial="{ opacity: 0, y: -10 }"
      :animate="{ opacity: 1, y: 0, transition: { duration: 0.3 } }"
    >
      <div class="search-list">
        <motion.div
          v-for="(item, index) in filterList"
          :key="item"
          class="search-item"
          :initial="{ opacity: 0, x: -20 }"
          :animate="{
            opacity: 1,
            x: 0,
            transition: {
              duration: 0.3,
              delay: index * 0.05,
              ease: 'easeOut'
            }
          }"
          @click="handleChoose(item)"
          v-html="highlightText(item)"
        ></motion.div>
      </div>
    </motion.div>
  </motion.div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { motion } from 'motion-v'
import searchIcon from '@/assets/images/pc/search.png'
import activedIcon from '@/assets/images/pc/search-actived.png'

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
