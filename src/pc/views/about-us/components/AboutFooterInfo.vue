<template>
  <div class="about-footer-info">
    <div class="footer-info-container">
      <div class="info-section">
        <div class="info-group">
          <p>LEGAL: This website is operated by V Prop Trader LTD</p>
          <p>Registration No: 2023-00468</p>
          <p>Copyright © 2023 V Prop Trader</p>
          <p>All Rights Reserved</p>
        </div>

        <div class="info-group">
          <p>LEGAL: This website is operated by V Prop Trader LTD Registration No: 2023-00468</p>
          <p>Contact us at:</p>
          <p><a href="mailto:support@V.Prop.Trader.com">support@V.Prop.Trader.com</a></p>
          <p><a href="mailto:accounts@V.Prop.Trader.com">accounts@V.Prop.Trader.com</a></p>
          <p><a href="mailto:info@V.Prop.Trader.com">info@V.Prop.Trader.com</a></p>
          <p><a href="tel:+254708780928">+254 708780928</a></p>
        </div>

        <div class="info-group">
          <p>Registered Address: Ground Floor, The Sotheby Building, Rodney Village,</p>
          <p>Rodney Bay, Gros-islet, Saint Lucia.</p>
          <p>Office Address: B14, Epic Business Park, Nyali Links Road, Mombasa,</p>
          <p>Kenya</p>
          <p>HQ Offices Fraser Road, #17-08, Singapore(189350)</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style lang="scss" scoped>
.about-footer-info {
  padding: 40px 0 144px;
  color: #fff;

  .footer-info-container {
    max-width: 1460px;
    margin: 0 auto;
    padding: 0 20px;
    font-size: 14px;
    font-weight: normal;
    line-height: 24px;
  }

  .info-section {
    display: flex;
    justify-content: space-between;
    gap: 40px;
  }

  .info-group {
    flex: 1;

    p {
      margin: 0 0 8px;
      color: rgb(255 255 255 / 80%);

      &:last-child {
        margin-bottom: 0;
      }
    }

    a {
      color: rgb(255 255 255 / 80%);
      text-decoration: underline;
      transition: color 0.3s ease;

      &:hover {
        color: #fff;
      }
    }
  }
}
</style>
