<template>
  <div class="global-earnings">
    <h2 class="section-title">Earned by Traders Globally</h2>
    <div class="earnings-grid">
      <div class="earning-card">
        <div class="vebson-logo">
          <!-- <img src="@/assets/images/logo-small.svg" alt="Vebson" /> -->
        </div>
        <div class="amount">$41,678</div>
        <div class="trader-name">@ Carlos</div>
      </div>
      <div class="earning-card">
        <div class="vebson-logo">
          <!-- <img src="@/assets/images/logo-small.svg" alt="Vebson" /> -->
        </div>
        <div class="amount">$37,492</div>
        <div class="trader-name">@ Salvatore</div>
      </div>
      <div class="earning-card">
        <div class="vebson-logo">
          <!-- <img src="@/assets/images/logo-small.svg" alt="Vebson" /> -->
        </div>
        <div class="amount">$33,845</div>
        <div class="trader-name">@ John</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineOptions({
  name: 'GlobalEarnings'
})
</script>

<style lang="scss" scoped>
.global-earnings {
  padding: 24px 16px;

  .section-title {
    color: #fff;
    font-family: $font-family-semibold;
    font-size: 20px;
    margin-bottom: 16px;
  }

  .earnings-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;

    .earning-card {
      padding: 12px;
      background: rgb(255 255 255 / 10%);
      text-align: center;
      border-radius: 8px;

      .vebson-logo {
        width: 24px;
        height: 24px;
        margin: 0 auto 8px;

        img {
          width: 100%;
          height: 100%;
        }
      }

      .amount {
        color: #fff;
        font-family: $font-family-semibold;
        font-size: 16px;
        margin-bottom: 4px;
      }

      .trader-name {
        color: rgb(255 255 255 / 60%);
        font-size: 12px;
      }
    }
  }
}
</style>
