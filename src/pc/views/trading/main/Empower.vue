<template>
  <div class="empower-con">
    <div class="title">{{ $t('TRADING.EMPOWER.TITLE') }}</div>
    <div class="card-list">
      <div class="item">
        <div class="card">
          <div class="card-title">{{ $t('TRADING.EMPOWER.CARD1.TITLE') }}</div>
          <div class="card-desc" v-html="$t('TRADING.EMPOWER.CARD1.DESC')"></div>
        </div>
        <div class="card black">
          <div class="card-title">{{ $t('TRADING.EMPOWER.CARD2.TITLE') }}</div>
          <div class="card-desc" v-html="$t('TRADING.EMPOWER.CARD2.DESC')"></div>
        </div>
      </div>
      <div class="item">
        <div class="card red">
          <div class="card-title">{{ $t('TRADING.EMPOWER.CARD3.TITLE') }}</div>
          <div class="card-desc" v-html="$t('TRADING.EMPOWER.CARD3.DESC')"></div>
        </div>
        <div class="card">
          <div class="card-title">{{ $t('TRADING.EMPOWER.CARD4.TITLE') }}</div>
          <div class="card-desc" v-html="$t('TRADING.EMPOWER.CARD4.DESC')"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
.empower-con {
  .title {
    width: 1248px;
    margin: 120px auto 80px;
    font-size: 64px;
    font-weight: bold;
    line-height: 72px;
    text-align: center;
  }

  .card-list {
    display: flex;
    gap: 32px;

    .item {
      display: flex;
      flex-direction: column;
      flex: 1;
      gap: 32px;

      .card {
        padding: 40px;
        border-radius: 12px;
        background: rgb(255 255 255 / 10%);

        &:last-child {
          flex: 1;
        }

        .card-title {
          font-size: 40px;
          font-weight: bold;
          line-height: 52px;
          margin-bottom: 32px;
        }

        .card-desc {
          font-size: 20px;
          line-height: 32px;
        }

        &.black {
          background-color: #121f2e;
        }

        &.red {
          background-color: $primary-color;
        }
      }
    }
  }
}
</style>
