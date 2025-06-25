<template>
  <div class="pc-page-footer-bar">
    <div class="footer-header">
      <img class="logo" src="@/assets/images/logo/logo-white2.png" alt="logo" />
      <div class="text">
        <p>{{ $t('PC.FOOTER.HEADER1') }}</p>
        <p>{{ $t('PC.FOOTER.HEADER2') }}</p>
      </div>
      <div class="btn-group">
        <div class="btn-item">{{ $t('PC.FOOTER.HEADER_BTN1') }}</div>
        <!-- <div class="btn-item">{{ $t('PC.FOOTER.HEADER_BTN2') }}</div> -->
      </div>
    </div>
    <div class="footer-bar">
      <div class="logo-info">
        <img class="logo" src="@/assets/images/logo/logo-white2.png" alt="logo" />
        <div class="info-text">{{ $t('PC.FOOTER.BAR.INFO') }}</div>
      </div>
      <div class="footer-content">
        <div class="company-con">
          <div class="list-flex-box">
            <div class="list-con">
              <div class="list-title">{{ $t('PC.FOOTER.BAR.COMPANY') }}</div>
              <div class="li">VPROP TECHNOLOGY PTE. LTD</div>
              <div class="list-title">{{ $t('PC.FOOTER.BAR.CONTACT_US') }}</div>
              <div class="li">support@vproptrader.com</div>
            </div>
            <div class="list-con">
              <div class="list-title">{{ $t('PC.FOOTER.BAR.REGISTERED_ADDRESS') }}</div>
              <div class="li">2 VENTURE DRIVE, VISION EXCHANGE, SINGAPORE 608526</div>
            </div>
            <div class="list-con">
              <div class="list-title">{{ $t('PC.FOOTER.BAR.SOCIAL') }}</div>
              <div class="img-list large">
                <a :href="socialLinks.facebook.url" target="_blank" class="social-link">
                  <img
                    class="img"
                    src="@/assets/images/pc-footer/icon/social-1.png"
                    alt="Facebook"
                  />
                </a>
                <a :href="socialLinks.x.url" target="_blank" class="social-link">
                  <img class="img" src="@/assets/images/pc-footer/icon/social-2.png" alt="X" />
                </a>
                <a :href="socialLinks.instagram.url" target="_blank" class="social-link">
                  <img
                    class="img"
                    src="@/assets/images/pc-footer/icon/social-3.png"
                    alt="Instagram"
                  />
                </a>
                <a :href="socialLinks.youtube.url" target="_blank" class="social-link">
                  <img
                    class="img"
                    src="@/assets/images/pc-footer/icon/social-4.png"
                    alt="YouTube"
                  />
                </a>
                <a :href="socialLinks.discord.url" target="_blank" class="social-link">
                  <img
                    class="img"
                    src="@/assets/images/pc-footer/icon/social-5.png"
                    alt="Discord"
                  />
                </a>
                <a :href="socialLinks.linkedin.url" target="_blank" class="social-link">
                  <img
                    class="img"
                    src="@/assets/images/pc-footer/icon/social-6.png"
                    alt="LinkedIn"
                  />
                </a>
                <a :href="socialLinks.tiktok.url" target="_blank" class="social-link">
                  <img class="img" src="@/assets/images/pc-footer/icon/social-7.png" alt="TikTok" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-footer">
      <div class="footer-info-text">
        All information provided on this site is intended solely for educational purposes related to
        trading on financial markets and does not serve in any way as a specific investment
        recommendation, business recommendation, investment opportunity analysis or similar general
        recommendation regarding the trading of investment instruments. V Prop Trder only provides
        services of simulated trading and educational tools for traders. The information on this
        site is not directed at residents in any country or jurisdiction where such distribution or
        use would be contrary to local laws or regulations. V Prop Trder companies do not act as a
        broker. The offered technical solution for the V Prop Trder platforms and data feed is
        powered by liquidity providers.
      </div>

      <div class="img-group">
        <div class="img-item">
          <div class="title">{{ $t('PC.FOOTER.BAR.PAYMENT') }}</div>
          <div class="img-list">
            <img class="img" src="@/assets/images/pc-footer/icon/visa.png" alt="visa" />
            <img class="img" src="@/assets/images/pc-footer/icon/astropay.png" alt="astropay" />
            <img class="img" src="@/assets/images/pc-footer/icon/applepay@2x.png" alt="applepay" />
            <img class="img" src="@/assets/images/pc-footer/icon/ms.png" alt="ms" />
            <img
              class="img mini"
              src="@/assets/images/pc-footer/icon/Paysafecard@2x.png"
              alt="Paysafecard"
            />
          </div>
        </div>
      </div>

      <div class="footer-copyright">Copyright © 2025 VPropTrader. All Rights Reserved</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SOCIAL_MEDIA_CONFIG } from '@/config'

