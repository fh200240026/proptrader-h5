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
      <h2 class="dialog-inner-title">{{ currentPlatformInfo.title }}</h2>

      <!-- 平台切换选项卡 -->
      <div class="platform-tabs">
        <div
          v-for="platform in availablePlatforms"
          :key="platform.value"
          class="platform-tab-wrapper"
          :class="{ active: selectedPlatform === platform.value }"
          @click="switchPlatform(platform.value)"
        >
          <div class="platform-tab">
            <template v-if="platform.value === 2">
              <el-icon class="tab-icon"><Connection /></el-icon>
            </template>
            <template v-else>
              <img :src="platform.icon" class="tab-icon" />
            </template>
            <span>{{ platform.name }}</span>
          </div>
        </div>
      </div>

      <!-- Fortex 登录指引 -->
      <div v-if="selectedPlatform === 1" class="fortex-login-guide-container">
        <span class="guide-text" @click="showVideoDialog = true">
          {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.FORTEX_LOGIN_GUIDE') }}
        </span>
        <el-icon class="info-icon"><WarningFilled /></el-icon>
      </div>

      <!-- 下载/跳转区域 -->
      <div v-if="!isFreeChallenge || selectedPlatform !== 0" class="download-section">
        <div v-if="selectedPlatform !== 2" class="download-buttons">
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
        </div>
      </div>

      <!-- 免费账户MT5平台显示限制提示和推荐产品 -->
      <div v-if="isFreeChallenge && selectedPlatform === 0" class="free-mt5-restriction">
        <div class="restriction-message">
          {{ freeMt5RestrictionText }}
        </div>

        <!-- 推荐产品列表 -->
        <div class="recommended-products">
          <div v-for="(product, index) in recommendedProducts" :key="index" class="product-item">
            <div class="product-info">
              <h3 class="product-title">{{ product.title }}</h3>
              <div class="product-details">
                <span class="balance">{{ product.balance }}</span>
                <span class="type">{{ product.type }}</span>
              </div>
            </div>
            <div class="product-action">
              <div class="price-tag">{{ product.priceTag }}</div>
              <el-button type="primary" class="buy-button"> Buy Now </el-button>
            </div>
          </div>
        </div>
      </div>

      <!-- 免费账户Fortex平台或非免费账户显示正常凭证信息 -->
      <div v-else class="credentials-container">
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
                <QuestionFilled />
              </el-icon>
            </el-tooltip>
          </span>
          <div class="credential-value-area">
            <span class="value-text">
              {{ item.type.includes('password') ? item.displayValue : item.value }}
            </span>
            <div class="actions">
              <el-button
                v-if="item.canChange"
                type="primary"
                link
                class="action-icon"
                @click="handleChangePassword(item.type)"
              >
                <el-icon><Edit /></el-icon>
              </el-button>

              <el-tooltip :content="t('COMMON.COPY')" placement="top">
                <el-button
                  class="action-icon"
                  type="primary"
                  link
                  @click="copyText(item.valueToCopy)"
                >
                  <el-icon><CopyDocument /></el-icon>
                </el-button>
              </el-tooltip>

              <el-icon
                v-if="item.type.includes('password')"
                class="action-icon eye-icon"
                @click="toggleVisibility(item.type)"
              >
                <View v-if="getVisibilityState(item.type)" />
                <Hide v-else />
              </el-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Web平台跳转按钮 -->
      <div v-if="selectedPlatform === 2" class="web-start-wrapper">
        <el-button type="primary" class="start-web-button" @click="handleDownload('web')">
          Start Trading Now
        </el-button>
      </div>
    </div>
  </el-dialog>

  <!-- 修改密码对话框 -->
  <PCChangePasswordDialog
    v-model:visible="showChangePasswordDialog"
    :type="changePasswordType"
    :login="props.login"
    @password-updated="handlePasswordUpdated"
  />

  <!-- 视频播放弹窗 -->
  <PCVideoDialog
    v-model:visible="showVideoDialog"
    :video-url="fortexVideoUrl"
    :showUnderstoodButton="true"
  />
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
  CopyDocument,
  Monitor,
  Apple,
  Iphone,
  Cellphone,
  Connection,
  Edit,
  WarningFilled,
  QuestionFilled
} from '@element-plus/icons-vue'
import PCChangePasswordDialog from './PCChangePasswordDialog.vue'
import PCVideoDialog from './PCVideoDialog.vue'
import { ACCOUNT_TYPE_METHOD } from '@/constants/enums'

