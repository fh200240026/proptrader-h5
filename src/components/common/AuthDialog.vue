<template>
  <teleport to="body"
    ><
    <van-dialog
      v-model:show="data.show"
      :show-confirm-button="false"
      :close-on-click-overlay="false"
      :overlay="false"
      class-name="ad-modal"
    >
      <div class="ad-content">
        <div :class="isPCDevice ? 'ignore-auth-dialog' : 'auth-dialog'">
          <div class="common-dialog-wrapper">
            <!-- 使用CommonDialog的样式，但不使用组件本身 -->
            <div class="common-dialog-content">
              <!-- 描述文本 -->
              <div class="description" v-html="formattedDescription"></div>

              <!-- 按钮区域 -->
              <div class="buttons">
                <div class="primary-button signup-btn" @click="handleLogin(true)">
                  {{ t('AUTH_LOGIN_DIALOG.SIGN_IN_BTN', 'Sign up') }}
                </div>
                <div class="primary-button login-btn" @click="handleLogin(false)">
                  {{ t('AUTH_LOGIN_DIALOG.LOGIN_BTN', 'Login') }}
                </div>
              </div>
            </div>

            <!-- type="type2"样式的关闭按钮 -->
            <div class="dialog-close-btn" @click.stop="data.show = false">
              <van-icon color="#fff" name="cross" />
            </div>
          </div>
        </div>
      </div>
    </van-dialog>
  </teleport>
</template>

<script setup>
import { computed } from 'vue'
import { ROUTES } from '@/constants/routes'
import router from '@/router'
import { useAuthStore } from '@/stores/auth-dialog'
import { useI18n } from 'vue-i18n'
import { useDeviceType } from '@/composables/useDeviceType'
import { trackType2 } from '@/server/api/save-event-tracking-log'

// 响应式状态
const { data } = useAuthStore()

const { t } = useI18n()

const { isPCDevice } = useDeviceType()

// 处理文本高亮的方法
const formatHighlightText = text => {
  return text.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="dialog-highlight">$1</span>'
  )
}

// 格式化描述文本
const formattedDescription = computed(() => {
  // 从翻译文件获取带高亮标记的文本，并直接传入账户规模作为参数
  const rawText = t('AUTH_LOGIN_DIALOG.TIP')

  // 应用高亮格式化
  return formatHighlightText(rawText)
})

const handleLogin = isRegister => {
  // 添加登录注册按钮埋点
  if (isRegister) {
    trackType2._trackSignup()
  } else {
    trackType2._trackLogin()
  }

  router.push({
    name: ROUTES.LOGIN,
    query: {
      isRegister
    }
  })
  data.show = false
}
</script>

<style lang="scss" scoped>
.ad-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  transform-origin: 0% 0%; /* 统一变换原点为左上角 */
}

.ad-content-minimized {
  display: flex;
  width: 100%;
  height: 100%;
  transform-origin: 0% 0%; /* 统一变换原点为左上角 */
  will-change: transform, opacity;
  backface-visibility: hidden;
  pointer-events: auto;
  touch-action: none; /* 防止触摸设备上的默认行为 */
}

:deep(.popup-minimized) {
  position: absolute; /* 使用绝对定位 */
  top: 0; /* 确保靠上 */
  left: 0; /* 确保靠左 */
  z-index: 2001;
  cursor: move; /* 改为move光标 */
  overflow: visible;
  transform-origin: 0% 0%; /* 统一变换原点为左上角 */
  transform: translateZ(0);
  pointer-events: auto;
  user-select: none; /* 防止拖动时选中文本 */

  .close-btn {
    display: none;
  }

  .bg-element {
    display: none;
  }
}

.debug-info {
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 2002;
  padding: 10px;
  background: rgb(0 0 0 / 70%);
  color: white;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1.5;
}
</style>

<style lang="scss">
.ad-dialog-container {
  position: relative;
  z-index: 2001;
  width: 100%;
  height: 70vh;
  background-color: red;
}

