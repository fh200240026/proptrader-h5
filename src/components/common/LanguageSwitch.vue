<template>
  <div class="language-switch">
    <div class="icon-btn" @click="showLanguagePicker">
      <!-- <img class="icon-img" src="@/assets/images/icon_invite.png" alt="" /> -->
      <div class="language-box">
        <van-icon class="icon-img" size="18px" name="font-o" />
        <span class="language-text">{{ browserLocale }}</span>
      </div>
      <span class="icon-text">{{ t('PICKERS.LANGUAGE') }}</span>
    </div>

    <bottom-action-sheet
      teleport="body"
      v-model="showPopup"
      :title="t('PICKERS.LANGUAGE')"
      :options="languageOptions"
      @select="handleLanguageSelect"
      :selected-value="currentLocale"
    />

    <!-- 使用全局加载遮罩组件 -->
    <loading-mask
      v-model="showLanguageLoadingMask"
      :text="t('MESSAGES.LOADING.CHANGING_LANGUAGE')"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES } from '@/plugins/i18n'
import { setStoredLocale } from '@/utils/locale'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import LoadingMask from '@/components/common/LoadingMask.vue'
import { showToast } from 'vant'
import { getBrowserLocale } from '@/utils/locale'

const { locale, t } = useI18n()
const currentLocale = ref(locale.value)
const showPopup = ref(false)
const showLanguageLoadingMask = ref(false)
const browserLocale = getBrowserLocale()
// 当前语言文本
const currentLanguageText = computed(() => SUPPORTED_LOCALES[currentLocale.value])

// 监听locale变化，同步到currentLocale
watch(locale, newVal => {
  currentLocale.value = newVal
})

// 转换语言选项为底部操作表格式
const languageOptions = computed(() => {
  return Object.entries(SUPPORTED_LOCALES).map(([value, text]) => ({
    label: text,
    value
  }))
})

// 显示语言选择器
const showLanguagePicker = () => {
  showPopup.value = true
}

// 处理语言选择
const handleLanguageSelect = option => {
  if (option.value !== locale.value) {
    locale.value = option.value
    setStoredLocale(option.value)
    showPopup.value = false

    // 显示语言切换遮罩
    showLanguageLoadingMask.value = true
    sessionStorage.setItem('language_switching', 'true')

    setTimeout(() => {
      window.location.reload()
    }, 300)
  } else {
    showPopup.value = false
  }
}

// 检查并移除遮罩层
const checkAndRemoveLanguageMask = () => {
  if (sessionStorage.getItem('language_switching') === 'true') {
    // 清除标记
    sessionStorage.removeItem('language_switching')
    // 显示语言切换成功的提示
    showToast(t('MESSAGES.SUCCESS.LANGUAGE_CHANGED'))
  }
  // 确保加载遮罩不显示
  showLanguageLoadingMask.value = false
}

// 页面加载时检查是否需要清除遮罩
onMounted(() => {
  checkAndRemoveLanguageMask()
})
</script>

<style lang="scss">
.language-change-mask {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgb(0 0 0 / 70%);

  .loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 3px solid #fff;
    border-top-color: transparent;
    border-radius: 50%;
    animation: language-change-spin 0.8s linear infinite;
  }

  .loading-text {
    color: #fff;
    font-size: 16px;
  }
}

@keyframes language-change-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>

<style lang="scss" scoped>
.language-switch {
  display: flex;
  align-items: center;
}

.icon-btn {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
  width: auto;
  min-width: 50px;
  height: 40px;
  padding: 4px 8px;
  border: 0.5px solid rgb(255 255 255 / 50%);
  border-radius: 8px;
  cursor: pointer;

  .icon-img {
    color: #fff;
  }

  img {
    width: 16px;
    height: 16px;
    margin-top: 3px;
  }

  &:active {
    opacity: 0.8;
  }
}

.language-box {
  display: flex;
  align-items: center;
  gap: 4px;

  .language-text {
    color: #fff;
    font-family: $font-family-sf;
    font-size: 10px;
    font-weight: 500;
  }
}

.icon-text {
  color: #fff;
  font-family: $font-family-sf;
  font-size: 10px;
  font-weight: 500;
}
</style>