const { t } = useI18n()

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  login: {
    type: String,
    default: ''
  },
  account: {
    type: Object,
    default: () => ({})
  },
  credentialsData: {
    type: Object,
    default: null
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
  tradePlatform: null,
  host: '',
  androidUrl: '',
  iosUrl: '',
  webUrl: '',
  winUrl: ''
})

// 选中的平台
const selectedPlatform = ref(0) // 0: MT5, 1: Fortex

// 可用的平台列表
const availablePlatforms = computed(() => {
  const mt5Platform = { value: 0, name: 'MT5', icon: mt5Icon }
  const fortexPlatform = { value: 1, name: 'forex', icon: fortexIcon }
  const webPlatform = { value: 2, name: 'web' }

  // 免费账户，显示所有平台选项
  if (isFreeChallenge.value) {
    return [fortexPlatform, webPlatform, mt5Platform]
  }

  // 非免费账户，根据getPasswordApi返回的平台类型显示
  if (platformData.value.tradePlatform === 0) {
    return [mt5Platform, webPlatform]
  }
  if (platformData.value.tradePlatform === 1) {
    return [fortexPlatform, webPlatform]
  }

  // 如果 platformData.value.tradePlatform 为 null (加载中或失败), 则不显示任何平台
  return []
})

// 当前平台数据
const currentPlatformData = computed(() => {
  if (selectedPlatform.value === 1) {
    // Fortex 平台数据
    return { ...platformData.value, tradePlatform: 1 }
  }
  if (selectedPlatform.value === 0) {
    // MT5 平台数据
    return { ...platformData.value, tradePlatform: 0 }
  }
  // WEB 平台不需要平台信息
  return { ...platformData.value }
})

// 图标资源
const mt5Icon = new URL('@/assets/images/platform-mt5@2x.png', import.meta.url).href
const fortexIcon = new URL('@/assets/images/platform-fortex.png', import.meta.url).href

// 计算当前平台信息
const currentPlatformInfo = computed(() => {
  const isMT5 = selectedPlatform.value === 0
  const isWeb = selectedPlatform.value === 2

  return {
    name: isWeb ? 'WEB' : isMT5 ? 'MT5' : 'Fortex',
    title: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.TITLE'),
    icon: isWeb ? '' : isMT5 ? mt5Icon : fortexIcon,
    serverLabel: isMT5
      ? t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.SERVER')
      : t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.HOST'),
    host: currentPlatformData.value.host
  }
})

// 判断是否为免费挑战
const isFreeChallenge = computed(() => {
  return props.account?.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT
})

// 免费账户MT5限制说明（写死文案，后续统一抽取到i18n）
const freeMt5RestrictionText =
  'Free challenge accounts cannot be used with the MT5 platform. If you wish to use MT5, we recommend purchasing the following challenge products:'

// 推荐产品数据（写死文案，后续统一抽取到i18n）
const recommendedProducts = computed(() => [
  {
    title: 'Instant Account',
    balance: 'Balance: 500USD',
    type: 'Type: VBS Pro',
    priceTag: 'Just $ 9.9'
  },
  {
    title: '2 Step Account',
    balance: 'Balance: 2000USD',
    type: 'Type: VBS Pro',
    priceTag: 'Just $ 9.9'
  },
  {
    title: 'Climber Account',
    balance: 'Balance: 2000USD',
    type: 'Type: VBS Pro',
    priceTag: 'Step 1 $ 2.99'
  }
])

const resetPasswords = () => {
  passwords.value.passMain = ''
  passwords.value.passInvestor = ''
}

// 重置平台数据
const resetPlatformData = () => {
  platformData.value = {
    tradePlatform: null,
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

      // 初始化平台选择
      if (isFreeChallenge.value) {
        // 免费账户默认选中 Fortex
        selectedPlatform.value = 1
      } else {
        // 非免费账户根据API返回的平台类型选中
        selectedPlatform.value = platformData.value.tradePlatform
      }
    }
  },
  { immediate: true }
)