// 获取社交媒体链接
const socialLinks = ref(SOCIAL_MEDIA_CONFIG.socialMediaLinks)
</script>

<style lang="scss" scoped>
.pc-page-footer-bar {
  font-family: $font-family-sf-ui-display;
  font-size: 0.052vw;

  .footer-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 120em 0;
    background: linear-gradient(180deg, #043f4a 0%, #013a44 100%);

    .logo {
      height: 80em;
      margin-bottom: 40em;
    }

    .text {
      width: 17.58em;
      color: #fff;
      font-size: 64em;
      font-size: 64px;
      font-weight: bold;
      text-align: center;
      margin-bottom: 0.75em;
      line-height: 72px;
    }

    .btn-group {
      display: flex;
      justify-content: center;
      gap: 20em;

      .btn-item {
        padding: 1.11em 1.6em;
        background: $primary-color;
        color: #fff;
        font-size: 18em;
        font-weight: 500;
        line-height: 1;
        border-radius: 0.56em;
        cursor: pointer;
        transform: all 0.3s;

        &:hover {
          opacity: 0.9;
        }
      }
    }
  }

  .footer-bar {
    display: flex;
    justify-content: center;
    padding: 64em 0 0;
    background: #01272e;
    color: #fff;

    .logo-info {
      margin-right: 158em;

      .logo {
        height: 60em;
        margin-bottom: 40em;
      }

      .info-text {
        width: 19.125em;
        font-size: 16em;
        font-weight: 500;
        opacity: 0.8;
      }
    }

    .footer-content {
      .title {
        font-size: 18em;
        line-height: 1.2;
        font-weight: bold;
        margin-bottom: 1.33em;
      }

      .company-con {
        margin-bottom: 48em;

        .list-flex-box {
          display: flex;
          gap: 4.16em;
          font-size: 18em;
          line-height: 1.2;

          .list-con {
            .list-title {
              line-height: 1.2;
              font-weight: bold;
              margin-bottom: 1.33em;
            }

            .li {
              margin-bottom: 0.88em;
              opacity: 0.8;

              &:last-child {
                margin-bottom: 0;
              }
            }

            .img-list {
              display: flex;
              align-items: center;
              width: 200em;
              font-size: 0.052vw;
              gap: 24em;
              flex-wrap: wrap;

              .img {
                height: 32em;
              }

              .mini {
                height: 24em;
              }

              &.large {
                margin-top: unset;

                .img {
                  height: 48em;
                }
              }

              // 社交媒体链接样式
              .social-link {
                display: inline-block;
                transition: all 0.3s ease;
                border-radius: 50%;
                overflow: hidden;

                &:hover {
                  transform: translateY(-2em);
                  opacity: 0.8;
                }

                .img {
                  display: block;
                }
              }
            }
          }
        }
      }
    }
  }

  .footer-footer {
    padding: 20em 0 120em;
    background: #01272e;

    .footer-info-text {
      padding: 0 7em;
      color: #fff;
      font-size: 16em;
      text-align: center;
      line-height: 1.4;
      opacity: 0.88;
    }

    .img-group {
      display: flex;
      justify-content: center;
      gap: 100em;
      margin-top: 80em;

      .img-list {
        display: flex;
        align-items: center;
        gap: 24em;

        .img {
          height: 32em;
        }

        .mini {
          height: 24em;
        }

        &.large {
          margin-top: unset;

          .img {
            height: 48em;
          }
        }

        // 社交媒体链接样式
        .social-link {
          display: inline-block;
          transition: all 0.3s ease;

          &:hover {
            transform: translateY(-2em);
            opacity: 0.8;
          }

          .img {
            display: block;
          }
        }
      }
    }

    .footer-copyright {
      color: #fff;
      font-size: 16em;
      text-align: center;
      margin-top: 2em;
    }
  }
}
</style>
