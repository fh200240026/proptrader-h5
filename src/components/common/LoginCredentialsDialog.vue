<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <div class="credentials-dialog">
        <div class="title">{{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.TITLE }}</div>

        <div class="content">
          <!-- Login -->
          <div class="info-row">
            <div class="row-content">
              <div class="label">{{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.LOGIN }}</div>
              <div class="value">
                <span class="copy-text">{{ login }}</span>
                <img
                  v-touch
                  v-clipboard="'copy-text'"
                  class="copy-icon"
                  src="@/assets/images/icon_copy@2x.png"
                />
              </div>
            </div>
          </div>

          <!-- Master Password -->
          <div class="info-row">
            <div class="row-content">
              <div class="label">
                <span>
                  {{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.MASTER_PASSWORD }}
                </span>
                <div v-touch class="change-btn" @click="handleChangePassword('master')">
                  <img src="@/assets/images/icon_edit@2x.png" class="change-icon" />
                  <span>{{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.CHANGE }}</span>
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
                <img
                  v-touch
                  v-clipboard="'copy-text'"
                  class="copy-icon"
                  data-copy-type="password"
                  src="@/assets/images/icon_copy@2x.png"
                />
              </div>
            </div>
          </div>

          <!-- Read-only Password -->
          <div class="info-row">
            <div class="row-content">
              <div class="label">
                <span>{{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.READ_ONLY_PASSWORD }}</span>
                <div v-touch class="change-btn" @click="handleChangePassword('readonly')">
                  <img src="@/assets/images/icon_edit@2x.png" class="change-icon" />
                  <span>{{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.CHANGE }}</span>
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
                <img
                  v-touch
                  v-clipboard="'copy-text'"
                  class="copy-icon"
                  data-copy-type="password"
                  src="@/assets/images/icon_copy@2x.png"
                />
              </div>
            </div>
          </div>

          <!-- Server -->
          <div class="info-row">
            <div class="row-content">
              <div class="label">{{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.LABELS.SERVER }}</div>
              <div class="value">
                <span class="copy-text">{{
                  TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.SERVER_NAME
                }}</span>
                <img
                  v-touch
                  v-clipboard="'copy-text'"
                  class="copy-icon"
                  src="@/assets/images/icon_copy@2x.png"
                />
              </div>
            </div>
          </div>

          <!-- Platform -->
          <div class="platform">
            <img src="@/assets/images/icon_download@2x.png" class="mt5-icon" />
            <span>{{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.PLATFORM }}</span>
          </div>

          <!-- Download Buttons -->
          <div class="download-buttons">
            <div v-touch class="download-btn android" @click="handleDownload('android')">
              <!-- {{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.ANDROID }} -->
            </div>
            <div v-touch class="download-btn ios" @click="handleDownload('ios')">
              <!-- {{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.IOS }} -->
            </div>
            <div v-touch class="download-btn web" @click="handleDownload('web')">
              <!-- {{ TEXTS.ACCOUNT_LIST.CREDENTIALS_DIALOG.BUTTONS.WEB_TRADING }} -->
            </div>
          </div>
        </div>
      </div>
    </base-dialog>
  </teleport>

  <!-- 添加修改密码弹窗 -->
  <change-password-dialog
    v-model="showChangePasswordDialog"
    :type="changePasswordType"
    :login="login"
    @password-updated="fetchPasswords"
  />
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { showToast } from 'vant'
import BaseDialog from './BaseDialog.vue'
import ChangePasswordDialog from './ChangePasswordDialog.vue'
import { TEXTS } from '@/constants/texts'
import { getPasswordApi } from '@/server/api/get-password'
import { useDownloadStore } from '@/stores/download'
import { asyncWindowOpen } from '@/utils/window-utils'
import { _formatText } from '@/utils'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  login: {
    type: [String, Number],
    required: false,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])
const downloadStore = useDownloadStore()