.ad-modal {
  position: relative;
  top: 50% !important;
  z-index: 2001;
  display: flex;
  align-items: center;
  width: 100% !important;
  height: 100%;
  margin: 0;

  // max-width: calc(100% - 40px) !important;
  max-width: 100% !important;
  background-color: transparent !important;
  pointer-events: auto;
  overflow: visible !important;
  transform: translateZ(0); // 强制使用GPU加速

  &.is-hidden {
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 0.2s ease,
      visibility 0.2s ease;
  }

  &.minimized-dialog {
    position: absolute; // 改用absolute定位
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none; // 确保整个弹窗容器允许点击穿透
    overflow: visible;

    // 确保容器在最小化时不会干扰内容定位
    .van-dialog__content {
      width: 100%;
      height: 100%;
      background-color: transparent;
      overflow: visible;
      pointer-events: none; // 允许点击穿透到内容以外的区域
      will-change: transform;
      transform: none;

      // 确保内部实际内容区域可接收点击
      .ad-content {
        position: relative;
        width: 100%;
        height: 100%;
        pointer-events: none; // 确保ad-content也允许点击穿透

        // 只有实际的弹窗内容可以接收点击
        > * {
          pointer-events: auto; // 只有实际内容区域接收点击
          position: relative; // 确保内容保持在正确的层级
          z-index: 2001; // 保持内容在最上层
        }
      }
    }

    &:not(.is-hidden) {
      opacity: 1;
      visibility: visible;
      transition:
        opacity 0.2s ease,
        visibility 0.2s ease;
    }
  }

  .van-dialog__content {
    position: relative;
    width: 100%;
    height: 100%;
    background-color: transparent;
    pointer-events: auto;
    overflow: visible;
  }

  .van-dialog__footer {
    display: none;
  }

  .van-dialog__indicator {
    width: 6px;
    height: 6px;
    background-color: rgb(255 255 255 / 40%);
    border: 1px solid rgb(0 0 0 / 10%);
    opacity: 1;
    border-radius: 50%;
    transition: all 0.3s;

    &--active {
      background-color: $primary-color;
    }
  }
}

.is-opacity {
  opacity: 0;
}

.auth-dialog,
.ignore-auth-dialog {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  transform-origin: 0% 0%;

  .common-dialog-wrapper {
    position: relative;
    transform-origin: 0% 0%;
  }

  /* 以下样式从CommonDialog.vue复制而来 */
  .common-dialog-content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 294px;
    padding: 24px 18px 16px;
    background: rgb(255 255 255 / 4%);
    color: $primary-light-blue;
    font-family: Poppins;
    font-size: 14px;
    font-weight: 400;
    text-align: center;
    min-height: 214px;
    overflow: hidden;
    font-style: normal;
    line-height: normal;
    border-radius: 16px;
    border: 1px solid rgb(255 255 255 / 10%);
    backdrop-filter: blur(35.7px);

    // &::before {
    //   position: absolute;
    //   top: 0;
    //   left: 0;
    //   z-index: -10;
    //   width: 100%;
    //   height: 100%;
    //   background-color: #fff;
    //   border-radius: 8px;
    //   content: '';
    // }

    // &::after {
    //   position: absolute;
    //   top: 0;
    //   left: 0;
    //   z-index: -1;
    //   width: 100%;
    //   height: 210px;
    //   border-radius: 8px;

    //   // background: linear-gradient(141deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 42%),
    //   //   linear-gradient(
    //   //     203deg,
    //   //     rgb(255 243 23 / 23.5%) -2%,
    //   //     rgb(255 255 255 / 0%) 50%,
    //   //     rgb(255 255 255 / 0%) 50%
    //   //   ),
    //   //   linear-gradient(179deg, #ffd19f -17%, #fff 45%);
    //   background: linear-gradient(180deg, $primary-color 0%, #fff 32%);
    //   content: '';
    // }

    &::before {
      position: absolute;
      top: -94px;
      left: -93px;
      width: 187px;
      height: 187px;
      background: #6daaff;
      content: '';
      filter: blur(108.5px);
    }

    *:not(.van-icon, .van-icon *) {
      font-family: $font-family-sf-pro-display;
    }
  }

  .description {
    margin: 10px 0 0;
    color: #fff;
    font-family: Poppins;
    font-size: 14px;
    font-weight: normal;
    font-weight: 400;
    text-align: left;
    margin-bottom: 84px;
    min-height: 56px;

    // max-height: calc(100% - 125px);
    overflow-y: auto;
    letter-spacing: 0;
    font-style: normal;
    line-height: normal;

    :deep(.dialog-highlight) {
      color: #f15c43;
      font-weight: 700;
    }
  }

  .buttons {
    position: absolute;
    bottom: 15px;
    display: flex;
    align-items: center;
    width: 100%;
    gap: 15px;
    padding: 0 10px;
  }

  .primary-button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 250px;
    height: 44px;
    margin-bottom: 16px;

    // background-color: #f15c43;
    background-color: $primary-color;
    color: white;
    font-size: 18px;
    font-weight: bold;
    line-height: normal;
    border-radius: 22px;
    cursor: pointer;

    &:active {
      opacity: 0.9;
      transform: scale(0.98);
    }
  }

  .login-btn {
    border-radius: 55px;
    background: #fff;
    color: #000;
    font-family: Poppins;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-transform: capitalize;
  }

  .signup-btn {
    background: transparent;
    border-radius: 55px;
    border: 0.5px solid #fff;
    color: #fff;
    font-family: Poppins;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-transform: capitalize;
  }

  /* type="type2"样式的关闭按钮 */
  .dialog-close-btn {
    position: absolute;
    top: 8px;
    right: 8px;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 22px;
    height: 22px;
    cursor: pointer;

    :deep(.van-icon) {
      color: #fff;
      font-size: 16px;
    }

    &:active {
      opacity: 0.7;
    }
  }
}
</style>
