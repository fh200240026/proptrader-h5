<template>
  <!-- Language Switcher -->
  <el-dropdown
    class="language-dropdown"
    popper-class="language-dropdown-popper"
    placement="bottom-end"
    @command="handleLanguageCommand"
  >
    <div class="language-trigger">
      <img :src="languageSwitchIcon" alt="Language" class="language-icon" />
    </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item
          v-for="(name, code) in SUPPORTED_LOCALES_NAME"
          :key="code"
          :command="code"
          class="language-dropdown-item"
        >
          <img class="flag-icon" :src="getFlagIcon(code)" alt="" />
          <span>{{ name }}</span>
          <span v-if="isLocaleMatch(currentLocale, code)" class="check-icon">
            <el-icon color="#3b82f6"><Select /></el-icon>
          </span>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES_NAME, SUPPORTED_LOCALES_MAP } from '@/constants/enums'
import { useLanguageSwitch } from '@/composables/useLanguageSwitch'
import languageSwitchIcon from '@/assets/images/common/language-switch.png'
import { Select } from '@element-plus/icons-vue'

const { locale } = useI18n()

// 语言切换相关
const { handleLanguageSelect, FLAGS } = useLanguageSwitch()
const currentLocale = computed(() => locale.value)
const currentLocaleName = computed(() => SUPPORTED_LOCALES_NAME[currentLocale.value])

// 获取国旗图标
const getFlagIcon = code => {
  const mappedCode = SUPPORTED_LOCALES_MAP[code] || 'en-US'
  return FLAGS[mappedCode] || FLAGS['en-US']
}

// 检查语言代码是否匹配
const isLocaleMatch = (code1, code2) => {
  return SUPPORTED_LOCALES_MAP[code1] === SUPPORTED_LOCALES_MAP[code2]
}

const handleLanguageCommand = code => {
  sessionStorage.setItem('language_switching', 'true')
  handleLanguageSelect(code)
}
</script>

<style lang="scss" scoped>
// 全局语言下拉菜单样式
.language-dropdown-popper {
  position: relative;
  border: 0.01rem solid rgba(#4e89ff, 0.2) !important;
  border-radius: 0.1rem !important;
  background: linear-gradient(
    135deg,
    rgb(255 255 255 / 2%) 6.76%,
    rgb(255 255 255 / 6%) 100%
  ) !important;
  backdrop-filter: blur(0.213rem) !important;
  overflow: hidden !important;

  &::before {
    position: absolute;
    top: -0.65rem;
    left: -0.57rem;
    width: 1.3rem;
    height: 1.3rem;
    background: #05f;
    content: '';
    opacity: 0.3;
    filter: blur(0.4rem);
  }

  .el-dropdown-menu {
    background-color: transparent !important;
    border: none;
    padding: 0 !important;
    min-width: 0.8rem !important;
  }

  .language-dropdown-item {
    display: flex !important;
    align-items: center !important;
    gap: 0.08rem !important;
    min-width: 2rem !important;
    height: 0.48rem !important;
    padding: 0 0.16rem !important;
    color: #fff !important;
    font-size: 0.14rem !important;
    font-weight: 400 !important;
    background-color: transparent !important;

    &:hover {
      background-color: rgb(255 255 255 / 10%) !important;
    }

    &.is-divided {
      border-top: 0.01rem solid rgb(255 255 255 / 20%) !important;
    }

    .flag-icon {
      width: 0.16rem !important;
      height: 0.16rem !important;
      border-radius: 0.02rem !important;
    }

    .dropdown-icon {
      width: 0.24rem;
      height: 0.24rem;
    }

    .check-icon {
      position: absolute !important;
      right: 0.12rem !important;
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;

      .el-icon {
        font-size: 0.16rem !important;
      }
    }

    // 用户菜单特殊样式
    .el-icon:first-child {
      font-size: 0.14rem !important;
      margin-right: 0.04rem !important;
    }
  }

  .el-popper__arrow {
    display: none !important;
  }
}

// 语言切换器样式
.language-dropdown {
  .language-trigger {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 0.36rem;
    height: 0.36rem;
    cursor: pointer;
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    border-radius: 0.08rem;
    background: transparent !important;
    transition: background-color 0.3s ease;

    &:hover {
      background-color: rgb(255 255 255 / 10%) !important;
      border: none !important;
      box-shadow: none !important;
    }

    &:focus {
      border: none !important;
      outline: none !important;
      box-shadow: none !important;
    }

    .language-icon {
      width: 0.3rem;
      height: 0.3rem;
    }
  }
}
</style>
