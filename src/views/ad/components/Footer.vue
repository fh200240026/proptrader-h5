<template>
  <footer class="footer">
    <div class="footer-content">
      <!-- Main Links Section -->
      <div class="main-links">
        <section class="link-group">
          <span class="group-title">Google Play</span>
          <a href="javascript:void(0)" class="footer-link">
            <p>Play Pass</p>
          </a>
          <a href="javascript:void(0)" class="footer-link">
            <p>Play Points</p>
          </a>
          <a href="javascript:void(0)" class="footer-link">
            <p>Gift card</p>
          </a>
          <a href="javascript:void(0)" class="footer-link">
            <p>Redeem</p>
          </a>
          <a href="javascript:void(0)" class="footer-link">
            <p>Refund Policy</p>
          </a>
        </section>

        <section class="link-group">
          <span class="group-title">Children and family</span>
          <a href="javascript:void(0)" class="footer-link">
            <p>Guide for parents</p>
          </a>
          <a href="javascript:void(0)" class="footer-link">
            <p>Family sharing feature</p>
          </a>
        </section>
      </div>

      <!-- Bottom Links Section -->
      <div class="bottom-links">
        <div class="link-item">
          <a
            href="https://play.google.com/intl/en-US/about/play-terms/index.html"
            target="_blank"
            class="footer-link"
          >
            <p>Terms of Service</p>
          </a>
        </div>
        <div class="link-item">
          <a href="https://policies.google.com/privacy" target="_blank" class="footer-link">
            <p>Privacy</p>
          </a>
        </div>
        <div class="link-item">
          <a
            href="https://support.google.com/googleplay/?p=about_play"
            target="_blank"
            class="footer-link"
          >
            <p>About Google Play</p>
          </a>
        </div>
        <div class="link-item">
          <a href="https://developer.android.com/index.html" target="_blank" class="footer-link">
            <p>Developer</p>
          </a>
        </div>
        <div class="link-item">
          <a href="https://store.google.com/?playredirect=true" target="_blank" class="footer-link">
            <p>Google Store</p>
          </a>
        </div>
        <div class="link-item gst-notice">All prices are inclusive of GST.</div>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  padding: 40px 0 20px;
  color: rgb(32 33 36);
  font-family: 'Google Sans', Roboto, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizelegibility;
  -webkit-tap-highlight-color: transparent;
  contain: style;
  font-size: 14px;
  line-height: 1;
  border-top: 1px solid rgb(218 220 224);

  .footer-content {
    max-width: 1400px;
    margin: 0 auto;
    font-size: 0.875rem;
  }

  .main-links {
    display: flex;
    flex-wrap: wrap;
    gap: 32px;
    margin-bottom: 32px;

    .link-group {
      min-width: 200px;

      .group-title {
        display: block;
        color: rgb(95 99 104);
        font-size: 0.875rem;
        font-weight: 500;
        margin-bottom: 16px;
      }

      .footer-link {
        display: block;
        padding: 8px 0;
        color: rgb(95 99 104);
        text-decoration: none;

        p {
          margin: 0;
          line-height: 1.5;
        }

        &:hover {
          text-decoration: underline;
        }
      }
    }
  }

  .bottom-links {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: center;
    padding-top: 24px;
    font-size: 0.75rem;

    .link-item {
      .footer-link {
        color: rgb(95 99 104);
        text-decoration: none;

        p {
          margin: 0;
          line-height: 1.5;
        }

        &:hover {
          text-decoration: underline;
        }
      }
    }

    .gst-notice {
      color: rgb(95 99 104);
    }
  }
}
</style>
