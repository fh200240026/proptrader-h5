<template>
  <teleport to="body">
    <base-dialog
      class="mobile-login-credentials-dialog"
      type="type2"
      :model-value="modelValue"
      @update:model-value="$emit('update:modelValue', $event)"
    >
      <div
        v-loading="{ show: getPasswordLoading, height: '376px', color: '#ff8a00' }"
        class="credentials-dialog"
      >
        <!-- 固定标题区域 -->
        <div class="dialog-header">
          <div class="title">{{ platformInfo.title }}</div>
        </div>

        <!-- 可滚动内容区域 -->
        <div class="dialog-content">
          <h3 class="section-title">
            {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.SECTIONS.PLATFORM') }}
          </h3>

          <!-- Platform 选项卡 -->
          <div class="platform-tabs">
            <template v-for="(group, groupIndex) in platformGroups" :key="groupIndex">
              <div class="platform-group">
                <div v-for="platform in group" :key="platform.value" class="platform-container">
                  <div
                    class="platform-tab-wrapper"
                    :class="{ active: selectedPlatform === platform.value }"
                    @click="switchPlatform(platform.value)"
                  >
                    <div class="platform-tab">
                      <img :src="platform.icon" class="tab-icon" />
                      <span>{{ platform.name }}</span>
                      <!-- MT5平台右上角固定标签 -->
                      <div v-if="platform.value === 0" class="platform-badge">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="41"
                          height="24"
                          viewBox="0 0 41 24"
                          fill="none"
                        >
                          <path
                            d="M41 24C41 20.8812 38.4461 18.3529 35.2957 18.3529H8C3.58172 18.3529 0 14.7712 0 10.3529V8C0 3.58172 3.58172 0 8 0H33C37.4183 0 41 3.58172 41 8V24Z"
                            fill="#3B76EC"
                          />
                        </svg>
                        <span class="badge-text">{{
                          t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BADGES.NEED')
                        }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <!-- Fortex 登录指引 -->
              <div
                v-if="groupIndex === 0 && group.some(p => p.value === 1)"
                class="fortex-login-guide-container"
                @click.stop="showVideoDialog = true"
              >
                <span class="guide-text">
                  {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.FORTEX_LOGIN_GUIDE') }}
                </span>
                <el-icon class="info-icon"><QuestionFilled /></el-icon>
              </div>
            </template>
          </div>

          <!-- Download Buttons - 移到这里 -->
          <div v-if="!isFreeChallenge || selectedPlatform !== 0">
            <div v-if="selectedPlatform !== 2" class="download-buttons">
              <div v-touch class="download-btn" @click="handleDownload('windows')">
                <img :src="windowsIcon" class="download-icon" alt="Windows" />
                <span class="download-text">{{
                  t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.WINDOWS')
                }}</span>
              </div>
              <div v-touch class="download-btn" @click="handleDownload('mac')">
                <img :src="macIcon" class="download-icon" alt="Mac OS" />
                <span class="download-text">{{
                  t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.MAC_OS')
                }}</span>
              </div>
              <div v-touch class="download-btn" @click="handleDownload('ios')">
                <img :src="iphoneIcon" class="download-icon" alt="iPhone/iPad" />
                <span class="download-text">{{
                  t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.IPHONE_IPAD')
                }}</span>
              </div>
              <div v-touch class="download-btn" @click="handleDownload('android')">
                <img :src="androidIcon" class="download-icon" alt="Android/Tablet" />
                <span class="download-text">{{
                  t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.ANDROID_TABLET')
                }}</span>
              </div>
            </div>
          </div>

          <!-- 免费账户MT5平台显示限制提示和推荐产品 -->
          <div v-if="isFreeChallenge && selectedPlatform === 0" class="free-mt5-restriction">
            <div class="restriction-message">
              {{ freeMt5RestrictionText }}
            </div>

            <!-- 推荐产品列表 -->
            <div class="recommended-products">
              <div
                v-for="(product, index) in recommendedProducts"
                :key="index"
                class="product-item"
              >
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
                  <button class="buy-button" @click="handleBuyNow(product)">
                    {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.BUY_NOW') }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 免费账户Fortex平台或非免费账户显示正常凭证信息 -->
          <div v-else class="content">
            <h3 class="section-title">
              {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.SECTIONS.ACCOUNT_INFORMATION') }}
            </h3>
            <div class="credentials-container">
              <div v-for="item in credentialItems" :key="item.type" class="credential-row">
                <div v-if="item.type === 'master-password'" class="info-row password-row">
                  <div class="row-content">
                    <div class="label">
                      <span>
                        {{ item.label }}
                        <el-icon class="info-icon" @click="handleMasterPasswordInfoClick">
                          <QuestionFilled />
                        </el-icon>
                      </span>
                      <span class="copy-text password" :data-password="item.value">
                        {{ item.displayValue }}
                      </span>
                    </div>
                    <div class="value">
                      <el-icon class="action-icon" @click="handleChangePassword('master')">
                        <Edit />
                      </el-icon>
                      <el-icon
                        v-touch
                        v-clipboard="'copy-text'"
                        class="action-icon"
                        data-copy-type="password"
                      >
                        <CopyDocument />
                      </el-icon>
                      <el-icon class="action-icon" @click="toggleVisibility('master-password')">
                        <View v-if="showMasterPassword" />
                        <Hide v-else />
                      </el-icon>
                    </div>
                  </div>
                </div>
                <div v-else class="normal-row">
                  <div class="row-content">
                    <div class="label">
                      <span>{{ item.label }}</span>
                      <span class="copy-text" :data-password="item.value">{{ item.value }}</span>
                    </div>
                    <div class="value">
                      <el-icon v-touch v-clipboard="'copy-text'" class="action-icon">
                        <CopyDocument />
                      </el-icon>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- Web平台跳转按钮 -->
            <div v-if="selectedPlatform === 2" class="web-start-wrapper">
              <button class="start-web-button" @click="handleDownload('web')">
                {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.START_TRADING_NOW') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </base-dialog>
  </teleport>

  <!-- 视频播放弹窗 -->
  <video-dialog
    v-model="showVideoDialog"
    :video-url="fortexVideoUrl"
    :showUnderstoodButton="true"
  />

  <!-- 添加修改密码弹窗 -->
  <change-password-dialog
    v-model="showChangePasswordDialog"
    :type="changePasswordType"
    :login="login"
    @password-updated="fetchPasswords"
  />

  <!-- 信息提示弹窗 -->
  <info-dialog
    v-model="dialogVisible"
    :title="currentDialogInfo?.title"
    :message="currentDialogInfo?.message"
    :type="dialogConfig.type"
    :height="dialogConfig.height"
  />
</template>

<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import { showToast } from 'vant'
import { useRouter } from 'vue-router'
import { CopyDocument, Edit, QuestionFilled, View, Hide } from '@element-plus/icons-vue'
import BaseDialog from './BaseDialog.vue'
import ChangePasswordDialog from './ChangePasswordDialog.vue'
import InfoDialog from './InfoDialog.vue'
import VideoDialog from './VideoDialog.vue'
import { getPasswordApi } from '@/server/api/get-password'
import { useDownloadStore } from '@/stores/download'
import { asyncWindowOpen } from '@/utils/window-utils'
import { _formatText } from '@/utils'
import { useI18n } from 'vue-i18n'
import { ACCOUNT_TYPE_METHOD } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'

const { t } = useI18n()
const router = useRouter()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  login: {
    type: String,
    default: ''
  },
  credentialsData: {
    type: Object,
    default: null
  },
  account: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:modelValue'])
const downloadStore = useDownloadStore()

// 视频弹窗
const showVideoDialog = ref(false)
const fortexVideoUrl = 'https://v-prop.s3.us-east-1.amazonaws.com/20250707-173117.mp4'

// 图标资源
const showIcon = new URL('@/assets/images/icon_display@2x.png', import.meta.url).href
const hideIcon = new URL('@/assets/images/icon_hide@2x.png', import.meta.url).href

const showMasterPassword = ref(false)
const showReadonlyPassword = ref(false)
const getPasswordLoading = ref(false)
const passwords = ref({
  passMain: '',
  passInvestor: ''
})

// 平台信息
const platformData = ref({
  tradePlatform: 0,
  host: '',
  androidUrl: '',
  iosUrl: '',
  webUrl: ''
})

// 选中的平台
const selectedPlatform = ref(0) // 0: MT5, 1: Fortex, 2: Web

// 图标资源
const mt5Icon = new URL('@/assets/images/platform-mt5@2x.png', import.meta.url).href
const fortexIcon = new URL('@/assets/images/platform-fortex.png', import.meta.url).href
const webIcon = new URL('@/assets/images/platform-web.png', import.meta.url).href

// 平台下载图标
const windowsIcon = new URL('@/assets/images/common/icon-windows.png', import.meta.url).href
const macIcon = new URL('@/assets/images/common/icon-mac.png', import.meta.url).href
const iphoneIcon = new URL('@/assets/images/common/icon-iphone.png', import.meta.url).href
const androidIcon = new URL('@/assets/images/common/icon-android.png', import.meta.url).href

// 可用的平台列表
const availablePlatforms = computed(() => {
  const mt5Platform = { value: 0, name: 'MT5', icon: mt5Icon }
  const fortexPlatform = { value: 1, name: 'forex', icon: fortexIcon }
  const webPlatform = { value: 2, name: 'web', icon: webIcon }

  // 免费账户，显示所有平台选项
  if (isFreeChallenge.value) {
    return [fortexPlatform, webPlatform, mt5Platform]
  }

  // 非免费账户，根据getPasswordApi返回的平台类型显示
  if (platformData.value.tradePlatform === 0) {
    return [webPlatform, mt5Platform]
  }
  if (platformData.value.tradePlatform === 1) {
    return [fortexPlatform, webPlatform]
  }

  // 如果 platformData.value.tradePlatform 为 null (加载中或失败), 则不显示任何平台
  return []
})

// 根据账户类型对平台进行分组
const platformGroups = computed(() => {
  const mt5Platform = { value: 0, name: 'MT5', icon: mt5Icon }
  const fortexPlatform = { value: 1, name: 'forex', icon: fortexIcon }
  const webPlatform = { value: 2, name: 'web', icon: webIcon }

  if (isFreeChallenge.value) {
    // 免费账户：第一行显示 Fortex 和 Web，第二行显示 MT5
    return [[fortexPlatform, webPlatform], [mt5Platform]]
  }

  // 非免费账户，根据平台类型显示
  if (platformData.value.tradePlatform === 0) {
    return [[webPlatform, mt5Platform]]
  }
  if (platformData.value.tradePlatform === 1) {
    return [[fortexPlatform, webPlatform]]
  }

  // 默认返回空数组
  return []
})

// 判断是否为免费挑战
const isFreeChallenge = computed(() => {
  return props.account?.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT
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

// 计算当前平台信息
const platformInfo = computed(() => {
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

const toggleVisibility = type => {
  if (type === 'master-password') {
    showMasterPassword.value = !showMasterPassword.value
  } else if (type === 'read-only-password') {
    showReadonlyPassword.value = !showReadonlyPassword.value
  }
}

const credentialItems = computed(() => {
  const loginValue = props.login
  const masterPassValue = passwords.value.passMain
  const serverValue = platformInfo.value.host || t('ACCOUNT_LIST.CREDENTIALS_DIALOG.SERVER_NAME')

  return [
    {
      label: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.LOGIN'),
      type: 'login',
      value: loginValue
    },
    {
      label: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.MASTER_PASSWORD'),
      type: 'master-password',
      value: masterPassValue,
      displayValue: showMasterPassword.value ? masterPassValue : '******',
      canChange: true,
      hasInfo: true
    },
    {
      label: platformInfo.value.serverLabel,
      type: 'server',
      value: serverValue
    }
  ]
})

// 免费账户MT5限制说明
const freeMt5RestrictionText = computed(() =>
  t('ACCOUNT_LIST.CREDENTIALS_DIALOG.FREE_MT5.RESTRICTION_MESSAGE')
)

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

// 重置密码数据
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
    webUrl: ''
  }
}

// 测试加载效果（开发时用）
const testLoading = () => {
  getPasswordLoading.value = true
  setTimeout(() => {
    getPasswordLoading.value = false
  }, 3000)
}

// 获取密码
const fetchPasswords = async () => {
  // 优先使用传递的凭证数据，避免重复调用API
  if (props.credentialsData) {
    const data = props.credentialsData
    passwords.value.passMain = data.passMain || ''
    passwords.value.passInvestor = data.passInvestor || ''

    // 更新平台相关信息
    platformData.value = {
      tradePlatform: data.tradePlatform || 0,
      host: data.host || '',
      androidUrl: data.androidUrl || '',
      iosUrl: data.iosUrl || '',
      webUrl: data.webUrl || ''
    }
    return
  }

  // 如果没有传递数据，则调用API获取
  if (props.login) {
    getPasswordLoading.value = true
    try {
      const response = await getPasswordApi(props.login)
      if (response?.data) {
        passwords.value.passMain = response.data.passMain || ''
        passwords.value.passInvestor = response.data.passInvestor || ''

        // 更新平台相关信息
        platformData.value = {
          tradePlatform: response.data.tradePlatform || 0,
          host: response.data.host || '',
          androidUrl: response.data.androidUrl || '',
          iosUrl: response.data.iosUrl || '',
          webUrl: response.data.webUrl || ''
        }
      }
    } catch (error) {
      showToast({
        message: _formatText(t('ERRORS.FETCH_PASSWORDS_ERROR'), {
          message: error.message || 'Unknown error'
        }),
        position: 'middle'
      })
      resetPasswords()
      resetPlatformData()
    } finally {
      getPasswordLoading.value = false
    }
  }
}

// 监听弹窗打开状态
watch(
  () => props.modelValue,
  newValue => {
    if (newValue) {
      showMasterPassword.value = false
      showReadonlyPassword.value = false
      resetPasswords()
      resetPlatformData()
      fetchPasswords()

      // 初始化平台选择
      if (isFreeChallenge.value) {
        // 免费账户默认选中 Fortex
        selectedPlatform.value = 1
      } else {
        // 非免费账户根据API返回的平台类型选中
        selectedPlatform.value = platformData.value.tradePlatform || 0
      }
    }
  }
)

// 添加修改密码相关的状态
const showChangePasswordDialog = ref(false)
const changePasswordType = ref('')

// 定义弹窗配置
const DIALOG_CONFIG = {
  [t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.MASTER_PASSWORD')]: {
    type: 'short',
    height: 200
  },
  [t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.READ_ONLY_PASSWORD')]: {
    type: 'long',
    height: 300
  },
  default: {
    type: 'short',
    height: 200
  }
}

// 信息弹窗相关状态
const dialogVisible = ref(false)
const currentDialogInfo = ref(null)

// 根据当前弹窗内容动态计算配置
const dialogConfig = computed(() => {
  if (!currentDialogInfo.value?.title) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialogInfo.value.title] || DIALOG_CONFIG.default
})

// 修改 handleChangePassword 函数
const handleChangePassword = type => {
  changePasswordType.value = type
  showChangePasswordDialog.value = true
}

// 处理主密码信息点击
const handleMasterPasswordInfoClick = () => {
  showInfoDialog({
    title: `${t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.MASTER_PASSWORD')}`,
    message: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.TOOLTIPS.MASTER_PASSWORD')
  })
}

// 处理只读密码信息点击
const handleReadOnlyPasswordInfoClick = () => {
  showInfoDialog({
    title: `${t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.READ_ONLY_PASSWORD')}`,
    message: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.TOOLTIPS.READ_ONLY_PASSWORD')
  })
}

// 显示信息弹窗
const showInfoDialog = info => {
  dialogVisible.value = true
  currentDialogInfo.value = info
}

// 获取下载链接
onMounted(async () => {
  try {
    await downloadStore.fetchDownloadLinks()
  } catch (error) {
    showToast({
      message: t('ERRORS.FETCH_DOWNLOAD_LINKS'),
      position: 'middle'
    })
  }
})

const handleDownload = async platform => {
  // 优先使用API返回的下载链接
  let link = ''

  if (platform === 'android' && platformData.value.androidUrl) {
    link = platformData.value.androidUrl
  } else if (platform === 'ios' && platformData.value.iosUrl) {
    link = platformData.value.iosUrl
  } else if (platform === 'web' && platformData.value.webUrl) {
    link = platformData.value.webUrl
  } else {
    // 如果API没有返回对应链接，使用默认链接
    const defaultLinks = {
      android: downloadStore.downloadLinks.android,
      ios: downloadStore.downloadLinks.ios,
      windows: downloadStore.downloadLinks.windows,
      mac: downloadStore.downloadLinks.mac,
      web: 'https://webtrading.vebson.com'
    }
    link = defaultLinks[platform]
  }

  if (link) {
    try {
      // await asyncWindowOpen(link)
      window.open(link, '_blank')
    } catch (error) {
      showToast({
        message: t('ERRORS.OPEN_DOWNLOAD_LINK'),
        position: 'middle'
      })
    }
  } else {
    showToast({
      message: t('ERRORS.DOWNLOAD_LINK_NOT_AVAILABLE'),
      position: 'middle'
    })
  }
}

// 平台切换函数
const switchPlatform = platformValue => {
  selectedPlatform.value = platformValue
  // Fortex: 1, MT5: 0, WEB: 2
  if (platformValue === 1) {
    platformData.value.tradePlatform = 1
  } else if (platformValue === 0) {
    platformData.value.tradePlatform = 0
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
      name: ROUTES.ADD_CHALLENGE,
      query: params
    })
  } catch (error) {
    console.error('Failed to navigate to challenge page:', error)
    showToast({
      message: '跳转失败，请重试',
      position: 'middle'
    })
  }
}
</script>

<style lang="scss" scoped>
.credentials-dialog {
  display: flex;
  flex-direction: column;
  width: 320px;
  max-width: 90vw;
  max-height: 80vh;
  padding: 20px 16px;
  overflow-y: auto;
  border-radius: 12px;
  border: 1px solid rgb(255 255 255 / 10%);
  background: rgb(255 255 255 / 12%);
  backdrop-filter: blur(34.7px);
  font-family: Poppins;

  * {
    font-family: Poppins;
  }

  &::before {
    position: absolute;
    top: -94px;
    left: -93px;
    z-index: -1;
    width: 187px;
    height: 187px;
    background: #6daaff;
    content: '';
    filter: blur(108.5px);
  }

  .dialog-header {
    position: relative;
    flex-shrink: 0;
    margin-bottom: 10px;

    .title {
      color: #fff;
      font-family: $font-family-bold;
      font-size: 20px;
      text-align: center;
    }
  }

  .dialog-content {
    flex: 1;
    overflow-y: auto;
    min-height: 0;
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

    &:not(:first-child) {
      margin-top: 16px;
    }
  }

  .platform-tabs {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 16px;
    justify-content: center;

    .platform-group {
      display: flex;
      gap: 8px;
      align-items: flex-start;
    }

    .platform-container {
      flex: 1 1 calc(50% - 4px);
      max-width: calc(50% - 4px);
    }

    .platform-tab-wrapper {
      padding: 4px;
      border: 1px solid rgb(0 0 0 / 10%);
      transition: border-color 0.3s ease;
      cursor: pointer;
      border-radius: 8px;
      background: rgb(255 255 255 / 5%);

      &:hover {
        opacity: 0.8;
      }

      &.active {
        border-color: #3b76ec;
        background: rgb(59 118 236 / 30%);
      }
    }

    .fortex-login-guide-container {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      gap: 6px;
      margin-top: -4px;
      cursor: pointer;

      .guide-text {
        color: $primary-light-blue;
        font-family: Poppins;
        font-size: 12px;
        font-weight: 400; /* 216.667% */
        font-style: normal;
        line-height: 26px; /* 216.667% */
        &:hover {
          color: $primary-color;
        }
      }

      .info-icon {
        color: $primary-light-blue;
        font-size: 12px;
        margin-top: -2px;
      }
    }

    .platform-tab {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 8px 16px;
      background: white;
      color: $primary-color;
      font-size: 13px;
      font-weight: 400;
      gap: 6px;
      border-radius: 4px;
      border: 1px solid rgb(0 0 0 / 15%);
      transition: all 0.3s ease;
      font-style: normal;
      line-height: normal;

      .tab-icon {
        width: 16px;
        height: 16px;
        opacity: 0.7;
        transition: opacity 0.3s ease;
      }

      .platform-badge {
        position: absolute;
        top: -6px;
        right: -6px;
        z-index: 10;

        svg {
          display: block;
        }

        .badge-text {
          position: absolute;
          top: 0;
          left: 0;
          justify-content: center;
          align-items: center;
          width: 41px;
          height: 24px;
          margin: 3px 0 0;
          color: #fff;
          font-size: 8px;
          font-weight: 400;
          text-align: center;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;
          pointer-events: none;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          flex-shrink: 0;
        }
      }
    }
  }

  .free-mt5-restriction {
    margin: 30px 0 16px;

    .restriction-message {
      color: $primary-light-blue;
      font-size: 12px;
      font-weight: 400;
      text-align: left;
      margin-bottom: 16px;
      font-style: normal;
      text-transform: capitalize;
    }

    .recommended-products {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .product-item {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        align-items: flex-end;
        padding: 19px 18px;
        background: rgb(255 255 255 / 5%);
        border-radius: 8px;
        align-self: stretch;

        .product-info {
          flex: 1;

          .product-title {
            margin: 0 0 8px;
            color: white;
            font-size: 16px;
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
              font-size: 13px;
              font-weight: 400;
              font-style: normal;
              line-height: normal;
              text-transform: capitalize;
            }
          }
        }

        .product-action {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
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
          width: 93px;
          height: 32px;
          padding: 7px 0;
          background: $primary-color;
          color: white;
          font-size: 12px;
          font-weight: 500;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: opacity 0.3s ease;
          gap: 10px;

          &:hover {
            opacity: 0.8;
          }
        }
      }
    }
  }

  .web-start-wrapper {
    display: flex;
    justify-content: center;
    margin-top: 20px;

    .start-web-button {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 200px;
      height: 44px;
      padding: 12px 20px;
      background: $primary-color;
      color: white;
      font-size: 16px;
      font-weight: 600;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: opacity 0.3s ease;

      &:hover {
        opacity: 0.8;
      }
    }
  }

  .content {
    .section-title {
      margin: 16px 0 14px;
      color: #fff;
      font-size: 16px;
      font-weight: 600;
      text-align: left;
      font-style: normal;
      line-height: 26px; /* 162.5% */
      text-transform: capitalize;
    }

    .credentials-container {
      padding: 0 5px;
      border-radius: 12px;
      background: rgb(255 255 255 / 8%);
    }

    .credential-row {
      &:not(:last-child) {
        margin-bottom: 4px;
      }

      .password-row {
        display: flex;
        flex-direction: column;
        padding: 10px 15px;
        border-bottom: 1px solid rgb(255 255 255 / 10%);
        min-height: 50px;
        gap: 4px;

        .row-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;

          .label {
            display: flex;
            flex-direction: column;
            flex: 1;
            gap: 4px;

            span:first-child {
              display: flex;
              align-items: center;
              color: $primary-light-blue;
              font-size: 13px;
              font-weight: 400;
              gap: 6px;
              font-style: normal;
              line-height: normal;
              text-transform: capitalize;
            }

            .info-icon {
              color: $primary-light-blue;
              font-size: 13px;
              cursor: pointer;
            }

            .copy-text {
              color: #fff;
              font-size: 14px;
              font-weight: 600;
              text-align: left;

              &.password {
                color: #fff;
                font-size: 12px;
                font-weight: 400;
                font-style: normal;
                line-height: normal;
              }
            }
          }

          .value {
            display: flex;
            align-items: center;
            gap: 6px;
            flex-shrink: 0;

            .action-icon {
              margin: 0;
              color: #fff;
              font-size: 15px;
              cursor: pointer;

              &:hover {
                color: $primary-color;
              }
            }
          }
        }
      }

      .normal-row {
        display: flex;
        flex-direction: column;
        padding: 10px 15px;
        border-bottom: 1px solid rgb(255 255 255 / 10%);
        min-height: 50px;
        gap: 4px;

        &:last-of-type {
          border-bottom: none;
        }

        .row-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;

          .label {
            display: flex;
            flex-direction: column;
            flex: 1;
            gap: 4px;

            span:first-child {
              display: flex;
              align-items: center;
              color: $primary-light-blue;
              font-size: 13px;
              font-weight: 400;
              gap: 6px;
              font-style: normal;
              line-height: normal;
              text-transform: capitalize;
            }

            .copy-text {
              color: #fff;
              font-size: 12px;
              font-weight: 400;
              text-align: left;
              font-style: normal;
              line-height: normal;
            }
          }

          .value {
            display: flex;
            align-items: center;
            gap: 12px;
            flex-shrink: 0;

            .action-icon {
              margin: 0;
              color: #fff;
              font-size: 15px;
              cursor: pointer;
            }
          }
        }
      }
    }
  }

  .download-buttons {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin: 16px 0;

    .download-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      flex: 1 0 0;
      height: 40px;
      background: $primary-color;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
      gap: 4px;

      &:hover {
        opacity: 0.8;
      }

      .download-icon {
        width: 20px;
        height: 20px;
        object-fit: contain;
      }

      .download-text {
        color: #fff;
        font-size: 12px;
        font-weight: 400;
        white-space: nowrap;
        font-style: normal;
        line-height: normal;
      }
    }
  }
}
</style>

<style lang="scss">
.mobile-login-credentials-dialog {
  .close-icon-type2 {
    top: 25px;
    right: 16px;
  }
}
</style>
