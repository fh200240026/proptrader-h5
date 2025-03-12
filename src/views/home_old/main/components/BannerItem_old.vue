<template>
  <div class="banner-item">
    <div class="banner-content">
      <div class="title">{{ TEXTS.HOME.BANNER.TITLE }}</div>
      <div class="desc">{{ TEXTS.HOME.BANNER.DESC }}</div>
      <div class="tag-list">
        <div class="tag-item logo-item">
          <img class="logo" src="@/assets/images/home_logo.png" alt="" />
          <div class="tag-dsc">
            <div>{{ TEXTS.HOME.BANNER.VEBSON_LTD }}</div>
            <div class="tag-desc">{{ TEXTS.HOME.BANNER.REVIEWS70_GREAT }}</div>
            <div class="start-con">
              <div class="star"><van-icon name="star" /></div>
              <div class="star"><van-icon name="star" /></div>
              <div class="star"><van-icon name="star" /></div>
              <div class="star"><van-icon name="star" /></div>
              <div class="star text-white"><van-icon name="star" /></div>
              <span class="text">4.2</span>
            </div>
            <img class="tag-img" src="@/assets/images/home_tag_bck.png" alt="" />
          </div>
        </div>
        <div class="tag-item">
          <div class="img-list">
            <img class="img-item" src="@/assets/images/home_head3.png" alt="" />
            <img class="img-item" src="@/assets/images/home_head2.png" alt="" />
            <img class="img-item" src="@/assets/images/home_head1.png" alt="" />
          </div>
          <div class="tag-dsc">
            <div>1000000+</div>
            <div>{{ TEXTS.HOME.BANNER.TRADERS }}</div>
          </div>
        </div>
      </div>
      <div class="info-con">
        <div class="info-item">
          <div class="item-title">{{ TEXTS.HOME.BANNER.ACHIEVABLE }}</div>
          <div class="item-content">5-10%</div>
          <div class="item-desc">{{ TEXTS.HOME.BANNER.PROFIT_TARGET }}</div>
        </div>
        <div class="info-item">
          <div class="item-content">80%</div>
          <div class="item-desc">{{ TEXTS.HOME.BANNER.HIGH_SUCCESS }}</div>
        </div>
        <div class="info-item">
          <div class="item-title">{{ TEXTS.HOME.BANNER.UP_TO }}</div>
          <div class="item-content">$200,000</div>
          <div class="item-desc">{{ TEXTS.HOME.BANNER.SIMULATED_FUNDS }}</div>
        </div>
        <div class="info-item">
          <div class="item-content text-16">Easy Access</div>
          <div class="item-desc">{{ TEXTS.HOME.BANNER.START_FROM_ONLY }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { TEXTS } from '@constants/texts'
</script>

<style lang="scss" scoped>
.banner-item {
  position: relative;
  height: 488px;
  margin-top: -55px;
  padding-top: calc(env(safe-area-inset-top) + 69px);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 398px;
    background: url('@/assets/images/home_bac.png') center/cover no-repeat;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 98px;
    background: url('@/assets/images/home_bac2.png');
    background-size: 100% auto;
  }

  .banner-content {
    position: relative;
    z-index: 1;
    padding: 0 20px;
    color: #fff;
  }

  .title {
    color: #f15b44;
    font-family: system-ui;
    font-size: 30px;
    font-weight: 900;
    line-height: 38px;
    letter-spacing: 0;
    margin-bottom: 2px;
    -webkit-font-smoothing: auto;
    -moz-osx-font-smoothing: auto;
  }

  .desc {
    font-size: 13px;
    line-height: 22px;
    opacity: 0.8;
    margin-bottom: 9px;
    letter-spacing: 0;
  }

  .tag-list {
    margin-bottom: 29px;

    .tag-item {
      display: flex;
      align-items: center;
      width: 140px;
      height: 36px;
      padding: 8px 12px;
      background: rgb(0 0 0 / 20%);
      font-size: 11px;
      font-weight: 600;
      border-radius: 4px;
      border: 0.5px solid rgb(255 255 255 / 30%);
      margin-bottom: 7px;

      &.logo-item {
        height: 60px;

        .logo {
          width: 33.41px;
          height: 23.2px;
        }

        .tag-desc {
          font-size: 8px;
          line-height: 1;
          opacity: 0.6;
          margin-bottom: 3px;
        }

        .start-con {
          display: flex;
          align-items: center;
          gap: 1px;

          .star {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 9px;
            height: 9px;
            background: $bg-green-0;
            font-size: 7px;

            &.text-white {
              background: $bg-gray-0;
            }
          }

          .text {
            margin-left: 2px;
            font-size: 10px;
          }
        }

        .tag-img {
          width: 55.54px;
          height: 9.15px;
        }
      }

      &:last-child {
        margin-bottom: 0;
      }

      .img-list {
        display: flex;
        align-items: center;

        .img-item {
          width: 24px;
          height: 24px;

          &:nth-child(2) {
            margin-left: -6px;
          }

          &:nth-child(3) {
            margin-left: -6px;
          }
        }
      }

      .tag-dsc {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0;
        line-height: 13px;
        text-align: left;
        margin-left: 6px;
      }

      .line {
        height: 12px;
        margin: 0 8px;
        border-left: 1px solid rgb(255 255 255 / 50%);
      }
    }
  }

  .info-con {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 166px;
    background: linear-gradient(180deg, #008f45 9%, #06d46f 96%);
    border-radius: 20px;
    opacity: 1;
    box-sizing: border-box;
    border: 1px solid #f7cd4e;
    flex-wrap: wrap;

    .info-item {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: calc(50% - 10px);
      height: 68px;
      margin: 5px;
      background: rgb(225 252 238 / 90%);
      border-radius: 16px;
      opacity: 1;
      backdrop-filter: blur(27.2px);
      background-size: 100% 100%;

      &:nth-child(1) {
        background-image: url('@/assets/images/home_info_bac1.png');
      }

      &:nth-child(2) {
        background-image: url('@/assets/images/home_info_bac2.png');
      }

      &:nth-child(3) {
        background-image: url('@/assets/images/home_info_bac3.png');
      }

      &:nth-child(4) {
        background-image: url('@/assets/images/home_info_bac4.png');
      }

      .item-title {
        color: #03242a;
        font-size: 13px;
        font-weight: 600;
        line-height: 22px;
        letter-spacing: 0;
        transform: translateY(4px);
      }

      .item-content {
        color: #f15b43;
        font-size: 20px;
        font-weight: bold;
        text-align: center;
        line-height: 22px;
        letter-spacing: 0;

        &.text-16 {
          font-size: 16px;
          font-weight: bold;
        }
      }

      .item-desc {
        color: #146949;
        font-size: 12px;
        font-weight: normal;
        line-height: 16px;
        letter-spacing: 0;
        white-space: nowrap;
      }
    }
  }
}
</style>