// 图标资源
const showIcon = new URL('@/assets/images/icon_display@2x.png', import.meta.url).href
const hideIcon = new URL('@/assets/images/icon_hide@2x.png', import.meta.url).href

const showMasterPassword = ref(false)
const showReadonlyPassword = ref(false)
const passwords = ref({
  passMain: '',
  passInvestor: ''
})

// 重置密码数据
const resetPasswords = () => {
  passwords.value.passMain = ''
  passwords.value.passInvestor = ''
}

// 获取密码
const fetchPasswords = async () => {
  if (props.login) {
    try {
      const response = await getPasswordApi(props.login)
      if (response?.data) {
        passwords.value.passMain = response.data.passMain || ''
        passwords.value.passInvestor = response.data.passInvestor || ''
      }
    } catch (error) {
      console.error('Failed to fetch passwords:', error)
      showToast({
        message: _formatText(TEXTS.ERRORS.FETCH_PASSWORDS_ERROR, {
          message: error.message || 'Unknown error'
        }),
        position: 'middle'
      })
      resetPasswords()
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
      fetchPasswords()
    }
  }
)

// 添加修改密码相关的状态
const showChangePasswordDialog = ref(false)
const changePasswordType = ref('')

// 修改 handleChangePassword 函数
const handleChangePassword = type => {
  changePasswordType.value = type
  showChangePasswordDialog.value = true
}

// 获取下载链接
onMounted(async () => {
  try {
    await downloadStore.fetchDownloadLinks()
  } catch (error) {
    console.error('Failed to fetch download links:', error)
    showToast({
      message: TEXTS.ERRORS.FETCH_DOWNLOAD_LINKS,
      position: 'middle'
    })
  }
})

const handleDownload = async platform => {
  const link = {
    android: downloadStore.downloadLinks.android,
    ios: downloadStore.downloadLinks.ios,
    web: downloadStore.downloadLinks.windows // web 使用 windows 链接
  }[platform]

  if (link) {
    try {
      await asyncWindowOpen(link)
    } catch (error) {
      console.error('Failed to open download link:', error)
      showToast({
        message: TEXTS.ERRORS.OPEN_DOWNLOAD_LINK,
        position: 'middle'
      })
    }
  } else {
    showToast({
      message: TEXTS.ERRORS.DOWNLOAD_LINK_NOT_AVAILABLE,
      position: 'middle'
    })
  }
}
</script>

<style lang="scss" scoped>
.credentials-dialog {
  width: 295px;
  height: 376px;
  padding: 20px 15px;
  border-radius: 30px;
  background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
  background-size: 100% 100%;
  overflow: auto;

  .title {
    margin-bottom: 8px;
    color: $text-black-3;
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
      border: 1px solid #ffb58a;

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
          flex: none;
          width: 110px;
          height: 100%;
          color: $text-black-2;
          font-size: 14px;
          margin-bottom: 0;
          margin-right: 8px;
          line-height: 16px;
          white-space: nowrap;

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
            border-radius: 10px;
            border: 1px solid #f15b44;

            .change-icon {
              width: 12px;
              height: 12px;
              line-height: 20px;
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
          flex: 1;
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

      .mt5-icon {
        width: 13px;
        height: 13px;
        margin-right: 5px;
      }

      span {
        color: $text-black-3;
        font-family: $font-family-bold;
        font-size: 18px;
        line-height: 23px;
      }
    }

    .download-buttons {
      display: flex;
      gap: 12px;
      margin-top: 8px;

      .download-btn {
        width: 83px;
        height: 36px;
        border-radius: 20px;
        background-size: 100% 100%;
        background-position: center;
        background-repeat: no-repeat;
        cursor: pointer;

        &.android {
          background-image: url('@/assets/images/btn_Android@2x.png');
        }

        &.ios {
          background-image: url('@/assets/images/btn_IOS@2x.png');
        }

        &.web {
          background-image: url('@/assets/images/btn_Web trading@2x.png');
        }
      }
    }
  }
}
</style>
