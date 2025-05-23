<template>
  <div class="pc-page-footer-bar">
    <div class="footer-header">
      <img class="logo" src="/logo_white_height_auto.png" alt="logo" />
      <div class="text">{{ $t('PC.FOOTER.HEADER') }}</div>
      <div class="btn-group">
        <div class="btn-item">{{ $t('PC.FOOTER.HEADER_BTN1') }}</div>
        <div class="btn-item">{{ $t('PC.FOOTER.HEADER_BTN2') }}</div>
      </div>
    </div>
    <div class="footer-bar">
      <div class="logo-info">
        <img class="logo" src="/logo_white_height_auto.png" alt="logo" />
        <div class="info-text">{{ $t('PC.FOOTER.BAR.INFO') }}</div>
      </div>
      <div class="footer-content">
        <div class="company-con">
          <div class="title">{{ $t('PC.FOOTER.BAR.COMPANY') }}</div>
          <div class="list-flex-box">
            <div class="list-con">
              <div class="li">{{ $t('PC.FOOTER.BAR.ABOUT_US') }}</div>
              <div class="li">{{ $t('PC.FOOTER.BAR.HOW') }}</div>
            </div>
            <div class="list-con">
              <div class="li">{{ $t('PC.FOOTER.BAR.AFFILIATE') }}</div>
              <div class="li">{{ $t('PC.FOOTER.BAR.HREF') }}</div>
            </div>
          </div>
        </div>
        <div class="img-group">
          <div class="img-item">
            <div class="title">{{ $t('PC.FOOTER.BAR.PAYMENT') }}</div>
            <div class="img-list">
              <img class="img" src="@/assets/images/pc-footer/icon/visa.png" alt="visa" />
              <img class="img" src="@/assets/images/pc-footer/icon/astropay.png" alt="astropay" />
              <img
                class="img"
                src="@/assets/images/pc-footer/icon/applepay@2x.png"
                alt="applepay"
              />
              <img class="img" src="@/assets/images/pc-footer/icon/ms.png" alt="ms" />
              <img
                class="img mini"
                src="@/assets/images/pc-footer/icon/Paysafecard@2x.png"
                alt="Paysafecard"
              />
            </div>
          </div>
          <div class="img-item">
            <div class="title">{{ $t('PC.FOOTER.BAR.SOCIAL') }}</div>
            <div class="img-list large">
              <img class="img" src="@/assets/images/pc-footer/icon/social-1.png" alt="social-1" />
              <img class="img" src="@/assets/images/pc-footer/icon/social-2.png" alt="social-2" />
              <img class="img" src="@/assets/images/pc-footer/icon/social-3.png" alt="social-3" />
              <img class="img" src="@/assets/images/pc-footer/icon/social-4.png" alt="social-4" />
              <img class="img" src="@/assets/images/pc-footer/icon/social-5.png" alt="social-5" />
              <img class="img" src="@/assets/images/pc-footer/icon/social-6.png" alt="social-6" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
.pc-page-footer-bar {
  font-family: $font-family-sf-ui-display;
  .footer-header {
    background: linear-gradient(180deg, #043f4a 0%, #013a44 100%);
    padding: 19.2px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    .logo {
      height: 12.8px;
      margin-bottom: 6.4px;
    }
    .text {
      font-size: 10.24px;
      line-height: 1.2;
      font-weight: bold;
      width: 180px;
      text-align: center;
      color: #fff;
      margin-bottom: 7.68px;
    }
    .btn-group {
      display: flex;
      justify-content: center;
      gap: 3.2px;
      .btn-item {
        padding: 3.2px 5.12px;
        font-size: 2.88px;
        line-height: 1;
        font-weight: 500;
        color: #fff;
        background: #e25728;
        border-radius: 1.6px;
      }
    }
  }
  .footer-bar {
    background: #01272e;
    padding: 10.24px 28.8px 25.6px;
    display: flex;
    justify-content: center;
    color: #fff;
    .logo-info {
      margin-right: 25.28px;
      .logo {
        height: 9.6px;
        margin-bottom: 6.4px;
      }
      .info-text {
        font-size: 2.56px;
        font-weight: 500;
        opacity: 0.8;
        width: 49px;
      }
    }
    .footer-content {
      .title {
        font-size: 2.88px;
        line-height: 1.2;
        font-weight: bold;
        margin-bottom: 3.84px;
      }
      .company-con {
        margin-bottom: 7.68px;
        .list-flex-box {
          display: flex;
          gap: 26.4px;
          font-size: 2.88px;
          line-height: 1.2;
          .list-con {
            .li {
              margin-bottom: 2.56px;
              opacity: 0.8;
              &:last-child {
                margin-bottom: 0;
              }
            }
          }
        }
      }
      .img-group {
        display: flex;
        gap: 16px;
        .img-list {
          margin-top: 5.12px;
          display: flex;
          align-items: center;
          gap: 3.84px;
          .img {
            height: 5.12px;
          }
          .mini {
            height: 3.84px;
          }
          &.large {
            margin-top: unset;
            .img {
              height: 7.68px;
            }
          }
        }
      }
    }
  }
}
</style>
