<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <div
        v-loading="{ show: getPasswordLoading, height: '376px', color: '#ff8a00' }"
        class="credentials-dialog"
      >
        <div class="title">{{ platformInfo.title }}</div>

        <!-- Platform 选项卡 -->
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
              <!-- MT5平台右上角固定标签 -->
              <div v-if="platform.value === 0" class="platform-badge">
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
                    font-size="9"
                    font-weight="500"
                    font-family="Arial, sans-serif"
                  >
                    Need ?
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Download Buttons - 移到这里 -->
        <div v-if="selectedPlatform !== 2" class="download-buttons">
          <div v-touch class="download-btn android" @click="handleDownload('android')">
            <img src="@/assets/images/pc/trading/apk.png" class="download-icon" alt="Android" />
            <span class="download-text">Android</span>
          </div>
          <div v-touch class="download-btn ios" @click="handleDownload('ios')">
            <img src="@/assets/images/pc/trading/apple.png" class="download-icon" alt="iOS" />
            <span class="download-text">iOS</span>
          </div>
          <div v-touch class="download-btn web" @click="handleDownload('web')">
            <img src="@/assets/images/pc/trading/window.png" class="download-icon" alt="Web" />
            <span class="download-text">Web Trading</span>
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
                <button class="buy-button" @click="handleBuyNow(product)">Buy Now</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 免费账户Fortex平台或非免费账户显示正常凭证信息 -->
        <div v-else class="content">
          <!-- Login -->
          <div class="info-row">
            <div class="row-content">
              <div class="label">{{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.LOGIN') }}</div>
              <div class="value">
                <span class="copy-text">{{ login }}</span>
                <el-icon v-touch v-clipboard="'copy-text'" class="copy-icon">
                  <DocumentCopy />
                </el-icon>
              </div>
            </div>
          </div>

          <!-- Master Password -->
          <div class="info-row">
            <div class="row-content">
              <div class="label">
                <span>
                  {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.MASTER_PASSWORD') }}:
                  <img
                    src="@/assets/images/icon_xiangqing@2x.png"
                    class="info-icon"
                    @click="handleMasterPasswordInfoClick"
                  />
                </span>
                <div v-touch class="change-btn" @click="handleChangePassword('master')">
                  <el-icon class="change-icon">
                    <Edit />
                  </el-icon>
                  <span>{{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.CHANGE') }}</span>
                </div>
              </div>
              <div class="value">
                <img
                  :src="showMasterPassword ? showIcon : hideIcon"
                  class="password-toggle"
                  :class="{
                    'password-hide': !showMasterPassword,
                    'password-display': showMasterPassword
                  }"
                  @click="showMasterPassword = !showMasterPassword"
                />
                <span class="copy-text password" :data-password="passwords.passMain">{{
                  showMasterPassword ? passwords.passMain : '******'
                }}</span>
                <el-icon
                  v-touch
                  v-clipboard="'copy-text'"
                  class="copy-icon"
                  data-copy-type="password"
                >
                  <DocumentCopy />
                </el-icon>
              </div>
            </div>
          </div>

          <!-- Read-only Password -->
          <!-- <div class="info-row">
            <div class="row-content">
              <div class="label">
                <span
                  >{{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.READ_ONLY_PASSWORD') }}:
                  <img
                    src="@/assets/images/icon_xiangqing@2x.png"
                    class="info-icon"
                    @click="handleReadOnlyPasswordInfoClick"
                  />
                </span>
                <div v-touch class="change-btn" @click="handleChangePassword('readonly')">
                  <el-icon class="change-icon">
                    <Edit />
                  </el-icon>
                  <span>{{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.CHANGE') }}</span>
                </div>
              </div>
              <div class="value">
                <img
                  :src="showReadonlyPassword ? showIcon : hideIcon"
                  class="password-toggle"
                  :class="{
                    'password-hide': !showReadonlyPassword,
                    'password-display': showReadonlyPassword
                  }"
                  @click="showReadonlyPassword = !showReadonlyPassword"
                />
                <span class="copy-text password" :data-password="passwords.passInvestor">{{
                  showReadonlyPassword ? passwords.passInvestor : '******'
                }}</span>
                <el-icon
                  v-touch
                  v-clipboard="'copy-text'"
                  class="copy-icon"
                  data-copy-type="password"
                >
                  <DocumentCopy />
                </el-icon>
              </div>
            </div>
          </div> -->
          <!-- Server/Host -->
          <div class="info-row">
            <div class="row-content">
              <div class="label">{{ platformInfo.serverLabel }}</div>
              <div class="value">
                <span class="copy-text">{{
                  platformInfo.host || t('ACCOUNT_LIST.CREDENTIALS_DIALOG.SERVER_NAME')
                }}</span>
                <el-icon v-touch v-clipboard="'copy-text'" class="copy-icon">
                  <DocumentCopy />
                </el-icon>
              </div>
            </div>
          </div>

          <!-- Platform -->
          <div class="platform">
            <img v-if="platformInfo.icon" :src="platformInfo.icon" class="platform-icon" />
            <span>{{ platformInfo.name }}</span>
            <div
              v-if="selectedPlatform === 1"
              class="fortex-login-guide"
              @click="showVideoDialog = true"
            >
              {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.FORTEX_LOGIN_GUIDE') }}
            </div>
          </div>

          <!-- Web平台跳转按钮 -->
          <div v-if="selectedPlatform === 2" class="web-start-wrapper">
            <button class="start-web-button" @click="handleDownload('web')">
              Start Trading Now
            </button>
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
import { DocumentCopy, Edit } from '@element-plus/icons-vue'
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
    return [mt5Platform, webPlatform]
  }
  if (platformData.value.tradePlatform === 1) {
    return [fortexPlatform, webPlatform]
  }

  // 如果 platformData.value.tradePlatform 为 null (加载中或失败), 则不显示任何平台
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

// 免费账户MT5限制说明
const freeMt5RestrictionText = computed(
  () =>
    'Free challenge accounts cannot be used with the MT5 platform. If you wish to use MT5, we recommend purchasing the following challenge products:'
)

// 推荐产品数据（与PC端保持一致）
const recommendedProducts = computed(() => [
  {
    title: 'Instant Account',
    balance: 'Balance: 500USD',
    type: 'Type: VBS Pro',
    priceTag: 'Just $ 9.9',
    challengeType: 3,
    balanceAmount: 500,
    accountType: 'pro'
  },
  {
    title: '2 Step Account',
    balance: 'Balance: 2000USD',
    type: 'Type: VBS Pro',
    priceTag: 'Just $ 9.9',
    challengeType: 0,
    balanceAmount: 2000,
    accountType: 'pro'
  },
  {
    title: 'Climber Account',
    balance: 'Balance: 2000USD',
    type: 'Type: VBS Pro',
    priceTag: 'Step 1 $ 2.99',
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
  width: 320px;
  max-width: 90vw;
  max-height: 70vh;
  padding: 20px 16px;
  overflow-y: auto;
  border-radius: 16px;
  border: 1px solid rgb(255 255 255 / 10%);
  background: rgb(255 255 255 / 4%);
  backdrop-filter: blur(35.7px);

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

  .title {
    margin-bottom: 8px;

    // color: $text-black-3;
    color: #fff;
    font-family: $font-family-bold;
    font-size: 20px;
    text-align: center;
  }

  .platform-tabs {
    display: flex;
    gap: 8px;
    margin-bottom: 16px;
    justify-content: center;

    .platform-tab-wrapper {
      flex: 1;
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

    .platform-tab {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 4px;
      background: white;
      color: #666;
      font-size: 12px;
      font-weight: 500;
      border: 1px solid rgb(0 0 0 / 15%);
      transition: all 0.3s ease;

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
          width: 24px;
          height: 15px;
        }
      }
    }
  }

  .free-mt5-restriction {
    margin: 10px 0 16px;

    .restriction-message {
      padding: 16px;
      margin-bottom: 16px;
      background: transparent;
      border-radius: 0;
      color: white;
      font-size: 16px;
      font-weight: 400;
      line-height: 1.5;
      text-align: left;
    }

    .recommended-products {
      display: flex;
      flex-direction: column;
      gap: 8px;

      .product-item {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 12px;
        background: rgb(255 255 255 / 5%);
        border-radius: 8px;
        border: 2px solid #3b76ec;
        align-self: stretch;

        .product-info {
          flex: 1;

          .product-title {
            margin: 0 0 8px;
            color: white;
            font-size: 18px;
            font-weight: 600;
            line-height: normal;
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
              line-height: normal;
            }
          }
        }

        .product-action {
          position: relative;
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
          width: 80px;
          height: 32px;
          padding: 6px 12px;
          background: $primary-color;
          color: white;
          font-size: 12px;
          font-weight: 500;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: opacity 0.3s ease;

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
    .info-row {
      height: 50px;
      margin-bottom: 4px;
      background: #fff;
      border-radius: 15px;

      // border: 1px solid #ffb58a;
      border: 1px solid $primary-light-blue;

      .row-content {
        display: flex;
        align-items: center;
        height: 100%;
        padding: 0 12px;
        border-radius: 10px;

        .label {
          display: flex;
          flex-direction: column;
          justify-content: center;
          flex: 1;
          width: 110px;
          height: 100%;
          color: $text-black-2;
          font-size: 14px;
          margin-bottom: 0;
          margin-right: 8px;
          line-height: 16px;
          white-space: nowrap;

          .info-icon {
            width: 11px;
            height: 11px;
            margin-left: 4px;
            cursor: pointer;
          }

          .change-btn {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 4px;
            width: 100px;
            height: 20px;
            margin: 4px 0;
            background: #fff;
            color: $primary-color-2;
            border-radius: 4px;

            // border: 1px solid #f15b44;
            border: 1px solid $primary-light-blue;

            .change-icon {
              width: 12px;
              height: 12px;
              line-height: 20px;
              color: $primary-color;
              font-size: 12px;
            }

            span {
              font-size: 12px;
              margin-top: 1px;
            }
          }
        }

        .value {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          flex: 3;
          min-width: 0;
          gap: 8px;

          .copy-text {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            color: $text-black-2;
            font-family: $font-family-bold;
            font-size: 14px;
            line-height: 16px;
            text-align: right;

            &.password {
              font-size: 11px;
            }
          }

          .copy-icon {
            flex: none;
            width: 13px;
            height: 13px;
            cursor: pointer;
            color: $primary-color;
            font-size: 13px;
          }

          .password-toggle {
            flex: none;
            cursor: pointer;
            width: 14px;
            height: 13px;

            &.password-display {
              width: 15px;
              height: 10px;
            }
          }
        }
      }
    }

    .platform {
      display: flex;
      align-items: center;
      margin: 16px 0 0 5px;

      .platform-icon {
        width: 18px;
        height: 18px;
        margin-right: 5px;
      }

      span {
        // color: $text-black-3;
        color: #fff;
        font-family: $font-family-bold;
        font-size: 18px;
        line-height: 23px;
      }
    }

    .fortex-login-guide {
      color: #f15b44;
      font-size: 12px;
      margin-left: 8px;
      cursor: pointer;
      text-decoration: underline;
    }
  }

  .download-buttons {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin: 16px 0;

    .download-btn {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 48px;
      background: $primary-color;
      border-radius: 8px;
      cursor: pointer;
      gap: 4px;
      transition: all 0.3s ease;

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
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
      }
    }
  }
}
</style>
