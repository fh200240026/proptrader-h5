import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { setStoredLocale } from '@/utils/locale'
import { showToast } from 'vant'

export function useLanguageSwitch() {
  const { locale, t } = useI18n()
  const showLanguageLoadingMask = ref(false)

  // 处理语言选择
  const handleLanguageSelect = code => {
    if (code !== locale.value) {
      locale.value = code
      setStoredLocale(code)

      // 显示语言切换遮罩
      showLanguageLoadingMask.value = true
      sessionStorage.setItem('language_switching', 'true')

      setTimeout(() => {
        window.location.reload()
      }, 300)
    }
  }

  // 检查并移除遮罩层
  const checkAndRemoveLanguageMask = () => {
    if (sessionStorage.getItem('language_switching') === 'true') {
      // 不立即清除标记，而是延迟清除，确保欢迎页有机会检查标记
      setTimeout(() => {
        // 清除标记
        sessionStorage.removeItem('language_switching')
      }, 1000)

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

  return {
    showLanguageLoadingMask,
    handleLanguageSelect,
    checkAndRemoveLanguageMask
  }
}