// 监听账户类型和平台选择的变化，用于免费账户的特殊处理
watch(
  () => [props.account?.type, selectedPlatform.value],
  ([accountType, platform]) => {
    // 如果是免费账户且选择了MT5，可以在这里添加特殊逻辑
    if (accountType === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT && platform === 0) {
      // 免费账户选择MT5时的特殊处理
      console.log('Free account selected MT5 platform')
    }
  }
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

const fetchPasswords = async () => {
  // 优先使用传递的凭证数据，避免重复调用API
  if (props.credentialsData) {
    const data = props.credentialsData
    passwords.value.passMain = data.passMain || ''
    passwords.value.passInvestor = data.passInvestor || ''

    // 更新平台相关信息
    platformData.value = {
      tradePlatform: data.tradePlatform ?? 0,
      host: data.host || '',
      androidUrl: data.androidUrl || '',
      iosUrl: data.iosUrl || '',
      webUrl: data.webUrl || '',
      winUrl: data.winUrl || ''
    }
    return
  }

  // 如果没有传递数据，则调用API获取
  const login = props.login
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
        tradePlatform: response.data.tradePlatform ?? 0,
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
  const loginValue = props.login
  const masterPassValue = passwords.value.passMain
  const readOnlyPassValue = passwords.value.passInvestor
  const serverValue =
    currentPlatformInfo.value.host || t('ACCOUNT_LIST.CREDENTIALS_DIALOG.SERVER_NAME')

  return [
    {
      label: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.LOGIN'),
      type: 'login',
      value: loginValue,
      valueToCopy: loginValue,
      canChange: false
    },
    {
      label: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.MASTER_PASSWORD'),
      type: 'master-password',
      value: masterPassValue,
      displayValue: masterPasswordVisible.value ? masterPassValue : '******',
      valueToCopy: masterPassValue,
      canChange: true,
      tooltipContent: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.TOOLTIPS.MASTER_PASSWORD')
    },
    // {
    //   label: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.READ_ONLY_PASSWORD'),
    //   type: 'read-only-password',
    //   value: readOnlyPassValue,
    //   displayValue: readOnlyPasswordVisible.value ? readOnlyPassValue : '******',
    //   valueToCopy: readOnlyPassValue,
    //   canChange: true,
    //   tooltipContent: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.TOOLTIPS.READ_ONLY_PASSWORD')
    // },
    {
      label: currentPlatformInfo.value.serverLabel,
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

// 平台切换函数
const switchPlatform = platformValue => {
  selectedPlatform.value = platformValue
  // Fortex: 1, MT5: 0, WEB: 2（不需要设置tradePlatform）
  if (platformValue === 1) {
    platformData.value.tradePlatform = 1
  } else if (platformValue === 0) {
    platformData.value.tradePlatform = 0
  }
}

const handleDownload = platform => {
  // 优先使用API返回的下载链接
  let link = ''

  if (platform === 'windows' && currentPlatformData.value.winUrl) {
    link = currentPlatformData.value.winUrl
  } else if (platform === 'android' && currentPlatformData.value.androidUrl) {
    link = currentPlatformData.value.androidUrl
  } else if (platform === 'ios' && currentPlatformData.value.iosUrl) {
    link = currentPlatformData.value.iosUrl
  } else if (platform === 'web' && currentPlatformData.value.webUrl) {
    link = currentPlatformData.value.webUrl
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

  .free-mt5-restriction {
    margin-bottom: 20px;

    .restriction-message {
      padding: 15px;
      margin-bottom: 20px;
      background: #2c3e50;
      border-radius: 8px;
      color: white;
      font-size: 14px;
      line-height: 1.5;
      text-align: center;
    }

    .recommended-products {
      display: flex;
      flex-direction: column;
      gap: 12px;

      .product-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px;
        background: $bg-dark-12;
        border: 1px solid $bg-dark-14;
        border-radius: 8px;

        .product-info {
          flex: 1;

          .product-title {
            margin: 0 0 8px;
            color: white;
            font-size: 16px;
            font-weight: 600;
          }

          .product-details {
            display: flex;
            flex-direction: column;
            gap: 4px;

            .balance,
            .type {
              color: rgb(255 255 255 / 80%);
              font-size: 12px;
            }
          }
        }

        .product-action {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;

          .price-tag {
            padding: 4px 8px;
            background: #e74c3c;
            border-radius: 4px;
            color: white;
            font-size: 12px;
            font-weight: 500;
          }

          .buy-button {
            padding: 8px 16px;
            background: $primary-color-pc;
            border: none;
            border-radius: 6px;
            color: white;
            font-size: 14px;
            font-weight: 500;

            &:hover {
              opacity: 0.9;
            }
          }
        }
      }
    }
  }

  .free-challenge-panel {
    padding: 15px;
    margin-bottom: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 8px;
    color: white;

    .challenge-info {
      display: flex;
      align-items: center;
      gap: 12px;

      .free-badge {
        padding: 4px 8px;
        background: rgb(255 255 255 / 20%);
        border-radius: 4px;
        font-size: 12px;
        font-weight: 500;
      }

      .challenge-description {
        margin: 0;
        font-size: 14px;
        opacity: 0.9;
      }
    }
  }

  .platform-tabs {
    display: flex;
    gap: 12px;
    justify-content: center;
    margin-bottom: 20px;

    .platform-tab-wrapper {
      flex: 1;
      padding: 6px;
      border: 1px solid rgb(0 0 0 / 10%);
      transition: border-color 0.3s ease;
      cursor: pointer;
      border-radius: 12px;
      background: rgb(255 255 255 / 5%);

      &:hover {
        opacity: 0.8;
      }

      &.active {
        border-color: $primary-color-pc;
        background: rgb(59 118 236 / 30%);
      }
    }

    .platform-tab {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      padding: 10px 24px;
      border-radius: 6px;
      background: white;
      color: #666;
      font-size: 14px;
      font-weight: 500;
      border: 1px solid rgb(0 0 0 / 15%);
      transition: all 0.3s ease;

      .tab-icon {
        width: 20px;
        height: 20px;
        opacity: 0.7;
        transition: opacity 0.3s ease;
      }
    }
  }

  .web-start-wrapper {
    display: flex;
    justify-content: center;
    margin-top: 30px;

    .start-web-button {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 227px;
      height: 48px;
      padding: 23px 0;
      background: $primary-color;
      color: white;
      font-size: 16px;
      font-weight: 600;
      min-height: 48px;
      max-width: 400px;
      border: none;
      border-radius: 8px;
      gap: 10px;

      &:hover {
        opacity: 0.8;
      }
    }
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
    padding: 5px;
    border-radius: 12px;
    background: rgb(255 255 255 / 8%);
  }

  .credential-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;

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
      justify-content: flex-end;
      align-items: center;
      flex-grow: 1;
      margin-left: 10px;
      gap: 12px;

      .actions {
        display: flex;
        align-items: center;
        gap: 8px;

        .action-icon {
          margin: 0;
          color: #fff;
          font-size: 16px;
          cursor: pointer;

          &:hover {
            color: $primary-color-pc;
          }
        }

        .eye-icon {
          margin-right: 0;

          &:hover {
            color: $primary-color-pc;
          }
        }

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

  .fortex-login-guide-container {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 10px;

    .guide-text {
      color: rgb(255 255 255 / 80%);
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;

      &:hover {
        color: $primary-color-pc;
      }
    }

    .info-icon {
      color: rgb(255 255 255 / 80%);
      font-size: 16px;
    }
  }

  .download-section {
    margin: 24px 0 32px;

    .download-buttons {
      display: flex;
      gap: 15px;

      .platform-button {
        flex: 1;
        min-height: 48px;
        padding: 18px 10px;
        background: $primary-color;
        border: none;
        border-radius: 8px;
        color: white;
        font-size: 14px;
        font-weight: 600;

        &:hover {
          opacity: 0.8;
        }
      }
    }
  }
}
</style>

<style lang="scss">
.pc-login-credentials-dialog-custom {
  border-radius: 30px;
  border: 1px solid rgb(255 255 255 / 10%);
  background: rgb(255 255 255 / 12%);
  backdrop-filter: blur(13.05px);

  .el-dialog__headerbtn {
    // top: 15px;
    // right: 15px;

    .el-dialog__close {
      width: 50px;
      height: 50px;
      opacity: 0.8;
      border-radius: 50%;

      &:hover {
        opacity: 1;

        // background: rgb(255 255 255 / 10%);
      }
    }
  }
}
</style>
