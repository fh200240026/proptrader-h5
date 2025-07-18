<template>
  <el-dialog
    v-model="dialogVisible"
    :title="''"
    :show-close="true"
    width="800px"
    center
    :align-center="true"
    class="pc-login-credentials-dialog-custom"
    :close-on-click-modal="false"
  >
    <div v-el-loading="{ show: isLoadingLinks, height: '100%' }" class="login-credentials-content">
      <!-- 内部标题 -->
      <h2 class="dialog-inner-title">{{ platformInfo.title }}</h2>

      <div class="credentials-container">
        <div v-for="item in credentialItems" :key="item.type" class="credential-row">
          <span class="credential-label">
            {{ item.label }}
            <el-tooltip
              v-if="item.tooltipContent"
              :content="item.tooltipContent"
              placement="bottom-start"
              effect="light"
              :popper-style="tooltipStyle"
              class="tooltip-wrapper"
            >
              <el-icon class="info-icon">
                <WarningFilled />
              </el-icon>
            </el-tooltip>
          </span>
          <div class="credential-value-area">
            <div class="value-with-icon">
              <el-icon
                v-if="item.type.includes('password')"
                class="eye-icon"
                @click="toggleVisibility(item.type)"
              >
                <View v-if="getVisibilityState(item.type)" />
                <Hide v-else />
              </el-icon>
              <span class="value-text">
                {{ item.type.includes('password') ? item.displayValue : item.value }}
              </span>
              <el-tooltip :content="t('COMMON.COPY')" placement="top">
                <el-button
                  class="copy-button"
                  type="primary"
                  link
                  @click="copyText(item.valueToCopy)"
                >
                  <el-icon><DocumentCopy /></el-icon>
                </el-button>
              </el-tooltip>
            </div>
            <div class="actions">
              <el-button
                v-if="item.canChange"
                size="small"
                class="change-button"
                @click="handleChangePassword(item.type)"
              >
                <el-icon><Edit /></el-icon>
                {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.CHANGE') }}
              </el-button>
            </div>
          </div>
        </div>
      </div>

      <div class="download-section">
        <div class="platform-title">
          <img :src="platformInfo.icon" class="platform-icon" />
          <span>{{ platformInfo.name }}</span>
          <div
            v-if="platformData.tradePlatform === 1"
            class="fortex-login-guide"
            @click="showVideoDialog = true"
          >
            {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.FORTEX_LOGIN_GUIDE') }}
          </div>
        </div>
        <div class="download-buttons">
          <el-button
            type="primary"
            class="platform-button windows"
            @click="handleDownload('windows')"
          >
            <el-icon><Monitor /></el-icon>
            Windows
          </el-button>
          <el-button type="primary" class="platform-button ios" @click="handleDownload('ios')">
            <el-icon><Iphone /></el-icon>
            iPhone/iPad
          </el-button>
          <el-button type="primary" class="platform-button mac" @click="handleDownload('ios')">
            <el-icon><Apple /></el-icon>
            Mac OS
          </el-button>
          <el-button
            type="primary"
            class="platform-button android"
            @click="handleDownload('android')"
          >
            <el-icon><Cellphone /></el-icon>
            Android/Tablet
          </el-button>
          <el-button type="primary" class="platform-button web" @click="handleDownload('web')">
            <el-icon><Connection /></el-icon>
            WEB
          </el-button>
        </div>
      </div>
    </div>
  </el-dialog>

  <!-- 修改密码对话框 -->
  <PCChangePasswordDialog
    v-model:visible="showChangePasswordDialog"
    :type="changePasswordType"
    :login="getLoginFromAccount"
    @password-updated="handlePasswordUpdated"
  />

  <!-- 视频播放弹窗 -->
  <PCVideoDialog v-model:visible="showVideoDialog" :video-url="fortexVideoUrl" />
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { getPasswordApi } from '@/server/api/get-password'
import { getDownloadLinkApi } from '@/server/api/get-download-link'
import {
  View,
  Hide,
  Download,
  DocumentCopy,
  Monitor,
  Apple,
  Iphone,
  Cellphone,
  Connection,
  Edit,
  WarningFilled
} from '@element-plus/icons-vue'
import PCChangePasswordDialog from './PCChangePasswordDialog.vue'
import PCVideoDialog from './PCVideoDialog.vue'

const { t } = useI18n()

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  account: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:visible', 'change-password', 'close'])

const dialogVisible = ref(false)
const passwords = ref({ passMain: '', passInvestor: '' })

// 视频弹窗
const showVideoDialog = ref(false)
const fortexVideoUrl = 'https://v-prop.s3.us-east-1.amazonaws.com/20250707-173117.mp4'

// 统一的tooltip样式
const tooltipStyle = computed(() => {
  return {
    width: '350px',
    maxWidth: '350px'
  }
})
const downloadLinks = ref({
  windows: '',
  mac: '',
  ios: '',
  android: '',
  web: 'https://webtrading.vebson.com' // web链接固定
})
const isLoadingLinks = ref(false)

// 平台信息
const platformData = ref({
  tradePlatform: 0,
  host: '',
  androidUrl: '',
  iosUrl: '',
  webUrl: '',
  winUrl: ''
})

// 图标资源
const mt5Icon = new URL('@/assets/images/platform-mt5@2x.png', import.meta.url).href
const fortexIcon = new URL('@/assets/images/platform-fortex.png', import.meta.url).href

// 计算平台信息
const platformInfo = computed(() => {
  const isMT5 = platformData.value.tradePlatform === 0

  return {
    name: isMT5 ? 'MT5' : 'Fortex',
    title: isMT5
      ? t('ACCOUNT_LIST.CREDENTIALS_DIALOG.TITLE')
      : `Fortex ${t('ACCOUNT_LIST.CREDENTIALS_DIALOG.TITLE')}`,
    icon: isMT5 ? mt5Icon : fortexIcon,
    serverLabel: isMT5
      ? t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.SERVER')
      : t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.HOST'),
    host: platformData.value.host
  }
})

const resetPasswords = () => {
  passwords.value.passMain = ''
  passwords.value.passInvestor = ''
}

// 重置平台数据
const resetPlatformData = () => {
  platformData.value = {
    tradePlatform: 0,
    host: '',
    androidUrl: '',
    iosUrl: '',
    webUrl: '',
    winUrl: ''
  }
}

watch(
  () => props.visible,
  async newVal => {
    dialogVisible.value = newVal
    if (newVal) {
      masterPasswordVisible.value = false
      readOnlyPasswordVisible.value = false
      resetPasswords()
      resetPlatformData()
      await fetchPasswords()
    }
  },
  { immediate: true }
)

watch(
  () => dialogVisible.value,
  newVal => {
    if (props.visible !== newVal) {
      emit('update:visible', newVal)
      if (!newVal) {
        emit('close')
      }
    }
  }
)

const masterPasswordVisible = ref(false)
const readOnlyPasswordVisible = ref(false)

const getLoginFromAccount = computed(() => {
  if (!props.account) return ''
  return props.account.step1Login || props.account.step2Login || props.account.step3Login || ''
})

const fetchPasswords = async () => {
  const login = getLoginFromAccount.value
  if (!login) {
    resetPasswords()
    resetPlatformData()
    return
  }

  try {
    const response = await getPasswordApi(login)
    if (response?.data) {
      passwords.value.passMain = response.data.passMain || ''
      passwords.value.passInvestor = response.data.passInvestor || ''

      // 更新平台相关信息
      platformData.value = {
        tradePlatform: response.data.tradePlatform || 0,
        host: response.data.host || '',
        androidUrl: response.data.androidUrl || '',
        iosUrl: response.data.iosUrl || '',
        webUrl: response.data.webUrl || '',
        winUrl: response.data.winUrl || ''
      }
    } else {
      resetPasswords()
      resetPlatformData()
    }
  } catch (error) {
    console.error('Failed to fetch passwords:', error)
    ElMessage.error(t('ERRORS.FETCH_PASSWORDS_ERROR') || 'Failed to fetch passwords')
    resetPasswords()
    resetPlatformData()
  }
}

// 获取下载链接
const fetchDownloadLinks = async () => {
  // if (isLoadingLinks.value) return

  try {
    isLoadingLinks.value = true
    const response = await getDownloadLinkApi()
    if (response?.data) {
      downloadLinks.value = {
        ...downloadLinks.value,
        windows: response.data.windows || '',
        mac: response.data.mac || '',
        ios: response.data.ios || '',
        android: response.data.android || ''
      }
    }
  } catch (error) {
    console.error('Failed to fetch download links:', error)
    ElMessage.error(t('ERRORS.FETCH_DOWNLOAD_LINKS') || 'Failed to fetch download links')
  } finally {
    isLoadingLinks.value = false
  }
}

// 在组件挂载时获取下载链接
onMounted(() => {
  fetchDownloadLinks()
})

const getVisibilityState = type => {
  if (type === 'master-password') return masterPasswordVisible.value
  if (type === 'read-only-password') return readOnlyPasswordVisible.value
  return false
}

const toggleVisibility = type => {
  if (type === 'master-password') {
    masterPasswordVisible.value = !masterPasswordVisible.value
  } else if (type === 'read-only-password') {
    readOnlyPasswordVisible.value = !readOnlyPasswordVisible.value
  }
}

const credentialItems = computed(() => {
  const loginValue = getLoginFromAccount.value
  const masterPassValue = passwords.value.passMain
  const readOnlyPassValue = passwords.value.passInvestor
  const serverValue = platformInfo.value.host || t('ACCOUNT_LIST.CREDENTIALS_DIALOG.SERVER_NAME')

  return [
    {
      label: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.LOGIN'),
      type: 'login',
      value: loginValue,
      valueToCopy: loginValue,
      canChange: false
    },
    {
      label: `${t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.MASTER_PASSWORD')}:`,
      type: 'master-password',
      value: masterPassValue,
      displayValue: masterPasswordVisible.value ? masterPassValue : '******',
      valueToCopy: masterPassValue,
      canChange: true,
      tooltipContent: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.TOOLTIPS.MASTER_PASSWORD')
    },
    {
      label: `${t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.READ_ONLY_PASSWORD')}:`,
      type: 'read-only-password',
      value: readOnlyPassValue,
      displayValue: readOnlyPasswordVisible.value ? readOnlyPassValue : '******',
      valueToCopy: readOnlyPassValue,
      canChange: true,
      tooltipContent: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.TOOLTIPS.READ_ONLY_PASSWORD')
    },
    {
      label: platformInfo.value.serverLabel,
      type: 'server',
      value: serverValue,
      valueToCopy: serverValue,
      canChange: false
    }
  ]
})

const copyText = text => {
  if (!text) {
    ElMessage.error(t('COMMON.OPERATION_FAILED'))
    return
  }
  navigator.clipboard
    .writeText(text)
    .then(() => {
      ElMessage.success(t('COMMON.COPY_SUCCESS'))
    })
    .catch(() => {
      ElMessage.error(t('COMMON.COPY_FAILED'))
    })
}

const showChangePasswordDialog = ref(false)
const changePasswordType = ref('')

const handleChangePassword = type => {
  changePasswordType.value = type
  nextTick(() => {
    showChangePasswordDialog.value = true
  })
}

const handlePasswordUpdated = async () => {
  ElMessage.success(t('COMMON.PASSWORD_UPDATED'))
  await fetchPasswords()
  emit('change-password', changePasswordType.value)
}

const handleDownload = platform => {
  // 优先使用API返回的下载链接
  let link = ''

  if (platform === 'windows' && platformData.value.winUrl) {
    link = platformData.value.winUrl
  } else if (platform === 'android' && platformData.value.androidUrl) {
    link = platformData.value.androidUrl
  } else if (platform === 'ios' && platformData.value.iosUrl) {
    link = platformData.value.iosUrl
  } else if (platform === 'web' && platformData.value.webUrl) {
    link = platformData.value.webUrl
  } else {
    // 如果API没有返回对应链接，使用默认链接
    const defaultLinks = {
      windows: downloadLinks.value.windows,
      mac: downloadLinks.value.mac,
      android: downloadLinks.value.android,
      ios: downloadLinks.value.ios,
      web: 'https://webtrading.vebson.com'
    }
    link = defaultLinks[platform]
  }

  if (link) {
    try {
      window.open(link, '_blank')
    } catch (error) {
      console.error('Failed to open download link:', error)
      ElMessage.error(t('ERRORS.OPEN_DOWNLOAD_LINK'))
    }
  } else {
    ElMessage.error(t('ERRORS.DOWNLOAD_LINK_NOT_AVAILABLE'))
  }
}
</script>

<style lang="scss" scoped>
.pc-login-credentials-dialog-custom {
  font-family: $font-family-sf-ui-display;
  border-radius: 12px !important;

  * {
    font-family: $font-family-sf-ui-display;
  }

  .login-credentials-content {
    padding: 0 25px 12px;
  }

  .dialog-inner-title {
    margin: 0 0 20px;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    text-align: left;
    padding-top: 5px;
  }

  .credentials-container {
    border: 1px solid $bg-dark-14;
    border-radius: 12px;
    padding: 5px;
    background-color: $bg-dark-12;
  }

  .credential-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    border-bottom: 1px solid $bg-dark-14;

    &:first-child {
      padding-top: 12px;
    }

    &:last-of-type {
      border-bottom: none;
      padding-bottom: 12px;
    }

    .credential-label {
      display: flex;
      align-items: center;
      min-width: 180px;
      color: #fff;
      font-size: 14px;
      font-weight: 500;
      flex-shrink: 0;
      gap: 6px;

      .info-icon {
        color: #fff;
        font-size: 16px;
        cursor: pointer;

        &:hover {
          color: $primary-color-pc;
        }
      }
    }

    .credential-value-area {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-grow: 1;
      margin-left: 10px;

      .value-with-icon {
        display: flex;
        align-items: center;

        .value-text {
          display: inline-flex;
          align-items: center;
          color: #ffffff;
          font-family: 'Roboto Mono', monospace;
          font-size: 14px;
        }

        .eye-icon {
          color: #ffffff;
          font-size: 16px;
          cursor: pointer;
          margin-right: 6px;

          &:hover {
            color: $primary-color-pc;
          }
        }

        .copy-button {
          padding: 0 5px;
          color: #ffffff;
          font-size: 16px;
          margin-left: 5px;

          &:hover {
            color: $primary-color-pc;
          }
        }
      }

      .actions {
        display: flex;
        align-items: center;

        .change-button {
          padding: 5px 10px;
          color: #606266;
          font-size: 12px;
          border: 1px solid #dcdfe6;
          background-color: #fff;
          border-radius: 4px;

          .el-icon {
            color: #606266;
            font-size: 14px;
            margin-right: 5px;
          }

          &:hover,
          &:active {
            border-color: $primary-color-pc;
            background-color: #f5f7fa;
            color: $primary-color-pc;

            .el-icon {
              color: $primary-color-pc;
            }
          }
        }
      }
    }
  }

  .download-section {
    margin-top: 5px;
    padding-top: 10px;
    border-top: none;

    .platform-title {
      display: flex;
      align-items: center;
      color: #fff;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 20px;
      padding-left: 5px;

      .platform-icon {
        width: 18px;
        height: 18px;
        margin-right: 8px;
      }
    }

    .fortex-login-guide {
      color: $primary-color-pc;
      font-size: 12px;
      font-weight: 500;
      margin-left: 8px;
      cursor: pointer;
      text-decoration: underline;
    }

    .download-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 0;

      .platform-button {
        padding: 8px 15px;
        color: white;
        font-size: 13px;
        font-weight: 500;
        background-color: $primary-color-pc; // 更接近图片中的粉色
        border: 1px solid $primary-color-pc;
        border-radius: 4px;
        min-width: auto;

        .el-icon {
          margin-right: 6px;
          font-size: 16px;
        }

        &:hover,
        &:active {
          opacity: 0.9;
        }
      }
    }
  }
}

// 清除默认标题头样式
:deep(.el-dialog__header) {
  height: 20px;
  padding: 15px;
  text-align: right;
  border-bottom: none;
  margin-right: 0;
}

// 隐藏标题文本但保留关闭按钮
:deep(.el-dialog__title) {
  display: none;
}

// 调整关闭按钮位置
:deep(.el-dialog__headerbtn) {
  top: 15px;
  right: 15px;
}

:deep(.el-dialog__body) {
  padding: 0 0 25px;
}
</style>
