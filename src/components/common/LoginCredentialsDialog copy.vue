<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <div
        v-loading="{ show: getPasswordLoading, height: '376px', color: '#ff8a00' }"
        class="credentials-dialog"
      >
        <div class="title">{{ platformInfo.title }}</div>

        <div class="content">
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

          <!-- Download Buttons -->
          <div class="download-buttons">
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

const { t } = useI18n()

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
    serverLabel: isMT5 ? t('ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.SERVER') : 'Host',
    host: platformData.value.host
  }
})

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
</script>

<style lang="scss" scoped>
.credentials-dialog {
  width: 295px;

  // height: 376px;
  padding: 20px 15px;

  // background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
  // background-size: 100% 100%;
  // background: linear-gradient(180deg, #ffc2a0 0%, #fff 32%);
  overflow: auto;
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

    .download-buttons {
      display: flex;
      gap: 12px;
      margin-top: 8px;

      .download-btn {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 83px;
        height: 36px;
        background: $primary-color;
        border-radius: 10px;
        cursor: pointer;
        gap: 2px;
        transition: all 0.3s ease;

        &:hover {
          opacity: 0.8;
        }

        .download-icon {
          width: 16px;
          height: 16px;
          object-fit: contain;
        }

        .download-text {
          color: #fff;
          font-size: 10px;
          font-weight: 500;
          line-height: 1;
          white-space: nowrap;
        }
      }
    }
  }
}
</style>
