<template>
  <el-dialog v-model="open" :title="$t('PC.VERIFY.VERIFY')" width="800">
    <div class="card-con">
      <div class="card-status">
        <span v-if="currentUser.infoCompleteProgress === 0">{{ $t('PC.VERIFY.noVerify') }}</span>
        <span v-if="currentUser.infoCompleteProgress === 2">{{ $t('PC.VERIFY.underReview') }}</span>
        <span v-else-if="![2, 0].includes(currentUser.infoCompleteProgress || 0)">{{
          $t('PC.VERIFY.verified')
        }}</span>
      </div>
      <div class="card-title">Level 1.{{ $t('PC.VERIFY.accountOpening.verify') }}</div>
      <div class="card-desc">{{ $t('PC.VERIFY.accountOpening.accountOpeningTip') }}</div>
      <div class="info-content">
        <div class="info-item">
          <div class="item-title">{{ $t('PC.VERIFY.requirements') }}</div>
          <div class="item-v-state">
            <span class="item-v-icon">
              <el-icon
                :style="{ color: currentUser.infoCompleteProgress !== 0 ? '#64dace' : '#f3b95d' }"
                ><CircleCheckFilled
              /></el-icon>
            </span>
            <span>{{ $t('PC.VERIFY.selfInfo') }}</span>
          </div>
          <div class="item-v-state">
            <span class="item-v-icon">
              <el-icon
                :style="{ color: currentUser.infoCompleteProgress !== 0 ? '#64dace' : '#f3b95d' }"
                ><CircleCheckFilled
              /></el-icon>
            </span>
            <span>{{ $t('PC.VERIFY.accountSetting') }}</span>
          </div>
        </div>
        <div class="info-item last">
          <div class="item-title">{{ $t('PC.VERIFY.permission') }}</div>
          <div class="item-v-state">
            <span class="item-v-icon">
              <el-icon><User /></el-icon>
            </span>
            <span>{{ $t('PC.VERIFY.tradingAccount') }}</span>
          </div>
          <div class="item-v-state">
            <span class="item-v-icon">
              <el-icon><CreditCard /></el-icon>
            </span>
            <span>{{ $t('PC.VERIFY.Deposit') }}</span>
          </div>
        </div>
        <el-button
          v-if="[0, 1].includes(currentUser.infoCompleteProgress || 0)"
          type="primary"
          size="large"
          class="auth-btn"
          @click="handleAuth(0)"
          >{{ $t('PC.VERIFY.VERIFY') }}</el-button
        >
      </div>
    </div>
    <div class="card-con">
      <div class="card-status">
        <span v-if="[0, 1].includes(currentUser.infoCompleteProgress)">{{
          $t('PC.VERIFY.noVerify')
        }}</span>
        <span v-if="currentUser.infoCompleteProgress === 2">{{ $t('PC.VERIFY.underReview') }}</span>
        <span v-else-if="currentUser.infoCompleteProgress === 3">{{
          $t('PC.VERIFY.verified')
        }}</span>
      </div>
      <div class="card-title">Level 2.{{ $t('PC.VERIFY.identification.approve') }}</div>
      <div class="card-desc">{{ $t('PC.VERIFY.identification.tip') }}</div>
      <div class="info-content">
        <div class="info-item">
          <div class="item-title">{{ $t('PC.VERIFY.requirements') }}</div>
          <div class="item-v-state">
            <span class="item-v-icon">
              <el-icon
                :style="{ color: currentUser.infoCompleteProgress === 3 ? '#64dace' : '#f3b95d' }"
                ><CircleCheckFilled
              /></el-icon>
            </span>
            <span>{{ $t('PC.VERIFY.userInfo') }}</span>
          </div>
          <div class="item-v-state">
            <span class="item-v-icon">
              <el-icon
                :style="{ color: currentUser.infoCompleteProgress === 3 ? '#64dace' : '#f3b95d' }"
                ><CircleCheckFilled
              /></el-icon>
            </span>
            <span>{{ $t('PC.VERIFY.IdentificationPhoto') }}</span>
          </div>
        </div>
        <div class="info-item last">
          <div class="item-title">{{ $t('PC.VERIFY.permission') }}</div>
          <div class="item-v-state">
            <span class="item-v-icon">
              <el-icon><DataLine /></el-icon>
            </span>
            <span>{{ $t('PC.VERIFY.trading') }}</span>
          </div>
        </div>
        <el-button
          v-if="[0, 1].includes(currentUser.infoCompleteProgress || 0)"
          type="primary"
          size="large"
          class="auth-btn"
          :disabled="currentUser.infoCompleteProgress !== 1"
          @click="handleAuth(1)"
          >{{ $t('PC.VERIFY.VERIFY') }}</el-button
        >
      </div>
    </div>
    <template #footer> </template>
  </el-dialog>
</template>

<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { CircleCheckFilled, CreditCard, User, DataLine } from '@element-plus/icons-vue'
import { useUserVerifyStore } from '@/stores/user-verify'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'

const userVerifyStore = useUserVerifyStore()
const currentUserInfoStore = useCurrentUserInfoStore()

const open = computed({
  get: () => userVerifyStore.open,
  set: val => {
    userVerifyStore.open = val
  }
})

const { userInfo: currentUser } = storeToRefs(currentUserInfoStore)

const handleAuth = authStep => {
  userVerifyStore.openVerify = true
  userVerifyStore.authStep = authStep
}
</script>

<style lang="scss" scoped>
.card-con {
  font-size: 12px;
  margin-top: 24px;
  border: 1px solid #e3e4e5;
  border-radius: 12px;
  position: relative;
  padding: 20px;
  box-sizing: border-box;
  color: #fff;
  &:first-child {
    margin-top: 0;
  }
  .card-status {
    position: absolute;
    right: 0;
    top: 0;
    padding: 2px 12px;
    background: $primary-color-pc;
    border-radius: 0 12px 0 4px;
    color: #fff;
  }
  .card-title {
    color: #fff;
    font-size: 14px;
    font-weight: 600;
  }
  .info-content {
    display: flex;
    position: relative;
    .info-item {
      margin-top: 12px;
      padding-right: 10px;
      min-width: 172px;
      &.last {
        border-left: 1px dotted #e3e4e5;
        padding-left: 20px;
      }
      .item-v-state {
        box-sizing: border-box;
        padding-left: 24px;
        position: relative;
        margin: 12px 0 6px;
        line-height: 1.7;
        .item-v-icon {
          position: absolute;
          left: 2px;
          top: 2px;
          font-size: 16px;
          line-height: 1;
        }
      }
    }
    .auth-btn {
      padding: 0 20px;
      position: absolute;
      right: 20px;
      bottom: 40px;
      z-index: 9;
      font-size: 14px;
    }
  }
}
</style>
