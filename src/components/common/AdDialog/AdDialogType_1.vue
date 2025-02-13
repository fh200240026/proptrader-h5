<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="true"
    class-name="promotion-modal"
  >
    <div class="promotion-dialog">
      <div class="dialog-content">
        <div class="price">$19.8</div>
        <div class="equal">=</div>
        <div class="amount">$2000</div>
        <div class="desc">The 2,000 Challenge is now available for just $19.8</div>
        <div class="note">*It is valid within 7 days after registration.</div>
        <div class="start-btn" @click="handleStart">Start now</div>
      </div>
    </div>
    <div class="close-btn" @click.stop="handleClose">
      <van-icon name="cross" size="14" />
    </div>
  </van-dialog>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'

const router = useRouter()
const show = ref(false)

const handleStart = () => {
  router.push({ name: ROUTES.ADD_CHALLENGE })
  show.value = false
}

const handleClose = () => {
  show.value = false
}

defineExpose({
  show
})
</script>

<style lang="scss" scoped>
.promotion-dialog {
  position: relative;
  width: 280px;
  height: 280px;
  margin: 0 auto;
  background: url('@/assets/images/ad-dialog/ad-dialog_1.png') center/cover no-repeat;
  border-radius: 12px;
  overflow: hidden;

  .dialog-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
    padding: 20px;
    color: #03242a;
    text-align: center;
  }

  .price {
    color: #03242a;
    font-size: 32px;
    font-weight: bold;
    line-height: 1.2;
  }

  .equal {
    margin: 4px 0;
    font-size: 20px;
  }

  .amount {
    color: #03242a;
    font-size: 28px;
    font-weight: bold;
    line-height: 1.2;
  }

  .desc {
    padding: 0 20px;
    font-size: 16px;
    font-weight: 500;
    margin-top: 16px;
    line-height: 1.4;
  }

  .note {
    color: rgb(3 36 42 / 60%);
    font-size: 12px;
    margin-top: 8px;
  }

  .start-btn {
    margin-top: 20px;
    width: 200px;
    height: 44px;
    line-height: 44px;
    background: #f15b44;
    color: #fff;
    font-size: 16px;
    font-weight: 500;
    border-radius: 22px;
    cursor: pointer;

    &:active {
      opacity: 0.9;
    }
  }
}

.close-btn {
  position: absolute;
  top: -50px;
  right: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 24px;
  height: 24px;
  background: transparent;
  border-radius: 50%;
  border: 1px solid #fff;
  cursor: pointer;

  :deep(.van-icon) {
    color: #fff;
    padding-left: 1px;
  }

  &:active {
    opacity: 0.8;
  }
}
</style>

<style lang="scss">
.promotion-modal {
  .van-dialog {
    position: relative !important;
    top: 50% !important;
    transform: translateY(-50%);
    width: 90% !important;
    max-width: 320px !important;
    margin: 0 auto;
    background: transparent !important;
  }

  .van-dialog__content {
    background-color: transparent;
    position: relative;
  }
}
</style>
