<template>
  <div class="invite-section">
    <!-- 当用户已领取时显示的蒙版 -->
    <div
      class="invite-section-overlay"
      v-if="
        freeAccountStore.freeAccountData.userGiveState === freeAccountStore.USER_GIVE_STATE.RECEIVED
      "
    >
      <div class="invite-section-overlay-text">{{ t('FREE_ACCOUNT.FREE_ACCOUNT_RECEIVED') }}</div>
    </div>

    <!-- 顶部区域：Radeem Now -->
    <div class="tip-title">
      {{ t('FREE_ACCOUNT.NO_NEED_WAIT') }}
    </div>

    <!-- 中间区域：账户信息与邀请按钮 -->
    <div class="account-invite-container">
      <div class="account-text">
        <div class="label">
          {{ t('FREE_ACCOUNT.ACCOUNT_LABEL') }}:
          <span class="value">{{ freeAccountStore.freeAccountData.accountBalance }}</span>
        </div>
        <div class="note">{{ t('FREE_ACCOUNT.NO_WAIT_NOTE') }}</div>
      </div>

      <div
        class="invite-button"
        :class="{ 'get-now': freeAccountStore.canGetFreeAccountByInvites }"
        @click="freeAccountStore.canGetFreeAccountByInvites ? handleGetNow() : handleInvite()"
      >
        {{
          freeAccountStore.canGetFreeAccountByInvites
            ? t('FREE_ACCOUNT.GET_NOW')
            : t('FREE_ACCOUNT.INVITE_FRIENDS')
        }}
      </div>
    </div>

    <!-- 底部区域：好友支持列表 -->
    <div class="friends-support">
      <div class="support-title">{{ t('FREE_ACCOUNT.FRIENDS_SUPPORT_LIST') }}</div>

      <div class="support-progress">
        <div class="progress-bar" ref="progressBarRef">
          <!-- 进度条 -->
          <div
            class="progress-with-indicator"
            :style="{ width: `${progressPercentage}%` }"
            :class="{
              'zero-progress': progressPercentage === 0 + 1,
              'full-progress': progressPercentage === 100
            }"
          ></div>

          <!-- 节点标记 - 修改节点样式 -->
          <span
            v-for="i in 3"
            :key="i"
            class="mark"
            :class="{ completed: successInviteCount >= i }"
            :style="{ left: `${i * 33.3}%` }"
          ></span>
        </div>
        <div class="progress-labels">
          <span class="label" style="left: 0">0</span>
          <span class="label" style="left: 33.3%">1</span>
          <span class="label" style="left: 66.6%">2</span>
          <span class="label" style="right: 0">3</span>
        </div>
        <div class="progress-value">{{ freeAccountStore.freeAccountData.accountBalance }}</div>
      </div>

      <!-- 好友列表 -->
      <div class="friends-list">
        <div
          class="friend-item"
          v-for="(friend, index) in freeAccountStore.inviteUserList"
          :key="index"
        >
          <div class="phone">{{ friend.phone }}</div>
          <div class="status" :class="{ success: friend.userInviteState === 1 }">
            {{
              friend.userInviteState === 1
                ? t('FREE_ACCOUNT.INVITE_USER_STATE.SUPPORT_SUCCESSFULLY')
                : t('FREE_ACCOUNT.INVITE_USER_STATE.WAITING_FOR_KYC')
            }}
          </div>
          <div class="date">{{ friend.inviteTime }}</div>
        </div>
      </div>
    </div>

    <!-- 邀请二维码对话框 -->
    <InviteQRCodeDialog
      :visible="showInviteDialog"
      @update:visible="showInviteDialog = $event"
      @close="onDialogClose"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap } from 'gsap'
import { useFreeAccountStore } from '@/stores/free-account'
import InviteQRCodeDialog from './InviteQRCodeDialog.vue'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { POPUP_BURIAL_POINT_TYPE } from '@/constants/enums'

const { t } = useI18n()
const freeAccountStore = useFreeAccountStore()

// DOM引用
const progressBarRef = ref(null)

// 用于动画的进度值
const animatedProgress = ref(0)
const progressPercentage = computed(() => {
  // 进度值最大为3（100%）
  const offset = 1
  const cappedProgress = Math.min(animatedProgress.value, 3)
  const progress = (cappedProgress / 3) * 100
  return progress === 100 ? progress : progress + offset
})

// 邀请对话框显示状态
const showInviteDialog = ref(false)

