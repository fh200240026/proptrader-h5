<template>
  <div class="banner-item">
    <div class="banner-content">
      <div class="title">{{ TEXTS.HOME.BANNER.TITLE }}</div>
      <div class="desc">{{ TEXTS.HOME.BANNER.DESC }}</div>
      <div class="tag-list">
        <div class="tag-item">
          <div class="img-list">
            <img class="img-item" src="@/assets/images/home_head3.png" alt="" />
            <img class="img-item" src="@/assets/images/home_head2.png" alt="" />
            <img class="img-item" src="@/assets/images/home_head1.png" alt="" />
          </div>
          <div class="tag-dsc">
            <div>8500+</div>
            <div>{{ TEXTS.HOME.BANNER.TRADERS }}</div>
          </div>
        </div>
        <div class="tag-item">
          <div class="star"><van-icon name="star" /></div>
          <span>4.2/5</span>
          <span class="line"></span>
          <div class="tag-dsc" style="margin-left: 0">
            <div>30,962</div>
            <div>{{ TEXTS.HOME.BANNER.REVIEWS }}</div>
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
          <div class="item-content">Bi-weekly</div>
          <div class="item-desc">{{ TEXTS.HOME.BANNER.CIRCLE }}</div>
        </div>
        <div class="info-item">
          <div class="item-title">{{ TEXTS.HOME.BANNER.UP_TO }}</div>
          <div class="item-content">$200,000</div>
          <div class="item-desc">{{ TEXTS.HOME.BANNER.SIMULATED_FUNDS }}</div>
        </div>
        <div class="info-item">
          <div class="item-title">{{ TEXTS.HOME.BANNER.START_FROM }}</div>
          <div class="item-content">$48</div>
          <div class="item-desc">{{ TEXTS.HOME.BANNER.REFUNDABLE }}</div>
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
  padding-top: 78px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 444px;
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
    font-size: 34px;
    font-weight: 900;
    line-height: 38px;
    letter-spacing: 0;
    margin-bottom: 10px;
  }

  .desc {
    font-size: 15px;
    line-height: 22px;
    opacity: 0.8;
    margin-bottom: 27px;
  }

  .tag-list {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;

    .tag-item {
      display: flex;
      align-items: center;
      width: 132px;
      height: 40px;
      padding: 8px 12px;
      background: rgb(0 0 0 / 20%);
      font-size: 11px;
      font-weight: 600;
      border-radius: 4px;
      border: 0.5px solid rgb(255 255 255 / 30%);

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
        text-align: center;
        margin-left: 6px;
      }

      .star {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 18px;
        height: 18px;
        background: #00b67a;
        font-size: 12px;
        margin-right: 3px;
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
      width: 152px;
      height: 68px;
      margin: 5px;
      background: rgb(225 252 238 / 90%);
      border-radius: 16px;
      opacity: 1;
      backdrop-filter: blur(27.2px);

      .item-title {
        color: #03242a;
        font-size: 13px;
        font-weight: 600;
        line-height: 22px;
        letter-spacing: 0;
      }

      .item-content {
        color: #f15b43;
        font-size: 20px;
        font-weight: bold;
        text-align: center;
        line-height: 22px;
        letter-spacing: 0;
      }

      .item-desc {
        color: #146949;
        font-size: 11px;
        font-weight: normal;
        line-height: 16px;
        letter-spacing: 0;
        white-space: nowrap;
      }
    }
  }
}
</style>
