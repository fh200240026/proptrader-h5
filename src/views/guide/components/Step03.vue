<template>
  <div class="step-02-view">
    <div class="title">{{ TEXTS.GUIDE.STEP03.TITLE }}</div>
    <div class="desc">{{ TEXTS.GUIDE.STEP03.DESC }}</div>
    <div class="content">
      <div class="card-title">{{ TEXTS.GUIDE.STEP03.CARD_STEP_03 }}</div>
      <div class="card-desc">{{ TEXTS.GUIDE.STEP03.CARD_TITLE }}</div>
      <img class="logo" src="@/assets/images/logo_new2.png" alt="" />
      <div class="card-li">
        <div class="icon">
          <van-icon name="success" />
        </div>
        <div>{{ TEXTS.GUIDE.STEP03.CARD_LI_01 }}</div>
      </div>
      <div class="card-li">
        <div class="icon">
          <van-icon name="success" />
        </div>
        <div>{{ TEXTS.GUIDE.STEP03.CARD_LI_02 }}</div>
      </div>
      <div class="card-li">
        <div class="icon">
          <van-icon name="success" />
        </div>
        <div>{{ TEXTS.GUIDE.STEP03.CARD_LI_03 }}</div>
      </div>
      <div class="card-li">
        <div class="icon">
          <van-icon name="success" />
        </div>
        <div>{{ TEXTS.GUIDE.STEP03.CARD_LI_04 }}</div>
      </div>
    </div>
    <div class="btn" @click="handleStart">{{ TEXTS.GUIDE.STEP03.BTN }}</div>
  </div>
</template>

<script setup>
import router from '@/router'
import { ROUTES } from '@/constants/routes'
import { TEXTS } from '@constants/texts'
import { useGuideStore } from '@/stores/guide'

// 进入引导页的路由
const { currentRouteFullPath } = useGuideStore()

const handleStart = () => {
  console.log(currentRouteFullPath)
  // 进入引导页的路由如果是广告业则跳转广告业，否则去注册
  if (currentRouteFullPath && currentRouteFullPath.indexOf('/ad') !== -1) {
    window.location.href = currentRouteFullPath
  } else {
    router.replace({
      name: ROUTES.LOGIN,
      query: {
        isRegister: true
      }
    })
  }
}
</script>

<style lang="scss" scoped>
.step-02-view {
  position: relative;
  z-index: 1;
  padding: 53px 25px 0;
  color: #fff;

  .mb-24 {
    margin-bottom: 24px;
  }

  .mb-16 {
    margin-bottom: 16px;
  }

  .title {
    font-size: 24px;
    font-weight: 900;
    line-height: 24px;
    margin-bottom: 16px;
    text-align: center;
  }

  .desc {
    font-size: 15px;
    line-height: 22px;
    text-align: center;
    opacity: 0.8;
  }

  .content {
    position: relative;
    height: 388px;
    margin: 11px 14px 0;
    padding: 64px 0 0;
    background-image: url('@/assets/images/guide_step_03_bac.png');
    background-size: cover;

    .card-title {
      color: #3d3d3d;
      font-size: 18px;
      font-weight: bold;
      text-align: center;
      line-height: 1;
      margin-bottom: 10px;
    }

    .card-desc {
      color: #f15b44;
      font-size: 18px;
      font-weight: bold;
      text-align: center;
      line-height: 1;
      margin-bottom: 40px;
    }

    .card-li {
      display: flex;
      align-items: center;
      margin: 0 49px 11px;
      color: #03242a;
      font-size: 15px;
      font-weight: 600;
      border-bottom: 1px dashed #efe2d0;
      padding-bottom: 11px;
      line-height: 1;

      &:last-child {
        margin-bottom: 0;
        padding-bottom: 0;
        border-bottom: none;
      }

      .icon {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 14px;
        height: 14px;
        color: #fff;
        font-size: 10px;
        border-radius: 3px;
        background-color: #03242a;
        margin-right: 8px;
      }
    }

    .logo {
      position: absolute;
      right: 44.98px;
      bottom: 65.3px;
      width: 78.02px;
      height: 20.7px;
      object-fit: cover;
    }
  }

  .btn {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    margin: 36px 0 0;
    font-size: 18px;
    font-weight: 500;
    background-color: #f15b44;
    border-radius: 614px;
    cursor: pointer;
  }
}
</style>
