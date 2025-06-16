<template>
  <div class="verify-card">
    <div class="card-info">
      <div class="card-info-title">
        {{
          currentUser?.infoCompleteProgress === 0
            ? $t('PC.VERIFY.accountOpening.title')
            : $t('PC.VERIFY.userInfo')
        }}
      </div>
      <div class="card-info-desc">
        {{
          currentUser?.infoCompleteProgress === 0
            ? $t('PC.VERIFY.accountOpening.accountOpeningTip')
            : $t('PC.VERIFY.identification.tip')
        }}
      </div>
    </div>
    <el-button
      :type="currentUser?.infoCompleteProgress === 2 ? 'text' : 'primary'"
      :disabled="currentUser?.infoCompleteProgress === 2"
      class="auth-btn"
      @click="handleAuth"
    >
      <span>
        {{
          currentUser?.infoCompleteProgress === 2
            ? $t('PC.VERIFY.underReview')
            : $t('PC.VERIFY.VERIFY')
        }}
      </span>
    </el-button>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useUserVerifyStore } from '@/stores/user-verify'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'

const userVerifyStore = useUserVerifyStore()
const currentUserInfoStore = useCurrentUserInfoStore()

const { userInfo: currentUser } = storeToRefs(currentUserInfoStore)

const handleAuth = () => {
  userVerifyStore.openVerify = true
  userVerifyStore.authType = null
}
</script>

<style lang="scss" scoped>
.verify-card {
  width: 100%;
  min-height: 100px;
  background: #fff;
  border-radius: 18px;
  padding: 30px 100px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 24px;
  position: relative;
  &::before {
    content: '';
    width: 130px;
    height: 100%;
    background: url(data:image/png;base64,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)
      no-repeat;
    background-size: 100% 100%;
    position: absolute;
    top: 0;
    left: 0;
  }
  &::after {
    content: '';
    width: 130px;
    height: 100%;
    background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAAC4AgMAAAB8yf03AAAACVBMVEVHcEwD1scC0cPkGpRBAAAAA3RSTlMAFSz/G04pAAACg0lEQVRYw+3YsW4iSRDG8V9bzEhLNEgLEuS7gZ+iTzL5WILTTbaBjQ6egkcgsFfGEQFrwTzlBdBjxj5vdr5kvoDoU1V3q/5VNdCpU6dOnTp16tTpN+pBiVAiKzGOWLZcYYAwx3CO8QNWG0K9bvluItkw2f78i7DdkdebVrReJNzGs626I7zsW7bQRGuSLu4Izz+4ehNtgDBNtvkDXnatswUoYIZshlGJScSqK4JO/7MKiAgRGQzbiM4TgNkM400DYEy2GAmDSDaPjO4TMvWuhUyvIEyLRFaFxd+Eek9e75oTtaJ9e8TyiXBsc/oHwixxOqqweMLbpBHT1hUmPz7oIc2DhPKDB+nU6TM1SOUXZsgeMNngeo361VYQ5g0L91js2ywUhEFBmDacVli9ArhJwN/EFK2KfNticWhzWjRJy3O08fZ9NDCN5xmZPaazXb85W0yZX2+6Qd4MytdW06nTpy+pX9ubasSo2VR7EcOEzFWF/CkV+euUCQVuy0TWfWT8C6tE1omFQQ/TRNaoinxfXdpOABaRcJvYy35Gvm9Rt22hwLC4TDpZNtGa9fjUZSJO1CN/wGT3waAs0oOI6SeDu65gOv2niumbKjR0NgCeNtUt8v1l9Z7GR1ZiXhKqSLb1loUTgDdfm6m2pr+IXNfvARykaNljyZdFZPyC+sjVhS2RHKqSfBG5Pv5LtOKyh2Rb9JftQblOdx40O/kMYYP+Bqv2StCp02fNyJi+kebt/W3T+qNj2AIwP2JyfF/kgwTg1f2aL8/xbLsYbRHzGWE+I6tK+svE6QnAA/kBBjcJ558l+XNjOyROY/tsi0h/lZKuDqj3Z/T0yvOMDBXCr6bVpFkP/gF4ec1b7F4oVQAAAABJRU5ErkJggg==)
      no-repeat;
    background-size: 100% 100%;
    position: absolute;
    top: 0;
    right: 0;
  }
  .card-info {
    position: relative;
    z-index: 99;
    .card-info-title {
      margin-bottom: 10px;
      font-size: 18px;
      font-weight: bold;
    }
    .card-info-desc {
      line-height: 1.4;
    }
  }
  .auth-btn {
    position: static;
    z-index: 100;
  }
}
</style>