// 邀请按钮点击事件
const handleInvite = () => {
  console.log('Invite Friends clicked')

  // 记录埋点 - 免费账户领取页面点击邀请好友（非阻塞方式）
  Promise.resolve(
    saveBurialPointLogApi({
      pointType: POPUP_BURIAL_POINT_TYPE.FREE_ACCOUNT_GIVE_PAGE_INVITE_CLICK
    })
  )

  // 显示邀请二维码对话框
  showInviteDialog.value = true
  // 触发邀请事件
  emit('invite')
}

// 立即获取按钮点击事件
const handleGetNow = async () => {
  try {
    // 记录埋点 - 免费账户领取页面点击领取按钮（非阻塞方式）。后端加了，这里先注释
    // Promise.resolve(
    //   saveBurialPointLogApi({
    //     pointType: POPUP_BURIAL_POINT_TYPE.FREE_ACCOUNT_GIVE_PAGE_BUTTON_CLICK
    //   })
    // )

    const response = await freeAccountStore.giveFreeAccount(
      freeAccountStore.FREE_ACCOUNT_GIVE_WAY.INVITE_FRIENDS
    )

    // 根据领取结果处理
    const result = response.data?.userGiveResult

    // 如果领取成功，记录埋点 - 免费账户领取页面领取成功。后端加了，这里先注释
    // if (result === freeAccountStore.USER_GIVE_RESULT.SUCCESS) {
    //   Promise.resolve(
    //     saveBurialPointLogApi({
    //       pointType: POPUP_BURIAL_POINT_TYPE.FREE_ACCOUNT_GIVE_PAGE_SUCCESS
    //     })
    //   )
    // }

    // 通知父组件显示对应弹窗
    emit('getNow', result)
  } catch (error) {
    console.error('Failed to get free account through invites:', error)
    // 发生错误时，显示领取失败的弹窗
    emit('getNow', freeAccountStore.USER_GIVE_RESULT.FAIL)
  }
}

// 对话框关闭事件
const onDialogClose = () => {
  showInviteDialog.value = false
}

// 执行进度条动画
const animateProgress = targetValue => {
  // 使用GSAP动画，从当前值增长到目标值
  gsap.to(animatedProgress, {
    value: targetValue,
    duration: 1.5, // 动画持续时间
    ease: 'power2.out' // 缓动函数，先快后慢
  })
}

// 监听邀请人数变化，实时更新动画
watch(
  () => freeAccountStore.inviteNum,
  newValue => {
    animateProgress(newValue)
  }
)

// 定义事件
const emit = defineEmits(['invite', 'getNow'])

// 打开邀请对话框方法
const openInviteDialog = async () => {
  try {
    // 确保邀请链接已加载
    if (!freeAccountStore.inviteLink) {
      await freeAccountStore.fetchPropInviteLink()
    }
    // 显示邀请二维码对话框
    showInviteDialog.value = true
    console.log('Invite dialog opened')
    return true
  } catch (error) {
    console.error('Failed to open invite dialog:', error)
    return false
  }
}

// 暴露方法给父组件
defineExpose({
  openInviteDialog
})

// 组件挂载后执行动画
onMounted(async () => {
  // 获取邀请用户列表
  try {
    await freeAccountStore.fetchPropInviteUserList()
  } catch (error) {
    console.error('Failed to fetch invite user list:', error)
  }

  // 重置动画起点
  animatedProgress.value = 0

  // 延迟执行动画，给页面渲染留出时间
  setTimeout(() => {
    animateProgress(freeAccountStore.inviteNum)
  }, 300)
})
</script>

