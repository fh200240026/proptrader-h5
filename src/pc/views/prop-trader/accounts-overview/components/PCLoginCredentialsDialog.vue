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

      <!-- Platform 标题 -->
      <h3 class="section-title">{{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.SECTIONS.PLATFORM') }}</h3>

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
            <img :src="platform.icon" class="tab-icon" />
            <span>{{ platform.name }}</span>
            <!-- MT5平台右上角固定标签 - 非MT5账户时显示 -->
            <div v-if="platform.value === 0 && !isMT5Account" class="platform-badge">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="58"
                height="34"
                viewBox="0 0 58 34"
                fill="none"
              >
                <path
                  d="M58 34C58 29.5817 54.4183 26 50 26H8.5C4.08172 26 0.5 22.4183 0.5 18V8C0.5 3.58172 4.08172 0 8.5 0H50C54.4183 0 58 3.58172 58 8V34Z"
                  fill="#3B76EC"
                />
                <text
                  x="29"
                  y="21"
                  text-anchor="middle"
                  fill="white"
                  font-size="11"
                  font-weight="500"
                  font-family="Arial, sans-serif"
                ></text>
              </svg>
              <span class="badge-text">{{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BADGES.NEED') }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Fortex 登录指引 - 只在非MT5账户时显示 -->
      <div v-if="!isMT5Account" class="fortex-login-guide-container">
        <span class="guide-text" @click="showVideoDialog = true">
          {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.FORTEX_LOGIN_GUIDE') }}
        </span>
        <el-icon class="info-icon"><QuestionFilled /></el-icon>
      </div>

      <!-- 下载/跳转区域 -->
      <div
        v-if="!(platformData.tradePlatform === 1 && selectedPlatform === 0)"
        class="download-section"
      >
        <div v-if="selectedPlatform !== 2" class="download-buttons">
          <el-button
            type="primary"
            class="platform-button windows"
            @click="handleDownload('windows')"
          >
            <img :src="windowsIcon" class="platform-icon" />
            {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.WINDOWS') }}
          </el-button>
          <el-button type="primary" class="platform-button ios" @click="handleDownload('ios')">
            <img :src="iphoneIcon" class="platform-icon" />
            {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.IPHONE_IPAD') }}
          </el-button>
          <el-button type="primary" class="platform-button mac" @click="handleDownload('ios')">
            <img :src="macIcon" class="platform-icon" />
            {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.MAC_OS') }}
          </el-button>
          <el-button
            type="primary"
            class="platform-button android"
            @click="handleDownload('android')"
          >
            <img :src="androidIcon" class="platform-icon" />
            {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.ANDROID_TABLET') }}
          </el-button>
        </div>
      </div>

      <!-- MT5平台显示限制提示和推荐产品 -->
      <div
        v-if="platformData.tradePlatform === 1 && selectedPlatform === 0"
        class="mt5-platform-restriction"
      >
        <div class="restriction-message">
          {{ mt5PlatformRestrictionText }}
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
              <div class="price-tag-svg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="79"
                  height="34"
                  viewBox="0 0 79 34"
                  fill="none"
                >
                  <path
                    d="M79 34C79 29.5817 75.4183 26 71 26H8C3.58172 26 0 22.4183 0 18V8C0 3.58172 3.58172 0 8 0H71C75.4183 0 79 3.58172 79 8V34Z"
                    :fill="`url(#paint0_linear_${index})`"
                  />
                  <defs>
                    <linearGradient
                      :id="`paint0_linear_${index}`"
                      x1="6.40541"
                      y1="-1.74038e-06"
                      x2="83.8061"
                      y2="19.5098"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stop-color="#E12D2D" />
                      <stop offset="1" stop-color="#FFB34F" />
                    </linearGradient>
                  </defs>
                </svg>
                <span class="price-text">{{ product.priceTag }}</span>
              </div>
              <el-button type="primary" class="buy-button" @click="handleBuyNow(product)">
                {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.BUY_NOW') }}
              </el-button>
            </div>
          </div>
        </div>
      </div>

      <!-- 免费账户Fortex平台或非免费账户显示正常凭证信息 -->
      <div v-else>
        <!-- Account Information 标题 -->
        <h3 class="section-title">
          {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.SECTIONS.ACCOUNT_INFORMATION') }}
        </h3>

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
                  <QuestionFilled />
                </el-icon>
              </el-tooltip>
            </span>
            <div class="credential-value-area input-wrapper">
              <span
                class="value-text field-value"
                :data-password="item.type.includes('password') ? item.value : undefined"
              >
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
                    v-clipboard
                    :data-copy-type="item.type.includes('password') ? 'password' : 'text'"
                    class="action-icon"
                    type="primary"
                    link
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
      </div>

      <!-- Web平台跳转按钮 -->
      <div class="web-start-wrapper">
        <el-button type="primary" class="start-web-button" @click="handleDownload('web')">
          {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.START_TRADING_NOW') }}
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
import { useRouter } from 'vue-router'
import { getPasswordApi } from '@/server/api/get-password'
import { getDownloadLinkApi } from '@/server/api/get-download-link'
import {
  View,
  Hide,
  Download,
  CopyDocument,
  Edit,
  QuestionFilled,
  InfoFilled
} from '@element-plus/icons-vue'
import PCChangePasswordDialog from './PCChangePasswordDialog.vue'
import PCVideoDialog from './PCVideoDialog.vue'
import { ACCOUNT_TYPE_METHOD } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'

const { t } = useI18n()
const router = useRouter()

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
  // const webPlatform = { value: 2, name: 'web', icon: webIcon }

  if (platformData.value.tradePlatform === 0) {
    // MT5账户显示：Web + MT5
    // return [webPlatform, mt5Platform]
    return [mt5Platform]
  }
  if (platformData.value.tradePlatform === 1) {
    // return [fortexPlatform, webPlatform, mt5Platform]
    return [fortexPlatform, mt5Platform]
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
const webIcon = new URL('@/assets/images/platform-web.png', import.meta.url).href

// 平台下载图标
const windowsIcon = new URL('@/assets/images/common/icon-windows.png', import.meta.url).href
const macIcon = new URL('@/assets/images/common/icon-mac.png', import.meta.url).href
const iphoneIcon = new URL('@/assets/images/common/icon-iphone.png', import.meta.url).href
const androidIcon = new URL('@/assets/images/common/icon-android.png', import.meta.url).href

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

// 判断是否为MT5账户
const isMT5Account = computed(() => {
  // 当tradePlatform为0时，表示这是一个MT5账户
  return platformData.value.tradePlatform === 0
})

// MT5平台限制说明
const mt5PlatformRestrictionText = computed(() => {
  if (isFreeChallenge.value) {
    return t('ACCOUNT_LIST.CREDENTIALS_DIALOG.MT5_PLATFORM.FREE_ACCOUNT_RESTRICTION_MESSAGE')
  } else {
    return t('ACCOUNT_LIST.CREDENTIALS_DIALOG.MT5_PLATFORM.NON_FREE_ACCOUNT_RESTRICTION_MESSAGE')
  }
})

// 推荐产品数据
const recommendedProducts = computed(() => [
  {
    title: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.INSTANT_ACCOUNT.TITLE'),
    balance: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.INSTANT_ACCOUNT.BALANCE'),
    type: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.INSTANT_ACCOUNT.TYPE'),
    priceTag: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.INSTANT_ACCOUNT.PRICE_TAG'),
    challengeType: 3,
    balanceAmount: 500,
    accountType: 'pro'
  },
  {
    title: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.TWO_STEP_ACCOUNT.TITLE'),
    balance: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.TWO_STEP_ACCOUNT.BALANCE'),
    type: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.TWO_STEP_ACCOUNT.TYPE'),
    priceTag: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.TWO_STEP_ACCOUNT.PRICE_TAG'),
    challengeType: 0,
    balanceAmount: 2000,
    accountType: 'pro'
  },
  {
    title: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.CLIMBER_ACCOUNT.TITLE'),
    balance: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.CLIMBER_ACCOUNT.BALANCE'),
    type: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.CLIMBER_ACCOUNT.TYPE'),
    priceTag: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.PRODUCTS.CLIMBER_ACCOUNT.PRICE_TAG'),
    challengeType: 4,
    balanceAmount: 2000,
    accountType: 'pro'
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

      // 初始化平台选择 - 所有账户都根据API返回的平台类型选中
      selectedPlatform.value = platformData.value.tradePlatform || 0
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

// 处理Buy Now按钮点击
const handleBuyNow = product => {
  try {
    // 构建跳转参数
    const params = {
      challengeType: product.challengeType,
      balance: product.balanceAmount,
      accountType: product.accountType
    }

    // 跳转到挑战创建页面
    router.push({
      name: ROUTES.PC.ADD_CHALLENGE,
      query: params
    })
  } catch (error) {
    console.error('Failed to navigate to challenge page:', error)
    ElMessage.error('跳转失败，请重试')
  }
}
</script>

<style lang="scss" scoped>
.pc-login-credentials-dialog-custom {
  font-family: Poppins;
  border-radius: 12px !important;

  * {
    font-family: Poppins;
  }

  .login-credentials-content {
    padding: 0 25px 12px;
  }

  .mt5-platform-restriction {
    margin: 10px 0;

    .restriction-message {
      padding: 15px;
      color: white;
      font-size: 16px;
      font-weight: 600;
      text-align: left;
      margin-bottom: 20px;
      border-radius: 8px;
      font-style: normal;
      line-height: 26px; /* 162.5% */
    }

    .recommended-products {
      display: flex;
      flex-direction: column;
      gap: 12px;

      .product-item {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px;
        padding: 19px 18px;
        background: rgb(255 255 255 / 5%);
        border-radius: 8px;
        align-self: stretch;

        .product-info {
          flex: 1;

          .product-title {
            margin: 0 0 8px;
            color: white;
            font-size: 19px;
            font-weight: 600;
            font-style: normal;
            line-height: normal;
            text-transform: capitalize;
          }

          .product-details {
            display: flex;
            flex-direction: column;
            gap: 4px;

            .balance,
            .type {
              color: white;
              font-size: 14px;
              font-weight: 400;
              font-style: normal;
              line-height: normal;
              text-transform: capitalize;
            }
          }
        }

        .product-action {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .price-tag-svg {
          position: absolute;
          top: 0;
          right: 0;
          z-index: 10;
          display: flex;
          justify-content: center;
          align-items: center;

          svg {
            display: block;
          }

          .price-text {
            position: absolute;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 79px;
            height: 34px;
            margin-top: -8px;
            color: white;
            font-size: 11px;
            font-weight: 500;
            text-align: center;
            pointer-events: none;
            flex-shrink: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }

        .buy-button {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 200px;
          height: 48px;
          padding: 8px 16px;
          padding: 23px 0;
          background: $primary-color;
          color: white;
          font-size: 14px;
          font-weight: 500;
          border: none;
          gap: 10px;
          border-radius: 8px;

          &:hover {
            opacity: 0.8;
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

    // justify-content: center;

    .platform-tab-wrapper {
      flex: 1;
      padding: 6px;
      border: 1px solid rgb(0 0 0 / 10%);
      transition: border-color 0.3s ease;
      cursor: pointer;
      border-radius: 12px;
      background: rgb(255 255 255 / 5%);
      max-width: 50%;

      &:hover {
        opacity: 0.8;
      }

      &.active {
        border-color: $primary-color-pc;
        background: rgb(59 118 236 / 30%);
      }
    }

    .platform-tab {
      position: relative;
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

      .platform-badge {
        position: absolute;
        top: -8px;
        right: -8px;
        z-index: 10;
        display: flex;

        svg {
          display: block;
        }

        .badge-text {
          position: absolute;
          justify-content: center;
          align-items: center;
          width: 57.5px;
          height: 34px;
          margin: 3px 0 0 3px;
          color: #fff;
          font-size: 12px;
          font-weight: 400;
          text-align: center;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;
          pointer-events: none;
          flex-shrink: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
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
    margin: -10px 0 30px;
    color: #fff;
    font-size: 22px;
    font-weight: 600;
    text-align: center;
    padding-top: 5px;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .section-title {
    margin: 0 0 14px;
    color: #fff;
    font-size: 16px;
    font-weight: 600;
    text-align: left;
    font-style: normal;
    line-height: 26px; /* 162.5% */
    text-transform: capitalize;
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
    margin-top: 2px;

    .guide-text {
      color: $primary-light-blue;
      font-size: 12px;
      font-weight: 400;
      cursor: pointer;
      font-style: normal;
      line-height: 26px; /* 216.667% */
      &:hover {
        color: $primary-color;
      }
    }

    .info-icon {
      color: $primary-light-blue;
      font-size: 14px;
    }
  }

  .download-section {
    margin: 24px 0 32px;

    .download-buttons {
      display: flex;
      gap: 15px;

      .platform-button {
        flex: 1;
        padding: 18px 10px;
        background: $primary-color;
        color: white;
        font-size: 14px;
        font-weight: 400;
        min-height: 48px;
        border: none;
        border-radius: 8px;
        font-style: normal;
        line-height: normal;

        &:hover {
          opacity: 0.8;
        }

        .platform-icon {
          width: 24px;
          height: 24px;
          margin-right: 6px;
          vertical-align: middle;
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
    top: 18px;
    right: 18px;

    .el-dialog__close {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 40px;
      height: 40px;
      padding: 5px;
      font-size: 20px;
      border-radius: 50%;

      &:hover {
        opacity: 1;
        background: rgb(255 255 255 / 10%);
      }
    }
  }
}
</style>