<style lang="scss" scoped>
// 邀请部分样式
.invite-section {
  position: absolute;
  top: 455px;
  left: 15px;
  width: 350px;
  height: 285px;
  padding: 0;
  border-radius: 22px;
  overflow: hidden;
  background-color: #fff;
  box-shadow: 0 2px 12px rgb(0 0 0 / 8%);

  // 蒙版样式
  .invite-section-overlay {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    background-color: rgb(0 0 0 / 50%);

    .invite-section-overlay-text {
      width: 250px;
      color: #fff;
      font-size: 30px;
      font-weight: bold;
      line-height: normal;
      text-align: center;
    }
  }

  // 顶部区域：No need to wait
  .tip-title {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    justify-content: center;
    align-items: center;
    width: 186px;
    height: 45px;
    padding: 10px 0;
    background: linear-gradient(180deg, #fefefc 0%, #fff4eb 3%, #ffe2ca 100%);
    color: #c52a00;
    font-size: 20px;
    font-weight: 800;
    line-height: 1;
    text-align: center;
    border-radius: 0 0 24px 24px;
  }

  // 中间区域：账户信息与邀请按钮
  .account-invite-container {
    position: absolute;
    top: 55px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 330px;
    height: 72px;
    padding: 20px 12px;
    border-radius: 12px;
    background: #fff4ee;
    background-color: #fff4ee;

    .account-text {
      .label {
        color: #ff0c0c;
        font-size: 15px;
        font-weight: bold;

        .value {
          font-size: 15px;
          font-weight: bold;
          margin-left: 5px;
        }
      }

      .note {
        color: #666;
        font-size: 11px;
        margin-top: 4px;
      }
    }

    .invite-button {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100px;
      height: 33px;
      background: linear-gradient(184deg, #ffb623 11%, #ff3d20 91%);
      color: #fff;
      font-size: 13px;
      font-weight: bold;
      text-align: center;
      line-height: 1;
      border-radius: 100px;
      box-shadow: 0 5px 15px rgb(255 102 0 / 30%);
      box-sizing: border-box;
      border: 1px solid #fff;

      &:active {
        opacity: 0.9;
        transform: scale(0.98);
      }

      &.get-now {
        // background: linear-gradient(184deg, #07c557 11%, #05a141 91%);
        // box-shadow: 0 5px 15px rgb(5 161 65 / 30%);
      }
    }
  }

  // 底部区域：好友支持列表
  .friends-support {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    height: 160px;
    padding: 15px 20px 5px;
    background-color: #fff;
    overflow: hidden;

    .support-title {
      color: #333;
      font-size: 11px;
      font-weight: 500;
      margin-bottom: 15px;
    }

    .support-progress {
      position: relative;
      margin: 15px 0;

      .progress-bar {
        position: relative;
        width: 100%;
        height: 8px;
        background: #fff4ee;
        border-radius: 4px;
        overflow: visible; // 修改为visible以显示溢出的节点圆点

        .progress-with-indicator {
          position: relative;
          height: 100%;
          background: linear-gradient(90deg, #ffa726, #ff5722);
          border-radius: 4px;
          transition: width 0.5s ease;

          &::after {
            content: '';
            position: absolute;
            top: 50%;
            right: 4px;
            width: 4px;
            height: 4px;
            background-color: #fff;
            border: 2px solid #ff3d20;
            border-radius: 50%;
            transform: translate(50%, -50%);
            box-shadow: 0 0 4px rgb(255 61 32 / 50%);
          }

          // 进度为0时指示器位置调整
          &.zero-progress::after {
            right: 0 !important;
          }
        }

        .mark {
          position: absolute;
          top: 50%;
          z-index: 2;
          width: 4px;
          height: 4px;
          margin-left: -2px; // 居中对齐
          background-color: #fff;
          border: 2px solid #fff;
          border-radius: 50%;
          transform: translateY(-50%);
          box-sizing: border-box;

          &.completed {
            background-color: #fff;
            border-color: #fff;
          }
        }
      }

      .progress-labels {
        position: relative;
        height: 20px;

        .label {
          position: absolute;
          top: 5px;
          transform: translateX(-50%);
          color: #666;
          font-size: 11px;

          &:first-child,
          &:last-child {
            transform: none;
          }
        }
      }

      .progress-value {
        position: absolute;
        top: 50%;
        right: 0;
        z-index: 10;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 16.5px;
        padding: 2px 4px;
        background: linear-gradient(182deg, #ffb623 6%, #ff3d20 97%);
        color: #fff;
        font-size: 9px;
        font-weight: bold;
        transform: translateY(-50%);
        min-width: 24px;
        margin-top: -10px;
        border-radius: 2.5px;
        box-sizing: border-box;
        border: 0.5px solid #fff;
      }
    }

    .friends-list {
      height: 80px;
      overflow: hidden auto;

      .friend-item {
        display: flex;
        justify-content: space-between;
        margin: 0 0 12px;

        &:last-child {
          border-bottom: none;
        }

        .phone,
        .status,
        .date {
          color: #666;
          font-size: 10px;
        }

        .status {
          color: #f60;

          &.success {
            color: #07c557;
          }
        }
      }
    }
  }
}
</style>
